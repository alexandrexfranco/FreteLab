import sanitizeHtml from "sanitize-html";

/**
 * Sanitiza o HTML do corpo de um artigo do blog.
 *
 * Permite as tags seguras que o editor produz (títulos, listas, tabelas,
 * imagens, links) e iframes SOMENTE do YouTube (player incorporado).
 * Remove scripts, handlers inline (on*), URLs javascript: e qualquer
 * outro iframe/embed.
 *
 * O comentário `<!-- keywords: ... -->` que o painel usa para guardar as
 * palavras-chave é preservado (ele não é renderizado ao leitor).
 */
export function sanitizeArticleHtml(html: string): string {
  if (!html) return html;

  // Preserva o comentário de keywords do painel (não aparece ao leitor).
  const keywordsMatch = html.match(/<!--\s*keywords:[\s\S]*?-->/);
  const keywordsComment = keywordsMatch ? keywordsMatch[0] : "";
  const withoutComment = keywordsComment
    ? html.replace(keywordsComment, "")
    : html;

  const clean = sanitizeHtml(withoutComment, {
    allowedTags: [
      "p", "br", "hr",
      "h2", "h3", "h4", "h5", "h6",
      "strong", "b", "em", "i", "u", "s", "strike", "code", "pre",
      "blockquote",
      "ul", "ol", "li",
      "a",
      "img",
      "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
      "div", "span",
      "iframe",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel", "class"],
      img: ["src", "alt", "title", "width", "height", "loading", "class"],
      iframe: [
        "src", "title", "width", "height", "loading",
        "allow", "allowfullscreen", "referrerpolicy", "frameborder",
      ],
      div: ["class", "data-youtube-video", "data-video-id"],
      span: ["class"],
      th: ["colspan", "rowspan", "class"],
      td: ["colspan", "rowspan", "class"],
      p: ["class", "style"],
      h2: ["class", "style", "id"],
      h3: ["class", "style", "id"],
      h4: ["class", "style", "id"],
      li: ["class"],
      code: ["class"],
    },
    // Só text-align inline (alinhamento do editor); nada de position/background.
    allowedStyles: {
      "*": {
        "text-align": [/^(left|center|right|justify)$/],
      },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["http", "https"],
      iframe: ["https"],
    },
    // Player incorporado: apenas YouTube (domínio sem cookies ou normal).
    allowedIframeHostnames: [
      "www.youtube-nocookie.com",
      "youtube-nocookie.com",
      "www.youtube.com",
      "youtube.com",
    ],
    // Iframe sem src permitido (host fora da lista) some por completo.
    exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src,
    transformTags: {
      // Links externos abrem em nova aba com rel seguro; internos ficam na aba.
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        const isExternal = /^https?:\/\//i.test(href) && !href.includes("fretelab.com.br");
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {}),
          },
        };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, loading: attribs.loading || "lazy" },
      }),
      iframe: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          loading: attribs.loading || "lazy",
          title: attribs.title || "Vídeo do YouTube",
          allowfullscreen: "true",
          referrerpolicy: attribs.referrerpolicy || "strict-origin-when-cross-origin",
        },
      }),
    },
  });

  return keywordsComment ? `${clean.trim()}\n${keywordsComment}` : clean;
}
