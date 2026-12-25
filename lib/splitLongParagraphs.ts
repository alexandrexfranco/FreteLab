/**
 * Quebra parágrafos longos do corpo do artigo em parágrafos curtos e
 * completos (padrão definido pelo Alexandre em 25/12/2026, pensando em
 * leitura no celular e no AdSense):
 * - parágrafo de 2 a 3 linhas no celular (teto de 3 linhas);
 * - 1 a 3 frases curtas e completas por parágrafo;
 * - cada parágrafo termina no ponto final, nunca na vírgula;
 * - sem espaços em branco desnecessários.
 *
 * A quebra só acontece ENTRE frases completas e somente em pontos onde
 * nenhuma tag inline (strong, a, em...) está aberta, para preservar
 * links, negritos e demais marcações exatamente como foram publicados.
 * Nenhum fato, número ou palavra é alterado: só muda onde o parágrafo
 * termina. Uma frase única muito longa permanece inteira num parágrafo,
 * porque quebrá-la no meio violaria a regra do ponto final.
 */

const MAX_CHARS = 150; // ~2–3 linhas no celular
const MAX_WORDS = 28;

const ABBREVIATIONS = new Set([
  "ex", "dr", "dra", "sr", "sra", "art", "nº", "no", "pág", "pag",
  "etc", "obs", "ref", "cap", "vol", "ed", "fig", "tab",
]);

function textOf(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(text: string): number {
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

/** É fim de frase? O ponto precisa vir depois de palavra e antes de
 *  espaço + maiúscula/dígito/aspas, sem ser decimal (R$ 7,05 / 1.000)
 *  nem abreviação conhecida (ex., art., nº.). */
function isSentenceEnd(text: string, index: number): boolean {
  const ch = text[index];
  if (ch !== "." && ch !== "!" && ch !== "?" && ch !== "…") return false;
  if (ch === ".") {
    const prev = text[index - 1] || "";
    const next = text[index + 1] || "";
    if (/\d/.test(prev) && /\d/.test(next)) return false; // 1.000 / 13.103
    const wordMatch = text.slice(0, index).match(/([\p{L}º]+)$/u);
    if (wordMatch && ABBREVIATIONS.has(wordMatch[1].toLowerCase())) return false;
    if (prev === "." ) return false; // reticências
  }
  return true;
}

/**
 * Divide o HTML interno de um <p> em frases completas (HTML preservado).
 * Só corta onde nenhuma tag inline está aberta.
 */
function splitHtmlSentences(inner: string): string[] {
  const sentences: string[] = [];
  let current = "";
  let openTags = 0;
  let i = 0;

  while (i < inner.length) {
    if (inner[i] === "<") {
      const tagEnd = inner.indexOf(">", i);
      if (tagEnd === -1) break;
      const tag = inner.slice(i, tagEnd + 1);
      current += tag;
      if (/^<\//.test(tag)) openTags = Math.max(0, openTags - 1);
      else if (!/\/>$/.test(tag) && !/^<(br|hr|img)\b/i.test(tag)) openTags += 1;
      i = tagEnd + 1;
      continue;
    }

    current += inner[i];

    if (openTags === 0 && isSentenceEnd(inner, i)) {
      // Consome aspas/parênteses de fechamento e tags de fechamento
      // que venham logo depois da pontuação.
      let j = i + 1;
      while (j < inner.length && /["”'\)\]]/.test(inner[j])) {
        current += inner[j];
        j += 1;
      }
      // Precisa haver espaço e começo de nova frase depois.
      const rest = inner.slice(j);
      const nextMatch = rest.match(/^\s+([\p{Lu}\d"“'(])/u);
      if (nextMatch) {
        sentences.push(current.trim());
        current = "";
        i = j + (rest.length - rest.trimStart().length);
        continue;
      }
    }
    i += 1;
  }

  if (current.trim()) sentences.push(current.trim());
  return sentences.filter(Boolean);
}

/** Agrupa frases vizinhas em parágrafos curtos (2–3 linhas no celular). */
function groupSentences(sentences: string[]): string[] {
  const paragraphs: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (!current) {
      current = sentence;
      continue;
    }
    const candidate = `${current} ${sentence}`;
    const candidateText = textOf(candidate);
    if (candidateText.length <= MAX_CHARS && wordCount(candidateText) <= MAX_WORDS) {
      current = candidate;
    } else {
      paragraphs.push(current);
      current = sentence;
    }
  }
  if (current) paragraphs.push(current);
  return paragraphs;
}

/** Divide um texto puro (ex.: resposta de FAQ) em parágrafos curtos. */
export function splitTextParagraphs(text: string): string[] {
  if (!text) return [];
  const sentences = splitHtmlSentences(text);
  return groupSentences(sentences.length ? sentences : [text]);
}

/**
 * Aplica a quebra a todos os <p> longos do HTML do artigo.
 * Parágrafos curtos, de tabela, com imagem/vídeo ou com quebra manual
 * ficam exatamente como estão.
 */
export function splitLongParagraphs(html: string): string {
  if (!html) return html;
  return html.replace(/<p(\s[^>]*)?>([\s\S]*?)<\/p>/gi, (match, attrs, inner) => {
    if (/<(img|iframe|table|ul|ol|br|div|h[1-6])\b/i.test(inner)) return match;
    const text = textOf(inner);
    if (text.length <= MAX_CHARS && wordCount(text) <= MAX_WORDS) return match;
    const sentences = splitHtmlSentences(inner);
    if (sentences.length < 2) return match;
    const paragraphs = groupSentences(sentences);
    if (paragraphs.length < 2) return match;
    const attrText = attrs || "";
    return paragraphs.map((p) => `<p${attrText}>${p}</p>`).join("\n");
  });
}
