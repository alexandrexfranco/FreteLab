import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import FreteRetornoCalculator from "@/components/calculators/FreteRetornoCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Calculadora de Frete de Retorno: Volta Vazia ou Frete Barato?",
  description:
    "Descubra se vale a pena aceitar um frete de retorno ou voltar vazio. Calcule o ponto de equilíbrio, consumo extra de diesel, pedágio de eixos suspensos e horas paradas.",
  alternates: {
    canonical: "/ferramentas/calculadora-frete-retorno",
  },
  keywords: [
    "calculadora frete de retorno",
    "calcular frete de volta",
    "voltar vazio ou carregar",
    "frete retorno compensa",
    "ponto de equilibrio frete",
    "eixo suspenso pedagio lei 13103",
    "custo hora parada caminhao",
  ],
};

export default function Page() {
  const faqItems = [
    {
      question: "Quando vale a pena aceitar um frete de retorno mais barato?",
      answer:
        "Vale a pena quando o valor oferecido cobre com folga os custos marginais adicionais (a diferença do diesel rodando pesado versus vazio, chapas e agenciamento) — lembrando que o pedágio da volta carregada é vale-pedágio do contratante desse frete (Lei nº 10.209/2001), fora do seu custo, e aceitar a carga ainda economiza o pedágio que você pagaria voltando vazio e o tempo de carregamento e descarga for rápido. Se a carga pagar menos do que o custo marginal ou exigir muitos dias de espera no pátio, voltar vazio costuma ser financeiramente mais vantajoso.",
    },
    {
      question: "Caminhão vazio tem isenção de pedágio no eixo suspenso?",
      answer:
        "Sim. Conforme o Art. 17 da Lei nº 13.103/2015 (Lei do Caminhoneiro) e a Lei nº 14.229/2021, veículos de transporte de cargas que circulam vazios não pagam pedágio sobre os eixos que mantiverem suspensos, tanto em rodovias federais quanto em diversas concessões estaduais integradas.",
    },
    {
      question: "Quem paga o pedágio do frete de retorno carregado?",
      answer:
        "O contratante desse frete. Pela Lei nº 10.209/2001, o vale-pedágio do trajeto carregado é antecipado por quem contrata, separado do frete — vale também para a carga de retorno. Por isso o simulador não soma esse pedágio ao seu custo: ele aparece só como referência do valor a cobrar. O pedágio que continua sendo seu é o do retorno vazio, com eixos suspensos isentos (Lei nº 13.103/2015).",
    },
    {
      question: "O que é o 'custo marginal' no frete de volta?",
      answer:
        "O custo marginal é o gasto que você só terá se aceitar a carga. Por exemplo: se você gastaria R$ 2.000 de diesel voltando vazio e R$ 2.700 voltando pesado, o custo marginal do diesel é de R$ 700. A proposta de frete de retorno deve cobrir esse valor somado às horas paradas e ao desgaste extra do veículo. Pedágio não entra: o da volta carregada é vale-pedágio antecipado pelo contratante, separado do frete (Lei nº 10.209/2001).",
    },
    {
      question: "Como calcular o ponto de equilíbrio (break-even) da viagem de retorno?",
      answer:
        "O ponto de equilíbrio é o valor mínimo exato de frete que iguala a receita aos custos totais da viagem carregada (diesel carregado + chapa + desgaste + espera). O pedágio da volta carregada fica fora, pois é vale-pedágio do contratante (Lei nº 10.209/2001). Qualquer valor abaixo do ponto de equilíbrio representa prejuízo operacional e transferência de renda para o contratante.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Calculadora de Frete de Retorno", item: "/ferramentas/calculadora-frete-retorno" },
        ]}
      />
      <CalculatorLayout
        title="Calculadora de Frete de Retorno: Volta Vazia vs. Frete Barato"
        description="Analise a viabilidade real da proposta de retorno no pátio. Calcule o custo marginal de rodar pesado, a economia com eixos suspensos e o ponto de equilíbrio para não pagar para trabalhar."
        faqSection={<FAQAccordion items={faqItems} id="frete-retorno" />}
        seoContent={
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                O Dilema do Pátio: Voltar Vazio ou Aceitar Frete com Desconto?
              </h2>
              <p>
                O frete de retorno é uma das decisões mais desafiadoras na rotina de caminhoneiros autônomos e frotistas.
                Após descarregar no destino, a tentação de pegar qualquer carga disponível para &quot;não voltar de tanque seco&quot;
                frequentemente leva transportadores a aceitarem propostas que não pagam sequer o óleo diesel adicional e o desgaste dos pneus.
              </p>
              <p className="mt-3">
                Para não cair em ciladas financeiras, a regra de ouro da logística é analisar o <strong>Custo Marginal</strong>:
                você já tem a despesa certa de voltar para casa; portanto, a carga de retorno só se justifica se pagar o custo
                adicional de rodar pesado e ainda remunerar as horas que você ficará preso na fila da fábrica.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">🚚 O que você gasta voltando VAZIO:</h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li><strong>Consumo de diesel reduzido:</strong> O caminhão vazio roda mais leve (média 15% a 30% mais econômica).</li>
                  <li><strong>Isenção em eixos suspensos:</strong> Pela Lei 13.103/15, pedágios não cobram eixos erguidos.</li>
                  <li><strong>Zero tempo perdido em filas:</strong> Saída imediata sem espera por agendamento ou descarga.</li>
                  <li><strong>Menor desgaste mecânico:</strong> Pneus, freios e suspensão sofrem desgaste substancialmente menor.</li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">📦 O que você gasta aceitando a CARGA:</h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li><strong>Diesel pesado:</strong> Queda acentuada na média de km/l ao puxar 25 a 35 toneladas.</li>
                  <li><strong>Pedágio fora do seu custo:</strong> o da volta carregada é vale-pedágio antecipado pelo contratante desse frete, separado do frete (Lei nº 10.209/2001) — cobre dele, não desconte da oferta.</li>
                  <li><strong>Horas paradas de pátio:</strong> Tempo aguardando notas fiscais, carregamento e amarração.</li>
                  <li><strong>Despesas de terceiros:</strong> Pagamento de chapas para lona/carga, agenciador e taxas de emissão.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                Como Usar o Semáforo do FreteLab para Negociar
              </h3>
              <p>
                Nossa ferramenta avalia os dados da rota em tempo real e entrega três pareceres objetivos:
              </p>
              <div className="space-y-3 mt-3">
                <div className="p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg text-xs text-emerald-950">
                  <strong>🟢 Sinal Verde (Negócio Vantajoso):</strong> O valor cobre todos os custos da volta,
                  paga o desgaste dos pneus e gera lucro líquido com margem real. Feche a viagem com tranquilidade.
                </div>
                <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg text-xs text-amber-950">
                  <strong>🟡 Sinal Amarelo (Compensação Parcial):</strong> A proposta cobre os gastos adicionais e sobra
                  um pequeno valor para amortizar o diesel da volta, mas a margem é mínima. Só vale a pena se você não tiver
                  tempo de espera para carregar e descarregar.
                </div>
                <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r-lg text-xs text-red-950">
                  <strong>🔴 Sinal Vermelho (Cilada Financeira):</strong> O frete não paga nem o custo adicional de rodar
                  carregado. Ao aceitar essa proposta, você estará financiando o embarcador com o dinheiro do seu bolso.
                  Recuse ou exija a contraproposta com base no nosso valor sugerido!
                </div>
              </div>
            </div>
          </div>
        }
      >
        <FreteRetornoCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000021" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
