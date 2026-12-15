import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Preço do Diesel S10 em 2026 e o Impacto no Frete",
  description:
    "Como o preço do diesel S10 afeta o custo por km e a tabela ANTT: referência de R$ 7,33/L em set/2026 e como recalcular seu frete.",
  alternates: { canonical: "/blog/diesel-s10-preco" },
  openGraph: {
    title: "Preço do Diesel S10 em 2026 e o Impacto no Frete",
    description:
      "Diesel de referência da ANTT em R$ 7,33/L (set/2026): entenda o gatilho de reajuste da tabela e proteja sua margem.",
    url: "https://fretelab.com.br/blog/diesel-s10-preco",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Preço do diesel S10 em 2026 e o impacto no frete",
  description:
    "Como a variação do diesel S10 reajusta a tabela de piso mínimo da ANTT e o que o caminhoneiro deve recalcular no custo por km.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  inLanguage: "pt-BR",
  author: { "@type": "Organization", name: "FreteLab" },
  publisher: { "@type": "Organization", name: "FreteLab", url: "https://fretelab.com.br" },
  mainEntityOfPage: "https://fretelab.com.br/blog/diesel-s10-preco",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SEOBreadcrumb
        items={[
          { name: "Blog", item: "/blog" },
          { name: "Preço do diesel S10", item: "/blog/diesel-s10-preco" },
        ]}
      />
      <main className="min-h-screen bg-slate-50/50 py-12 px-4">
        <article className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200/80 shadow-sm space-y-6 text-slate-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Preço do diesel S10 em 2026: o que muda no seu frete
          </h1>
          <p>
            O diesel é o maior custo de uma viagem — e é ele que move a tabela de piso mínimo da ANTT. Na última
            atualização, a <strong>Portaria SUROC nº 22/2026</strong> (vigente desde 30/09/2026) adotou o diesel S10 de
            referência de <strong>R$ 7,33 por litro</strong> e reajustou os coeficientes de deslocamento (CCD) da
            tabela entre 2,09% e 3,29%.
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Por que a tabela ANTT muda com o diesel?</h2>
          <p>
            A Lei nº 13.703/2018 prevê reajuste dos pisos mínimos quando o preço do diesel varia 5% ou mais em relação
            à referência anterior, além das revisões periódicas. Quando o diesel sobe, o CCD (custo de deslocamento
            por km) sobe junto — e o piso mínimo da sua rota aumenta.
          </p>
          <h2 className="text-2xl font-bold text-slate-900">O que recalcular quando o diesel muda</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Custo por km:</strong> diesel representa a maior fatia do custo variável. Recalcule na{" "}
              <Link href="/ferramentas/calculadora-custo-operacional" className="text-primary font-semibold underline">
                calculadora de custo por km
              </Link>
              .
            </li>
            <li>
              <strong>Gasto da viagem:</strong> estime litros e valor total na{" "}
              <Link href="/ferramentas/calculadora-diesel" className="text-primary font-semibold underline">
                calculadora de diesel
              </Link>
              .
            </li>
            <li>
              <strong>Piso mínimo legal:</strong> confira o novo valor da sua rota na{" "}
              <Link href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
                tabela de frete ANTT 2026
              </Link>
              .
            </li>
            <li>
              <strong>Margem:</strong> compare o frete oferecido com seu custo real antes de aceitar — e não esqueça a{" "}
              <Link href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
                hora parada
              </Link>{" "}
              se a espera passar de 5 horas.
            </li>
          </ul>
          <p>
            Exemplo rápido: um caminhão que faz 2,5 km/l gasta 400 litros numa viagem de 1.000 km. A R$ 7,33/L, são
            R$ 2.932,00 só de diesel — mais da metade do piso mínimo de um truck de 3 eixos nessa distância
            (R$ 5.759,56 pela tabela vigente). Quem não recalcula, roda no prejuízo sem perceber.
          </p>
        </article>
      </main>
    </>
  );
}
