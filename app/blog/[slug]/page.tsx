import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import AdSenseBanner from "@/components/ads/AdSenseBanner";
import { prisma } from "@/lib/prisma";
import { sanitizeArticleHtml } from "@/lib/sanitizeArticleHtml";
import { embedYoutubeLinks } from "@/lib/embedYoutubeLinks";
import { splitLongParagraphs } from "@/lib/splitLongParagraphs";
import "@/app/blog.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const article = await prisma.article.findUnique({
      where: { slug },
    });

    if (!article || !article.published || (article.publishedAt && article.publishedAt > new Date())) {
      return {
        title: "Artigo não encontrado",
      };
    }

    return {
      title: article.title,
      description: article.summary,
      alternates: {
        canonical: `/blog/${slug}`,
      },
      openGraph: {
        title: article.title,
        description: article.summary,
        type: "article",
        url: `https://fretelab.com.br/blog/${slug}`,
        publishedTime: article.publishedAt?.toISOString(),
        modifiedTime: article.updatedAt.toISOString(),
      },
    };
  } catch (err) {
    return {
      title: "Artigo",
    };
  }
}

// Force dynamic rendering to prevent database fetch errors during static compilation
export const dynamic = "force-dynamic";

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  let article: any = null;

  try {
    article = await prisma.article.findUnique({
      where: { slug },
      include: {
        category: true,
        author: {
          select: { name: true, email: true },
        },
      },
    });
  } catch (error) {
    console.error("Database connection error fetching article:", error);
  }

  if (!article || !article.published || (article.publishedAt && article.publishedAt > new Date())) {
    notFound();
  }

  // Schema JSON-LD BlogPosting
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.summary,
    "inLanguage": "pt-BR",
    "mainEntityOfPage": `https://fretelab.com.br/blog/${article.slug}`,
    "image": (article as any).coverImageUrl || "https://fretelab.com.br/logo-fretelab.svg",
    "datePublished": article.publishedAt?.toISOString() || article.createdAt.toISOString(),
    "dateModified": article.updatedAt.toISOString(),
    "author": {
      "@type": "Person",
      "name": "Alexandre Franco",
      "jobTitle": "Entusiasta em Logística",
      "image": "https://fretelab.com.br/alexandre-franco.svg",
      "url": "https://fretelab.com.br/autor",
      "sameAs": ["https://www.linkedin.com/in/alexandrexfranco/"],
    },
    "publisher": {
      "@type": "Organization",
      "name": "FreteLab",
      "url": "https://fretelab.com.br",
      "logo": {
        "@type": "ImageObject",
        "url": "https://fretelab.com.br/logo-fretelab.svg",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SEOBreadcrumb
        items={[
          { name: "Blog", item: "/blog" },
          { name: article.title, item: `/blog/${article.slug}` },
        ]}
      />

      <main className="min-h-screen bg-slate-50/50 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Reading Column */}
          <article className="lg:col-span-8 bg-white p-6 md:p-12 rounded-2xl border border-slate-200/80 shadow-sm space-y-8">
            <header className="space-y-4 border-b border-slate-100 pb-6">
              {/* Category tag and publish date */}
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span className="text-primary">{article.category?.name || "Geral"}</span>
                <span className="text-slate-300">•</span>
                <span>
                  {new Date(article.publishedAt || article.createdAt).toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {article.title}
              </h1>
              
              <p className="text-base text-slate-500 font-medium leading-relaxed italic">
                {article.summary}
              </p>
            </header>

            {/* Cover Image Hero */}
            {(article as any).coverImageUrl && (
              <div className="rounded-xl overflow-hidden border border-slate-100 shadow-sm -mx-6 md:-mx-12">
                <img
                  src={(article as any).coverImageUrl}
                  alt={article.title}
                  className="w-full h-56 md:h-80 object-cover"
                />
              </div>
            )}

            {/* Premium ad banner spacing */}
            <AdSenseBanner slot="1000000016" minHeight={90} className="my-2" />

            {/* Article Content — rendered from TipTap HTML */}
            <section
              className="article-body"
              dangerouslySetInnerHTML={{
                __html: splitLongParagraphs(sanitizeArticleHtml(embedYoutubeLinks(article.content))),
              }}
            />

            <AdSenseBanner slot="1000000017" minHeight={250} />
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* E-E-A-T Author Box */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 text-center md:text-left">
              <h3 className="font-extrabold text-sm text-slate-400 uppercase tracking-wider">
                Autor & Revisão
              </h3>
              
              <div className="flex flex-col md:flex-row items-center gap-4">
                <img
                  src="/alexandre-franco.svg"
                  alt="Alexandre Franco"
                  className="w-14 h-14 rounded-full object-cover shadow-md select-none shrink-0"
                />
                <div>
                  <h4 className="font-bold text-white text-md">Alexandre Franco</h4>
                  <span className="text-xs text-slate-400 block">Entusiasta em Logística</span>
                  <a
                    href="https://www.linkedin.com/in/alexandrexfranco/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn de Alexandre Franco"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-secondary-hover"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
                      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-normal">
                Este artigo foi elaborado por mim entusiasta em logística. Fórmulas e dados regulatórios de fretes são verificados de acordo com as resoluções da ANTT e órgãos vigentes.
              </p>

              <div className="pt-2">
                <Link
                  href="/autor"
                  className="text-xs font-bold text-secondary hover:text-secondary-hover underline flex items-center gap-1 justify-center md:justify-start"
                >
                  Conhecer o autor <span>→</span>
                </Link>
              </div>
            </div>

            {/* CTA: Tools Promotion */}
            <div className="bg-gradient-to-br from-primary/5 to-blue-500/5 border border-primary/20 p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 tracking-tight">
                Calculadoras Gratuitas
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Faça o planejamento completo da sua rota em segundos e evite prejuízos na estrada.
              </p>
              <div className="flex flex-col gap-2">
                <Link
                  href="/ferramentas/calculadora-frete"
                  className="bg-primary hover:bg-primary-hover text-white text-xs text-center font-bold py-2.5 rounded-xl transition-all shadow-md shadow-primary/10"
                >
                  Calcular Preço de Frete
                </Link>
                <Link
                  href="/ferramentas/calculadora-hora-parada"
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs text-center font-bold py-2.5 rounded-xl transition-all"
                >
                  Calcular Hora Parada (Estadia)
                </Link>
                <Link
                  href="/ferramentas/calculadora-antt"
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs text-center font-bold py-2.5 rounded-xl transition-all"
                >
                  Tabela de Frete ANTT 2026
                </Link>
                <Link
                  href="/ferramentas/calculadora-custo-operacional"
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs text-center font-bold py-2.5 rounded-xl transition-all"
                >
                  Calcular Custo por KM
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
