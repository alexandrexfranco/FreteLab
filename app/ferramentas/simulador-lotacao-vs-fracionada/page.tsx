import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import LotacaoVsFracionadaCalculator from "@/components/calculators/LotacaoVsFracionadaCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Simulador Carga Lotação (FTL) vs Carga Fracionada (LTL)",
  description:
    "Descubra se compensa contratar um caminhão dedicado (lotação fechada) ou despachar por frete fracionado. Calcule o ponto de equilíbrio, prazos e custos por quilo.",
  alternates: {
    canonical: "/ferramentas/simulador-lotacao-vs-fracionada",
  },
  keywords: [
    "carga lotacao vs fracionada",
    "simulador ftl ltl",
    "frete dedicado ou fracionado",
    "quando compensa carga fechada",
    "ponto de equilibrio fracionado",
    "tabela frete fracionado por kg",
  ],
};

export default function Page() {
  const faqItems = [
    {
      question: "Qual é a diferença entre Carga Lotação (FTL) e Carga Fracionada (LTL)?",
      answer:
        "Carga Lotação (FTL - Full Truckload) é quando o embarcador contrata a capacidade total e exclusiva de um veículo para transportar sua mercadoria direto do ponto A ao ponto B. Carga Fracionada (LTL - Less Than Truckload) é o modelo em que várias empresas compartilham o mesmo caminhão, pagando proporcionalmente ao peso e espaço (m³) que suas caixas ocupam.",
    },
    {
      question: "A partir de quantos quilos compensa fechar um caminhão dedicado?",
      answer:
        "Geralmente, quando a carga atinge entre 60% e 70% da capacidade do veículo (ex: a partir de 2.000 kg para um VUC ou 6 a 8 paletes para um caminhão toco), o valor acumulado das taxas fracionadas (frete peso + ad-valorem + GRIS + despacho) se iguala ou supera o custo de contratar o veículo exclusivo.",
    },
    {
      question: "Quais as principais vantagens de optar pela Carga Fechada (Lotação)?",
      answer:
        "As principais vantagens são a agilidade (a entrega é direta, reduzindo o tempo de trânsito em até 70%), a segurança (o baú é lacrado na fábrica e aberto no cliente final, eliminando extravios e furtos) e a preservação da integridade da mercadoria (sem múltiplos transbordos em armazéns de cross-docking).",
    },
    {
      question: "Quem paga o pedágio na lotação e na fracionada?",
      answer:
        "Na carga lotação, o pedágio não integra o frete: o contratante antecipa o vale-pedágio até o embarque, separado do frete (Lei nº 10.209/2001). Na carga fracionada, com mercadoria de vários embarcadores no mesmo veículo, não há antecipação obrigatória do vale — o pedágio é rateado e embutido na tarifa que cada embarcador paga. Por isso o simulador mostra, no lado da lotação, o frete e o vale-pedágio em linhas separadas, somados apenas no desembolso total do contratante.",
    },
    {
      question: "Como o frete fracionado calcula a cobrança?",
      answer:
        "As transportadoras fracionadas cobram com base no maior valor entre o peso físico da balança e o peso cubado (Volume m³ × 300). Sobre esse peso aplicam a tarifa por quilo da rota e somam taxas acessórias: Ad-Valorem (seguro proporcional ao valor da NF), GRIS (gerenciamento de risco), pedágio fracionado e taxa de coleta/despacho.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Simulador Lotação vs Fracionada", item: "/ferramentas/simulador-lotacao-vs-fracionada" },
        ]}
      />
      <CalculatorLayout
        title="Simulador: Carga Lotação (FTL) vs. Carga Fracionada (LTL)"
        description="Analise o ponto de inflexão de custo e nível de serviço da sua operação. Compare valores, prazos de entrega e riscos entre o frete compartilhado e o veículo exclusivo."
        faqSection={<FAQAccordion items={faqItems} id="lotacao-fracionada" />}
        seoContent={
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Quando Vale a Pena Migrar do Fracionado para a Carga Lotação?
              </h2>
              <p>
                No gerenciamento de supply chain e transporte rodoviário de cargas no Brasil, o dilema entre
                <strong>Carga Fracionada (LTL - Less Than Truckload)</strong> e <strong>Carga Lotação (FTL - Full Truckload)</strong>
                é uma das decisões de maior impacto nos custos operacionais e na satisfação do cliente final.
              </p>
              <p className="mt-3">
                Muitas empresas continuam despachando grandes volumes no frete fracionado por hábito, sem perceber que
                a soma de taxas acessórias (Ad-Valorem, GRIS, pedágio rateado e despacho) acaba encarecendo a operação
                muito além do valor de fretar um caminhão dedicado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">📦 Carga Fracionada (LTL)</h3>
                <p className="text-xs text-slate-600 mb-2">
                  Ideal para pequenas remessas, caixas avulsas e volumes que não justificam a contratação de um veículo inteiro.
                </p>
                <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                  <li><strong>Vantagem:</strong> Paga-se apenas pelo espaço e quilos efetivamente utilizados.</li>
                  <li><strong>Desvantagem:</strong> Prazos mais longos devido a paradas em centros de distribuição e rotas indiretas.</li>
                  <li><strong>Risco:</strong> Maior índice de avarias e caixas violadas por conta de repetidos transbordos.</li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">🚚 Carga Lotação Dedicada (FTL)</h3>
                <p className="text-xs text-slate-600 mb-2">
                  Ideal para pedidos de grande porte, cargas de alto valor agregado ou entregas com urgência crítica.
                </p>
                <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                  <li><strong>Vantagem:</strong> Rota expressa ponto a ponto com agendamento pontual de entrega.</li>
                  <li><strong>Segurança:</strong> Veículo exclusivo lacrado na origem e aberto apenas no destino.</li>
                  <li><strong>Escala:</strong> Custo unitário por quilo muito menor quando a capacidade do baú é bem aproveitada.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                O Ponto de Inflexão (Break-Even Point)
              </h3>
              <p>
                O ponto de equilíbrio ocorre no momento exato em que o custo acumulado de despachar quilo a quilo no
                modelo fracionado atinge o valor de locação fechada de um veículo dedicado daquela categoria.
              </p>
              <p className="mt-2">
                Use este simulador para testar diferentes categorias de veículos (desde Fiorinos e vans até caminhões
                3/4, Trucks e Carretas) e descobrir a combinação mais rentável para cada rota da sua empresa.
              </p>
            </div>
          </div>
        }
      >
        <LotacaoVsFracionadaCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000022" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
