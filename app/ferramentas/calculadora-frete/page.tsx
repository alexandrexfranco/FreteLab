import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import FreteCalculator from "@/components/calculators/FreteCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Calculadora de Frete de Caminhão Grátis",
  description:
    "Calcule o preço do frete de caminhão por distância, eixos e custos da viagem. Compare com o piso mínimo da ANTT e não rode no prejuízo.",
  alternates: {
    canonical: "/ferramentas/calculadora-frete",
  },
  openGraph: {
    title: "Calculadora de Frete de Caminhão Grátis",
    description: "Calcule o preço do frete de caminhão por distância, eixos e custos da viagem. Compare com o piso mínimo da ANTT e não rode no prejuízo.",
    url: "https://fretelab.com.br/ferramentas/calculadora-frete",
    type: "website",
  },
};

export default function Page() {
  const faqItems = [
    {
      question: "Como calcular frete rodoviário de cargas?",
      answer:
        "Para calcular o frete rodoviário, multiplique a distância total da rota pelo custo operacional por quilômetro rodado do veículo. Adicione despesas acessórias como ajudantes e impostos e, por fim, a margem de lucro desejada sobre a soma. O pedágio da ida não entra: por lei (Lei nº 10.209/2001), quem contrata antecipa o vale-pedágio até o embarque, separado do frete.",
    },
    {
      question: "Qual o custo médio por quilômetro de um caminhão truck?",
      answer:
        "O custo médio por quilômetro varia entre R$ 2,20 e R$ 3,80 dependendo do tipo do veículo, preço do diesel, desgaste de pneus e custos fixos (IPVA, seguro e rastreamento).",
    },
    {
      question: "Como funciona a calculadora de frete do FreteLab?",
      answer:
        "Nossa calculadora automatiza essa fórmula. Ela soma o custo da distância rodada, aplica a porcentagem de margem de lucro e mostra o vale-pedágio separado — antecipado pelo contratante (Lei nº 10.209/2001), fora do frete e sem margem sobre ele.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Calculadora de Frete", item: "/ferramentas/calculadora-frete" },
        ]}
      />
      <CalculatorLayout
        title="Calculadora de Frete: Calcular Frete de Caminhão"
        description="Calcule o preço de venda de frete sugerido com base nos seus custos reais de combustível, manutenção e margem de lucro desejada — o pedágio da ida é vale-pedágio do contratante, separado do frete."
        faqSection={<FAQAccordion items={faqItems} id="frete" />}
        seoContent={
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Como Calcular Frete de Carga com Precisão</h2>
            <p>
              Saber cobrar o frete correto é o principal fator de sucesso para caminhoneiros autônomos,
              frotistas e empresas de transporte. Uma precificação errada pode gerar prejuízos acumulados ao final do mês.
            </p>
            <h3 className="text-xl font-bold text-slate-800">A Fórmula do Frete</h3>
            <p>A matemática por trás do cálculo de frete é composta por:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Custo de Deslocamento:</strong> Distância da rota (km) multiplicada pelo custo operacional do veículo (R$/km).
              </li>
              <li>
                <strong>Vale-pedágio:</strong> o pedágio da ida é antecipado pelo contratante até o embarque e não integra o frete (Lei nº 10.209/2001) — por isso fica fora da fórmula, exibido à parte.
              </li>
              <li>
                <strong>Margem de Lucro:</strong> Porcentagem adicionada sobre o custo total para gerar o lucro líquido da viagem.
              </li>
            </ul>
            <div className="bg-slate-100 p-4 rounded-xl font-mono text-xs text-slate-800">
              Valor do Frete = (Distância × Custo por KM) ÷ (1 - Margem de Lucro / 100)  ·  vale-pedágio à parte, antecipado pelo contratante
            </div>
            <p>
              Use esta calculadora diariamente para garantir que suas viagens cubram as depreciações do seu caminhão e tragam
              retorno financeiro justo.
            </p>
          </div>
        }
      >
        <FreteCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000001" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}

