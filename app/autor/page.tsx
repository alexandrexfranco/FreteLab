import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Quem Escreve: Alexandre Franco",
  description:
    "Conheça Alexandre Franco, entusiasta em logística e autor do conteúdo do FreteLab. Fórmulas e dados verificados de acordo com as resoluções da ANTT.",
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
                <span className="text-xs text-slate-400">Entusiasta em Logística</span>
              </div>
            </div>

            <div className="md:col-span-3 prose prose-slate">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Alexandre Franco</h2>
              <p className="text-slate-600 leading-relaxed">
                Sou entusiasta em logística e escrevo o conteúdo do <strong>FreteLab</strong> pensando em quem vive
                de frete: caminhoneiros autônomos e transportadoras que precisam fazer as contas certas antes de
                aceitar uma carga.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Os artigos são elaborados por mim entusiasta em logística. Fórmulas e dados regulatórios de fretes
                são verificados de acordo com as resoluções da ANTT e órgãos vigentes.
              </p>

              <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Revisão e Fontes</h3>
              <p className="text-slate-600 leading-relaxed">
                Nossas calculadoras baseiam-se em resoluções ativas do Ministério da Infraestrutura, agências reguladoras (ANTT)
                e órgãos federais. Realizamos revisões periódicas sempre que ocorrem alterações na tabela oficial de piso mínimo
                de frete ou flutuações estruturais nas alíquotas do ICMS interestadual.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
