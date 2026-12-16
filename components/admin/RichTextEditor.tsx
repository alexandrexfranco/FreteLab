"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Table, TableRow, TableCell, TableHeader } from "@tiptap/extension-table";
import { Link } from "@tiptap/extension-link";
import { Image as ImageExt } from "@tiptap/extension-image";
import { Placeholder } from "@tiptap/extension-placeholder";
import { Underline } from "@tiptap/extension-underline";
import { TextAlign } from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { marked } from "marked";
import { useEffect, useRef, useState, useCallback } from "react";
import { YoutubeEmbed, extractYoutubeId, isStandaloneYoutubeUrl } from "./youtubeEmbed";
import "@/app/editor.css";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

// Links internos mais usados nos artigos (inserção rápida na barra de ferramentas)
const INTERNAL_LINKS: { label: string; href: string }[] = [
  { label: "Calculadora de hora parada", href: "/ferramentas/calculadora-hora-parada" },
  { label: "Tabela de frete ANTT", href: "/ferramentas/calculadora-antt" },
  { label: "Calculadora de frete", href: "/ferramentas/calculadora-frete" },
  { label: "Calculadora de frete por km", href: "/ferramentas/calculadora-frete-km" },
  { label: "Calculadora de pedágio", href: "/ferramentas/calculadora-pedagio" },
  { label: "Calculadora de cubagem", href: "/ferramentas/calculadora-cubagem" },
  { label: "Calculadora de diesel", href: "/ferramentas/calculadora-diesel" },
  { label: "Custo operacional do caminhão", href: "/ferramentas/calculadora-custo-operacional" },
  { label: "Todas as ferramentas", href: "/ferramentas" },
  { label: "Blog do FreteLab", href: "/blog" },
];

// ─── Limpeza de HTML colado ──────────────────────────────────────────────────
/** Remove scripts, handlers inline e iframes que não sejam do YouTube. */
function cleanPastedHtml(html: string): string {
  if (typeof window === "undefined") return html;
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style, link, meta, object, embed, form").forEach((el) => el.remove());
  doc.querySelectorAll("iframe").forEach((el) => {
    const src = el.getAttribute("src") || "";
    if (!extractYoutubeId(src)) el.remove();
  });
  doc.querySelectorAll("*").forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      if (name.startsWith("on")) el.removeAttribute(attr.name);
      if (name === "href" && /^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name);
      // Lixo do Word/Google Docs: classes mso-*, estilos inline (exceto text-align)
      if (name === "class" && /mso|Mso/.test(attr.value)) el.removeAttribute(attr.name);
      if (name === "style") {
        const align = attr.value.match(/text-align\s*:\s*(left|center|right|justify)/i);
        if (align) el.setAttribute("style", `text-align: ${align[1].toLowerCase()}`);
        else el.removeAttribute(attr.name);
      }
    });
  });
  return doc.body.innerHTML;
}

/** O texto colado é código HTML (e não texto comum)? */
function looksLikeHtmlSource(text: string): boolean {
  const t = text.trim();
  if (!t.startsWith("<")) return false;
  return /<\/?(h[1-6]|p|div|ul|ol|li|table|thead|tbody|tr|td|th|strong|b|em|i|a|img|blockquote|hr|br|iframe)\b[^>]*>/i.test(t);
}

/** O texto colado parece Markdown (títulos ##, negrito **, links [](), tabela |)? */
function looksLikeMarkdown(text: string): boolean {
  const lines = text.split("\n");
  let score = 0;
  for (const line of lines) {
    if (/^#{1,4}\s+\S/.test(line)) score += 2;
    if (/\*\*[^*]+\*\*/.test(line)) score += 1;
    if (/\[[^\]]+\]\([^)]+\)/.test(line)) score += 1;
    if (/^\s*[-*]\s+\S/.test(line)) score += 1;
    if (/^\|.*\|$/.test(line.trim())) score += 1;
  }
  return score >= 3;
}

// ─── Toolbar Button ─────────────────────────────────────────────────────────
function Btn({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      // preventDefault no mousedown preserva a seleção de texto no editor
      // (essencial para aplicar link/negrito no trecho selecionado)
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer select-none whitespace-nowrap ${
        active
          ? "bg-orange-500 text-white shadow-sm shadow-orange-500/30"
          : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
      } disabled:opacity-40 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}

function Sep() {
  return <div className="w-px h-5 bg-slate-700 mx-0.5 self-center shrink-0" />;
}

function ToolbarSection({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-1 flex-wrap">{children}</div>;
}

const EDITOR_EXTENSIONS = [
  StarterKit.configure({
    heading: { levels: [2, 3, 4] },
  }),
  Table.configure({ resizable: false }),
  TableRow,
  TableHeader,
  TableCell,
  Link.configure({
    openOnClick: false,
    autolink: true,
    linkOnPaste: true,
    HTMLAttributes: { class: "text-orange-400 underline underline-offset-2" },
  }),
  ImageExt.configure({
    HTMLAttributes: {
      class: "rounded-xl my-6 max-w-full shadow-md border border-slate-700",
    },
  }),
  Placeholder.configure({
    placeholder:
      "Escreva ou cole aqui — texto formatado, HTML, Markdown ou a URL de um vídeo do YouTube viram artigo formatado automaticamente!",
  }),
  Underline,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  TextStyle,
  YoutubeEmbed,
];

type PanelMode = "link" | "video" | "imageUrl" | null;

function countWordsInHtml(html: string): number {
  const text = (html || "").replace(/<[^>]+>/g, " ").trim();
  return text ? text.split(/\s+/).length : 0;
}

// ─── Main Editor Component ───────────────────────────────────────────────────
export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showTableMenu, setShowTableMenu] = useState(false);
  const [panel, setPanel] = useState<PanelMode>(null);
  const [panelUrl, setPanelUrl] = useState("");
  const [panelExtra, setPanelExtra] = useState(""); // título do vídeo / alt da imagem
  const [panelError, setPanelError] = useState("");
  const [wordCount, setWordCount] = useState(() => countWordsInHtml(value));
  const imageInputRef = useRef<HTMLInputElement>(null);
  const panelInputRef = useRef<HTMLInputElement>(null);
  const isExternalUpdate = useRef(false);
  const editorRef = useRef<ReturnType<typeof useEditor>>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: EDITOR_EXTENSIONS,
    content: value || "",
    onCreate: ({ editor }) => {
      const text = editor.getText().trim();
      setWordCount(text ? text.split(/\s+/).length : 0);
    },
    onUpdate: ({ editor }) => {
      const text = editor.getText().trim();
      setWordCount(text ? text.split(/\s+/).length : 0);
      if (!isExternalUpdate.current) {
        onChange(editor.getHTML());
      }
    },
    editorProps: {
      attributes: {
        class: "rich-editor-content focus:outline-none",
        spellcheck: "true",
      },
      // Colagem de documento/Word/Docs: limpa o HTML antes de o TipTap parsear
      transformPastedHTML: (html) => cleanPastedHtml(html),
      handlePaste: (_view, event) => {
        const ed = editorRef.current;
        if (!ed) return false;
        const clipboard = event.clipboardData;
        if (!clipboard) return false;
        const text = clipboard.getData("text/plain") || "";
        const htmlFlavor = clipboard.getData("text/html") || "";

        // 1) URL do YouTube sozinha → player incorporado
        if (isStandaloneYoutubeUrl(text)) {
          event.preventDefault();
          ed.chain().focus().setYoutubeVideo(text.trim()).run();
          return true;
        }

        // 2) Código HTML colado como texto → interpreta como HTML formatado
        //    (só quando não veio HTML "de verdade" junto, ex.: copiar de página)
        if (!htmlFlavor && looksLikeHtmlSource(text)) {
          event.preventDefault();
          ed.chain().focus().insertContent(cleanPastedHtml(text)).run();
          return true;
        }

        // 3) Markdown colado como texto → converte e insere formatado
        if (!htmlFlavor && looksLikeMarkdown(text)) {
          event.preventDefault();
          const html = marked.parse(text, { async: false }) as string;
          ed.chain().focus().insertContent(cleanPastedHtml(html)).run();
          return true;
        }

        return false;
      },
    },
  });

  useEffect(() => {
    editorRef.current = editor;
  }, [editor]);

  // Sync value from parent when editing an existing article (no infinite loop)
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (value !== current) {
      isExternalUpdate.current = true;
      editor.commands.setContent(value || "", { emitUpdate: false });
      isExternalUpdate.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Track if cursor is inside a table
  useEffect(() => {
    if (!editor) return;
    const update = () => setShowTableMenu(editor.isActive("table"));
    editor.on("selectionUpdate", update);
    editor.on("update", update);
    return () => {
      editor.off("selectionUpdate", update);
      editor.off("update", update);
    };
  }, [editor]);

  // Foca o campo da barra inline ao abrir
  useEffect(() => {
    if (panel) panelInputRef.current?.focus();
  }, [panel]);

  const openPanel = useCallback(
    (mode: Exclude<PanelMode, null>) => {
      if (!editor) return;
      setPanelError("");
      setPanelExtra("");
      if (mode === "link") {
        setPanelUrl(editor.getAttributes("link").href || "");
      } else {
        setPanelUrl("");
      }
      setPanel((prev) => (prev === mode ? null : mode));
    },
    [editor]
  );

  const applyPanel = useCallback(() => {
    if (!editor || !panel) return;
    const url = panelUrl.trim();

    if (panel === "link") {
      if (!url) {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        setPanel(null);
        return;
      }
      const href = /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url) ? url : `https://${url}`;
      const { empty } = editor.state.selection;
      if (empty && !editor.isActive("link")) {
        // Sem seleção: insere o próprio endereço como texto clicável
        editor
          .chain()
          .focus()
          .insertContent(`<a href="${href}">${href}</a> `)
          .run();
      } else {
        editor
          .chain()
          .focus()
          .extendMarkRange("link")
          .setLink({ href, target: href.startsWith("/") ? undefined : "_blank" })
          .run();
      }
      setPanel(null);
      return;
    }

    if (panel === "video") {
      if (!extractYoutubeId(url)) {
        setPanelError("URL do YouTube não reconhecida. Cole o link do vídeo (watch, shorts ou youtu.be).");
        return;
      }
      editor.chain().focus().setYoutubeVideo(url, panelExtra.trim() || undefined).run();
      setPanel(null);
      return;
    }

    if (panel === "imageUrl") {
      if (!/^https?:\/\//i.test(url)) {
        setPanelError("Informe a URL completa da imagem (começando com https://).");
        return;
      }
      editor
        .chain()
        .focus()
        .setImage({ src: url, alt: panelExtra.trim() || "Imagem do artigo" })
        .run();
      setPanel(null);
    }
  }, [editor, panel, panelUrl, panelExtra]);

  const removeLink = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setPanel(null);
  }, [editor]);

  // Link interno rápido: aplica na seleção ou insere o texto já linkado
  const insertInternalLink = useCallback(
    (href: string, label: string) => {
      if (!editor || !href) return;
      const { empty } = editor.state.selection;
      if (empty) {
        editor.chain().focus().insertContent(`<a href="${href}">${label}</a>`).run();
      } else {
        editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
      }
    },
    [editor]
  );

  // Modelo de FAQ pronto para preencher
  const insertFaqTemplate = useCallback(() => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent(
        "<h2>Perguntas frequentes</h2>" +
          "<h3>Primeira pergunta?</h3><p>Resposta direta e completa.</p>" +
          "<h3>Segunda pergunta?</h3><p>Resposta direta e completa.</p>" +
          "<h3>Terceira pergunta?</h3><p>Resposta direta e completa.</p>"
      )
      .run();
  }, [editor]);

  // Insert table
  const insertTable = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  // Image upload (alt inicial = nome do arquivo; sem prompt que trava a automação)
  async function handleImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "Imagem do artigo";
        editor.chain().focus().setImage({ src: data.url, alt }).run();
      } else {
        alert(data.error || "Erro ao fazer upload da imagem.");
      }
    } catch {
      alert("Erro de conexão ao fazer upload.");
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  }

  if (!editor) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl min-h-[350px] flex items-center justify-center">
        <p className="text-slate-500 text-sm animate-pulse">Carregando editor...</p>
      </div>
    );
  }

  const readingMinutes = Math.max(1, Math.round(wordCount / 200));

  return (
    <div className="space-y-2">
      {/* Hidden image input */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageFile}
      />

      {/* ─── Toolbar ─────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-x-1 gap-y-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2">
        {/* Format */}
        <ToolbarSection>
          <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Negrito (Ctrl+B)">
            <b>B</b>
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Itálico (Ctrl+I)">
            <i>I</i>
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} title="Sublinhado (Ctrl+U)">
            <u>U</u>
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Tachado">
            <s>S</s>
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive("code")} title="Código inline">
            <span className="font-mono text-[10px]">`code`</span>
          </Btn>
        </ToolbarSection>

        <Sep />

        {/* Headings */}
        <ToolbarSection>
          <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Título H2 — seção principal">
            H2
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="Título H3 — subseção">
            H3
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} active={editor.isActive("heading", { level: 4 })} title="Título H4">
            H4
          </Btn>
        </ToolbarSection>

        <Sep />

        {/* Lists */}
        <ToolbarSection>
          <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Lista com marcadores">
            • Lista
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Lista numerada">
            1. Lista
          </Btn>
        </ToolbarSection>

        <Sep />

        {/* Blocks */}
        <ToolbarSection>
          <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Citação">
            ❝ Citação
          </Btn>
          <Btn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive("codeBlock")} title="Bloco de código">
            {"</>"}
          </Btn>
          <Btn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Linha separadora">
            ─ Separador
          </Btn>
          <Btn onClick={insertFaqTemplate} title="Inserir modelo de perguntas frequentes (FAQ)">
            ❓ FAQ
          </Btn>
        </ToolbarSection>

        <Sep />

        {/* Alignment */}
        <ToolbarSection>
          <Btn onClick={() => editor.chain().focus().setTextAlign("left").run()} active={editor.isActive({ textAlign: "left" })} title="Alinhar à esquerda">
            ⬅
          </Btn>
          <Btn onClick={() => editor.chain().focus().setTextAlign("center").run()} active={editor.isActive({ textAlign: "center" })} title="Centralizar">
            ☰
          </Btn>
          <Btn onClick={() => editor.chain().focus().setTextAlign("right").run()} active={editor.isActive({ textAlign: "right" })} title="Alinhar à direita">
            ➡
          </Btn>
        </ToolbarSection>

        <Sep />

        {/* Media & Special */}
        <ToolbarSection>
          <Btn onClick={() => openPanel("link")} active={editor.isActive("link") || panel === "link"} title="Inserir/editar link no texto selecionado">
            🔗 Link
          </Btn>
          <select
            aria-label="Inserir link interno"
            title="Inserir link interno (calculadoras e páginas do site)"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-md px-2 py-1.5 cursor-pointer max-w-[170px]"
            value=""
            onChange={(e) => {
              const item = INTERNAL_LINKS.find((l) => l.href === e.target.value);
              if (item) insertInternalLink(item.href, item.label);
              e.target.value = "";
            }}
          >
            <option value="">↗ Link interno…</option>
            {INTERNAL_LINKS.map((l) => (
              <option key={l.href} value={l.href}>
                {l.label}
              </option>
            ))}
          </select>
          <Btn onClick={() => openPanel("video")} active={panel === "video"} title="Incorporar vídeo do YouTube (player na página)">
            ▶️ Vídeo
          </Btn>
          <Btn onClick={() => imageInputRef.current?.click()} disabled={uploadingImage} title="Fazer upload de imagem">
            {uploadingImage ? "⏳ Upload..." : "🖼️ Imagem"}
          </Btn>
          <Btn onClick={() => openPanel("imageUrl")} active={panel === "imageUrl"} title="Inserir imagem por URL">
            🌐 Img URL
          </Btn>
          <Btn onClick={insertTable} title="Inserir tabela 3×3">
            ⊞ Tabela
          </Btn>
        </ToolbarSection>

        {/* Table controls — appear only when cursor is inside a table */}
        {showTableMenu && (
          <>
            <Sep />
            <ToolbarSection>
              <span className="text-[10px] text-slate-500 self-center pr-1">Tabela:</span>
              <Btn onClick={() => editor.chain().focus().addColumnBefore().run()} title="Adicionar coluna à esquerda">←+Col</Btn>
              <Btn onClick={() => editor.chain().focus().addColumnAfter().run()} title="Adicionar coluna à direita">+Col→</Btn>
              <Btn onClick={() => editor.chain().focus().deleteColumn().run()} title="Remover coluna">−Col</Btn>
              <Btn onClick={() => editor.chain().focus().addRowBefore().run()} title="Adicionar linha acima">↑+Lin</Btn>
              <Btn onClick={() => editor.chain().focus().addRowAfter().run()} title="Adicionar linha abaixo">+Lin↓</Btn>
              <Btn onClick={() => editor.chain().focus().deleteRow().run()} title="Remover linha">−Lin</Btn>
              <Btn onClick={() => editor.chain().focus().toggleHeaderRow().run()} title="Alternar linha de cabeçalho">Cabeçalho</Btn>
              <Btn onClick={() => editor.chain().focus().deleteTable().run()} title="Remover tabela inteira">🗑️ Tabela</Btn>
            </ToolbarSection>
          </>
        )}

        {/* Undo/Redo */}
        <div className="ml-auto flex items-center gap-1">
          <Btn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Desfazer (Ctrl+Z)">
            ↩ Desfazer
          </Btn>
          <Btn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Refazer (Ctrl+Y)">
            Refazer ↪
          </Btn>
        </div>
      </div>

      {/* ─── Barra inline: link / vídeo / imagem por URL ──────── */}
      {panel && (
        <div className="flex flex-wrap items-center gap-2 bg-slate-950 border border-orange-500/40 rounded-xl px-3 py-2.5">
          <span className="text-xs font-bold text-slate-300">
            {panel === "link" && "🔗 Link:"}
            {panel === "video" && "▶️ Vídeo do YouTube:"}
            {panel === "imageUrl" && "🌐 Imagem por URL:"}
          </span>
          <input
            ref={panelInputRef}
            type="url"
            value={panelUrl}
            onChange={(e) => setPanelUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyPanel();
              }
              if (e.key === "Escape") setPanel(null);
            }}
            placeholder={
              panel === "link"
                ? "https://… ou /ferramentas/calculadora-frete (aplica no texto selecionado)"
                : panel === "video"
                  ? "Cole a URL do vídeo (watch, shorts ou youtu.be)"
                  : "https://…/imagem.jpg"
            }
            className="flex-1 min-w-[220px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
          />
          {panel !== "link" && (
            <input
              type="text"
              value={panelExtra}
              onChange={(e) => setPanelExtra(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyPanel();
                }
              }}
              placeholder={panel === "video" ? "Título do vídeo (opcional)" : "Texto alternativo (alt)"}
              className="w-52 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
            />
          )}
          <Btn onClick={applyPanel} title="Aplicar (Enter)">
            ✓ Aplicar
          </Btn>
          {panel === "link" && editor.isActive("link") && (
            <Btn onClick={removeLink} title="Remover o link do trecho">
              Remover link
            </Btn>
          )}
          <Btn onClick={() => setPanel(null)} title="Cancelar (Esc)">
            ✕
          </Btn>
          {panelError && <p className="w-full text-[11px] text-red-400">{panelError}</p>}
          {panel === "link" && (
            <p className="w-full text-[10px] text-slate-500">
              Dica: selecione o texto no artigo antes de aplicar — o link fica escondido atrás do texto, sem URL visível.
            </p>
          )}
        </div>
      )}

      {/* ─── Editor Content Area ──────────────────────────────── */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden focus-within:border-orange-500/50 transition-colors duration-200">
        <EditorContent editor={editor} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          ✨ <strong className="text-slate-400">Colagem inteligente:</strong> cole texto formatado
          (ChatGPT, Docs, Word), código HTML, Markdown ou a URL de um vídeo do YouTube — tudo vira
          artigo formatado. O que você vê é o que aparece no site.
        </p>
        <p className="text-[10px] text-slate-500 whitespace-nowrap">
          {wordCount.toLocaleString("pt-BR")} palavras · ~{readingMinutes} min de leitura
        </p>
      </div>
    </div>
  );
}
