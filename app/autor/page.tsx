import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Quem Escreve: Alexandre Franco",
  description:
    "Conheça Alexandre Franco, entusiasta em logística e autor do FreteLab. Curso Graduação em Logística na UniFatecie, Tecnólogo em Inteligência Artificial na GRAN e Técnico em Informática para Internet no IFSC.",
  alternates: {
    canonical: "/autor",
  },
};

export default function Page() {
  return (
    <>
      <SEOBreadcrumb items={[
        { name: "Autor", item: "/autor" }
      ]} />
      <article className="min-h-screen bg-slate-50/50 py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200 shadow-sm">
          <header className="border-b border-slate-100 pb-8 mb-8 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Quem escreve no FreteLab</h1>
            <p className="text-lg text-slate-500">
              Conteúdo prático de logística e frete, com fórmulas e dados verificados para o dia a dia de quem roda.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            <div className="md:col-span-1 flex flex-col items-center">
              <img
                src="/alexandre-franco.svg"
                alt="Alexandre Franco"
                className="w-32 h-32 rounded-full object-cover shadow-md select-none mb-4"
              />
              <div className="text-center">
                <span className="font-bold text-slate-900 block">Alexandre Franco</span>
                <span className="text-xs text-slate-400 block">Entusiasta em Logística</span>
                <a
                  href="https://www.linkedin.com/in/alexandrexfranco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Alexandre Franco"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-secondary-hover"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="md:col-span-3 prose prose-slate">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Alexandre Franco</h2>
              <p className="text-slate-600 leading-relaxed">
                Sou Alexandre Franco, entusiasta em logística, com trajetória construída entre tecnologia, transporte
                e logística — mais de 7 anos de experiência em suporte de TI e vivência profunda no setor logístico,
                em diversas frentes operacionais e administrativas.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Minha formação une logística e tecnologia: curso a Graduação em Logística no Centro Universitário
                UniFatecie, o Tecnólogo em Inteligência Artificial na GRAN e o Técnico em Informática para Internet
                no IFSC.
              </p>
              <p className="text-slate-600 leading-relaxed">
                É dessa combinação — operação real de transporte somada aos estudos — que nascem as calculadoras e os
                artigos do FreteLab, para otimizar operações, reduzir desperdícios e criar soluções mais eficientes
                para o setor.
              </p>

              <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Revisão e Fontes</h3>
              <p className="text-slate-600 leading-relaxed">
                As calculadoras baseiam-se em resoluções ativas do Ministério da Infraestrutura, agências reguladoras (ANTT)
                e órgãos federais. Faço revisões periódicas sempre que ocorrem alterações na tabela oficial de piso mínimo
                de frete ou flutuações estruturais nas alíquotas do ICMS interestadual.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
