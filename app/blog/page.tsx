import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";
import BlogHub from "@/components/blog/BlogHub";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Blog do Caminhoneiro: Frete, ANTT e Lei do Motorista",
  description:
    "Guias práticos sobre tabela ANTT, hora parada, Lei 13.103, custo por km e preço do diesel para caminhoneiros e transportadoras.",
  alternates: {
    canonical: "/blog",
  },
};

// Force dynamic rendering to fetch fresh posts and prevent compile-time DB connection errors
export const dynamic = "force-dynamic";

export default async function Page() {
  let articles: any[] = [];
  let dbWarning = false;

  try {
    articles = await prisma.article.findMany({
      where: { 
        published: true,
        publishedAt: {
          lte: new Date()
        }
      },
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        author: {
          select: { name: true, email: true },
        },
      },
    });
  } catch (error) {
    console.warn("Database connection warning on public blog index page. Using empty fallback:", error);
    dbWarning = true;
  }

  // Artigos estáticos (rotas próprias em app/blog/<slug>) que também aparecem no índice.
  const staticArticles = [
    {
      id: "static-diesel-s10-preco",
      title: "Preço do diesel S10 em 2026: o que muda no seu frete",
      slug: "diesel-s10-preco",
      summary:
        "Diesel S10 a R$ 7,05/L na média ANP de dezembro de 2026: como o preço mexe no custo por km, no gatilho de 5% da tabela ANTT e na sua margem.",
      published: true,
      createdAt: "2026-12-19T12:00:00.000Z",
      coverImageUrl: null,
      category: { name: "Custos e Diesel", slug: "custos-e-diesel" },
      author: { name: "Alexandre Franco", email: "" },
    },
    {
      id: "static-lei-13103-2015-descanso-motorista",
      title: "Lei 13.103/2015: descanso do motorista, jornada e hora parada",
      slug: "lei-13103-2015-descanso-motorista",
      summary:
        "Jornada de 8h, descanso de 11h ininterruptas, pausa de 30 min a cada 6h e descanso semanal de 35h — com as mudanças do STF na ADI 5322 e a hora parada após 5h de espera.",
      published: true,
      createdAt: "2026-12-19T12:00:00.000Z",
      coverImageUrl: null,
      category: { name: "Lei do Motorista", slug: "lei-do-motorista" },
      author: { name: "Alexandre Franco", email: "" },
    },
  ];
  const dbSlugs = new Set(articles.map((art) => art.slug));
  const allArticles = [...articles, ...staticArticles.filter((art) => !dbSlugs.has(art.slug))].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const faqItems = [
    {
      question: "Qual o objetivo do blog do FreteLab?",
      answer:
        "Nosso blog visa fornecer guias técnicos detalhados e explicações práticas sobre impostos de frete, custos de diesel, resoluções da ANTT e metodologias para que caminhoneiros e gestores operem com maior lucratividade.",
    },
    {
      question: "Quem escreve e revisa os artigos do blog?",
      answer:
        "Os artigos são elaborados por mim entusiasta em logística. Fórmulas e dados regulatórios de fretes são verificados de acordo com as resoluções da ANTT e órgãos vigentes.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb items={[{ name: "Blog", item: "/blog" }]} />
      
      <main className="min-h-screen bg-slate-50/50 py-12 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <header className="text-center md:text-left space-y-4 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Blog do FreteLab
            </h1>
            <p className="text-base md:text-lg text-slate-500 leading-relaxed">
              Guias completos, análises técnicas, dicas de economia e as novidades mais importantes de transporte e logística no Brasil.
            </p>
          </header>

          {/* Database warning alert for local setup check */}
          {dbWarning && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-xs py-3.5 px-4 rounded-xl max-w-2xl">
              <strong className="font-bold">Nota de Desenvolvimento:</strong> O banco de dados local não está conectado ou configurado. Adicione sua URL de conexão no arquivo `.env` para listar seus posts reais.
            </div>
          )}

          {/* Blog Hub with filter search */}
          <BlogHub initialArticles={allArticles} />

          {/* AdSense Placement */}
          <AdSenseBanner slot="1000000015" minHeight={250} />

          {/* FAQ Section for blog hub index */}
          <section className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm max-w-4xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Dúvidas Frequentes</h2>
            <FAQAccordion items={faqItems} id="blog-faq" />
          </section>
        </div>
      </main>
    </>
  );
}
