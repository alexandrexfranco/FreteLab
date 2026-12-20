import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Sobre o FreteLab",
  description:
    "Conheça a missão do FreteLab: simplificar o dia a dia do setor logístico e de transportes rodoviários por meio de calculadoras gratuitas e conteúdo técnico.",
  alternates: {
    canonical: "/sobre",
  },
};

export default function Page() {
  return (
    <>
      <SEOBreadcrumb items={[{ name: "Sobre o FreteLab", item: "/sobre" }]} />
      <article className="min-h-screen bg-slate-50/50 py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200 shadow-sm prose prose-slate">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Sobre o FreteLab</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            O <strong>FreteLab</strong> é o meu site de calculadoras gratuitas de frete para
            caminhoneiros autônomos e transportadoras, sem cadastro: hora parada/estadia (Lei
            11.442/2007, R$ 2,50/t·h em 2026), piso mínimo ANTT (Portaria SUROC nº 22/2026, tabelas
            A–D), custo por km, cubagem, pedágio e vale-pedágio, valores de frete por rota (CONAB)
            e o simulador &quot;Vale a pena rodar?&quot;, que cruza a oferta do embarcador com o
            piso ANTT, o custo de referência e a média CONAB da rota.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            O <strong>FreteLab</strong> nasceu com um propósito claro: democratizar o acesso a ferramentas e
            informações técnicas para o ecossistema do transporte rodoviário de cargas no Brasil.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Sei que o dia a dia nas estradas e escritórios de logística é desafiador. Caminhoneiros autônomos, frotistas e
            operadores logísticos lidam constantemente com margens de lucro apertadas, oscilações no preço do diesel e
            regulamentações complexas da ANTT.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Minha missão</h2>
          <p className="text-slate-600 leading-relaxed">
            Oferecer calculadoras gratuitas, sem necessidade de cadastro, com fórmulas e fontes oficiais explicadas, para que motoristas e gestores simulem custos operacionais e negociem fretes de forma justa e transparente.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Como trabalho</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            <li>
              <strong>Transparência:</strong> Explico a metodologia matemática das calculadoras e indico as fontes oficiais utilizadas, como ANTT e CONAB.
            </li>
            <li>
              <strong>Acessibilidade:</strong> Plataforma leve, otimizada para telefones celulares de motoristas e livre de barreiras.
            </li>
            <li>
              <strong>Precisão Técnica:</strong> Atualizações baseadas nas últimas resoluções e diretrizes logísticas brasileiras.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Independência e Isenção</h2>
          <p className="text-slate-600 leading-relaxed">
            Não sou uma empresa de agenciamento de cargas nem vendo seguros. O FreteLab é um projeto independente, mantido por mim, Alexandre Franco, entusiasta em Logística, e as simulações buscam ser imparciais, focando na sustentabilidade financeira do transportador.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Fale comigo</h2>
          <p className="text-slate-600 leading-relaxed">
            Dúvidas, sugestões de melhoria ou parcerias? Entre em contato diretamente comigo pelo e-mail:{" "}
            <a href="mailto:contatofretelab@gmail.com" className="text-primary hover:underline font-semibold">
              contatofretelab@gmail.com
            </a>.
          </p>
        </div>
      </article>
    </>
  );
}
