import { Node, mergeAttributes } from "@tiptap/core";

/**
 * Extensão TipTap de vídeo do YouTube incorporado.
 *
 * - Comando `setYoutubeVideo(urlOuId, titulo?)`: aceita URL watch/shorts/
 *   youtu.be/embed ou o ID puro e insere o player responsivo 16:9.
 * - O HTML salvo é um wrapper `.video-embed` com iframe do
 *   youtube-nocookie (lazy loading, título acessível) — o CSS público
 *   (app/blog.css) e o do editor (app/editor.css) cuidam do responsivo.
 * - Ao reabrir um artigo no editor, o player é reconhecido de volta
 *   (parseHTML) e continua editável/removível como bloco.
 */

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

/** Extrai o ID do vídeo de qualquer formato de URL do YouTube. */
export function extractYoutubeId(input: string): string | null {
  if (!input) return null;
  const text = input.trim();
  if (YOUTUBE_ID_RE.test(text)) return text;
  const patterns = [
    /(?:youtube\.com\/watch\?[^#]*\bv=)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = text.match(re);
    if (match) return match[1];
  }
  return null;
}

/** True se o texto inteiro é só uma URL do YouTube (para colagem virar player). */
export function isStandaloneYoutubeUrl(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  return extractYoutubeId(trimmed) !== null;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    youtubeEmbed: {
      setYoutubeVideo: (urlOrId: string, title?: string) => ReturnType;
    };
  }
}

export const YoutubeEmbed = Node.create({
  name: "youtubeEmbed",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      videoId: { default: null },
      title: { default: "Vídeo do YouTube" },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-youtube-video]',
        getAttrs: (node) => {
          const el = node as HTMLElement;
          const iframe = el.querySelector("iframe");
          const id =
            el.getAttribute("data-video-id") ||
            (iframe ? extractYoutubeId(iframe.getAttribute("src") || "") : null);
          if (!id) return false;
          return {
            videoId: id,
            title: iframe?.getAttribute("title") || "Vídeo do YouTube",
          };
        },
      },
      {
        tag: "iframe[src]",
        getAttrs: (node) => {
          const el = node as HTMLElement;
          const id = extractYoutubeId(el.getAttribute("src") || "");
          if (!id) return false;
          return {
            videoId: id,
            title: el.getAttribute("title") || "Vídeo do YouTube",
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { videoId, title } = HTMLAttributes;
    return [
      "div",
      mergeAttributes({
        class: "video-embed",
        "data-youtube-video": "",
        "data-video-id": videoId,
      }),
      [
        "iframe",
        {
          src: `https://www.youtube-nocookie.com/embed/${videoId}`,
          title: title || "Vídeo do YouTube",
          loading: "lazy",
          allow:
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          allowfullscreen: "true",
          referrerpolicy: "strict-origin-when-cross-origin",
          frameborder: "0",
        },
      ],
    ];
  },

  addCommands() {
    return {
      setYoutubeVideo:
        (urlOrId: string, title?: string) =>
        ({ commands }) => {
          const videoId = extractYoutubeId(urlOrId);
          if (!videoId) return false;
          return commands.insertContent({
            type: this.name,
            attrs: { videoId, title: title || "Vídeo do YouTube" },
          });
        },
    };
  },
});
