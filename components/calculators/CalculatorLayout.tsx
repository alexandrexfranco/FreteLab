import { ReactNode } from "react";
import Link from "next/link";


const FERRAMENTAS_RELACIONADAS = [
  { href: "/ferramentas/calculadora-hora-parada", label: "Calculadora de hora parada e estadia (Lei 11.442)" },
  { href: "/ferramentas/calculadora-antt", label: "Tabela de frete ANTT 2026 — piso mínimo" },
  { href: "/ferramentas/calculadora-frete", label: "Calculadora de frete de caminhão" },
  { href: "/ferramentas/calculadora-custo-operacional", label: "Custo por km do caminhão" },
];

interface CalculatorLayoutProps {
  title: string;
  description: string;
  quickAnswer?: ReactNode;
  children: ReactNode;
  seoContent: ReactNode;
  faqSection: ReactNode;
}

export default function CalculatorLayout({
  title,
  description,
  quickAnswer,
  children,
  seoContent,
  faqSection,
}: CalculatorLayoutProps) {
  return (
    <article className="min-h-screen bg-slate-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: title,
            description,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "pt-BR",
            offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
            publisher: { "@type": "Organization", name: "FreteLab", url: "https://fretelab.com.br" },
          }),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Header Title Section */}
        <header className="mb-8 md:mb-12 text-left no-print">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            {title}
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed">
            {description}
          </p>
          {quickAnswer && (
            <div className="mt-5 max-w-3xl bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-base text-slate-800 leading-relaxed">
              <strong className="text-emerald-800">Resposta curta: </strong>
              {quickAnswer}
            </div>
          )}
        </header>

        {/* Operational Calculator Panel */}
        <div className="mb-12 md:mb-16">
          {children}
        </div>

        {/* Explanatory SEO Block */}
        <section className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm mb-12 prose prose-slate max-w-none no-print">
          <div className="text-slate-700 leading-relaxed space-y-6">{seoContent}</div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm no-print">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mb-8 flex items-center gap-2">
            <span className="w-3 h-6 bg-primary rounded-full inline-block"></span>
            Perguntas Frequentes
          </h2>
          <div className="divide-y divide-slate-100">{faqSection}</div>
        </section>

        {/* Ferramentas relacionadas (links internos) */}
        <nav aria-label="Ferramentas relacionadas" className="mt-12 bg-slate-900 rounded-2xl p-6 md:p-8 no-print">
          <h2 className="text-xl font-extrabold text-white mb-4">Ferramentas mais usadas pelos caminhoneiros</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FERRAMENTAS_RELACIONADAS.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="block bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-xl px-4 py-3 transition-colors">
                  {f.label} →
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
