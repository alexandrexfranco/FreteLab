/**
 * Converte parágrafos que contêm apenas um link do YouTube em player
 * incorporado responsivo, na renderização pública do artigo.
 *
 * Cobre artigos antigos/publicados antes do botão "Vídeo" do editor,
 * inclusive o formato "Assista no YouTube: Título (Canal): URL".
 * Links do YouTube no meio de um parágrafo de texto não são alterados.
 */

const YT_URL =
  "https?://(?:www\\.)?(?:youtube\\.com/(?:watch\\?[^\"'\\s<>]*v=|shorts/|embed/|live/)|youtube-nocookie\\.com/embed/|youtu\\.be/)([A-Za-z0-9_-]{11})[^\"'\\s<>]*";

function embedHtml(videoId: string, title: string): string {
  const safeTitle = title.replace(/"/g, "&quot;").trim() || "Vídeo do YouTube";
  return (
    `<div class="video-embed" data-youtube-video="" data-video-id="${videoId}">` +
    `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}" ` +
    `title="${safeTitle}" loading="lazy" ` +
    `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
    `allowfullscreen="true" referrerpolicy="strict-origin-when-cross-origin" frameborder="0"></iframe></div>`
  );
}

export function embedYoutubeLinks(html: string): string {
  if (!html || !html.includes("youtu")) return html;

  // 1) "Assista no YouTube: Título (Canal): <a href=URL>URL</a>" (ou texto puro)
  let out = html.replace(
    new RegExp(
      `<p[^>]*>\\s*Assista no YouTube:\\s*([^<:]+?)(?:\\s*\\([^)]*\\))?\\s*:\\s*(?:<a[^>]*href="${YT_URL}"[^>]*>[^<]*</a>|${YT_URL})\\s*</p>`,
      "gi"
    ),
    (_m, title: string, idFromLink?: string, idFromText?: string) =>
      embedHtml(idFromLink || idFromText || "", title)
  );

  // 2) Parágrafo só com o link do vídeo (texto do link = URL ou qualquer texto curto)
  out = out.replace(
    new RegExp(`<p[^>]*>\\s*<a[^>]*href="${YT_URL}"[^>]*>([^<]{0,120})</a>\\s*</p>`, "gi"),
    (_m, videoId: string, linkText: string) =>
      embedHtml(videoId, /https?:\/\//.test(linkText) ? "Vídeo do YouTube" : linkText)
  );

  // 3) Parágrafo só com a URL em texto puro
  out = out.replace(
    new RegExp(`<p[^>]*>\\s*${YT_URL}\\s*</p>`, "gi"),
    (_m, videoId: string) => embedHtml(videoId, "Vídeo do YouTube")
  );

  return out;
}
