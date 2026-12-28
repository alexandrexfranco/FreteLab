import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import FreteAereoCalculator from "@/components/calculators/FreteAereoCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Calcular Frete Aéreo: Cotação e Peso Cubado",
  description:
    "Calcule o frete aéreo grátis: peso cubado IATA (fator 6.000), cotação estimada e comparação Azul Cargo, LATAM Cargo, SEDEX e Jadlog. Sem cadastro.",
  alternates: {
    canonical: "/ferramentas/calculadora-frete-aereo",
  },
  keywords: [
    "calculadora frete aéreo",
    "calcular frete aéreo",
    "peso cubado aéreo",
    "cubagem iata 6000",
    "azul cargo express amanhã",
    "latam cargo éfacil",
    "frete aereo e-commerce",
    "cotação frete aéreo",
  ],
};

export default function Page() {
  const faqItems = [
    {
      question: "Como é calculado o frete aéreo de encomendas e cargas?",
      answer:
        "O frete aéreo é calculado com base no Peso Faturado (ou tributável), que é o maior valor entre o peso físico real na balança e o peso cubado (volumétrico). Ao frete peso somam-se a taxa de seguro (ad-valorem / GRIS), a taxa de combustível (fuel surcharge) e serviços de coleta ou entrega terminal.",
    },
    {
      question: "Qual é a fórmula da cubagem aérea IATA?",
      answer:
        "A fórmula internacional da IATA adota o fator 6.000: Peso Cubado (kg) = (Comprimento em cm × Largura em cm × Altura em cm) ÷ 6.000. Isso equivale a uma densidade de aproximadamente 167 kg/m³. Por exemplo, uma caixa de 40x30x30 cm equivale a 6,0 kg faturáveis, mesmo que pese fisicamente apenas 2 kg.",
    },
    {
      question: "Qual a diferença entre frete aéreo e rodoviário no e-commerce?",
      answer:
        "A principal diferença está no prazo de entrega e no custo de oportunidade. Enquanto o rodoviário leva de 5 a 15 dias para cruzar o país (como do Sudeste ao Norte ou Nordeste), o aéreo reduz esse prazo para 24h a 72h. O aéreo é vantajoso para produtos de maior valor agregado, remédios, eletrônicos ou para lojas que desejam competir em velocidade e satisfação do cliente.",
    },
    {
      question: "Quais são as principais transportadoras de frete aéreo no Brasil?",
      answer:
        "As principais são a Azul Cargo Express (destaque para a modalidade Amanhã e vasta malha de cidades no interior), LATAM Cargo (modalidade éFácil, excelente para capitais e hubs de e-commerce), Correios (via SEDEX utilizando a RPN - Rede Postal Noturna aérea) e Jadlog (oferecendo integração multimodal com expressos).",
    },
    {
      question: "Existem mercadorias proibidas ou restritas no avião?",
      answer:
        "Sim. A ANAC e a IATA impõem normas rigorosas de Cargas Perigosas (DGR - Dangerous Goods). Baterias de íons de lítio (UN 3480 e UN 3481) exigem rotulagem especial e limites de carga. Materiais inflamáveis (perfumes, aerossóis, tintas) requerem embalagens homologadas e podem não ser aceitos em voos comerciais de passageiros.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Calculadora de Frete Aéreo", item: "/ferramentas/calculadora-frete-aereo" },
        ]}
      />
      <CalculatorLayout
        title="Calcular Frete Aéreo: Cotação e Peso Cubado"
        description="Informe medidas e peso para calcular o frete aéreo: peso cubado IATA (fator 6.000), cotação estimada e comparação com Azul Cargo, LATAM Cargo, SEDEX e Jadlog."
        quickAnswer={
          <>
            para calcular o frete aéreo, a transportadora cobra pelo <strong>maior peso</strong>{" "}
            entre o peso real da balança e o peso cubado IATA:{" "}
            <strong>(comprimento × largura × altura em cm) ÷ 6.000</strong>. Exemplo: caixa de
            40 × 30 × 30 cm = <strong>6 kg faturáveis</strong>, mesmo pesando 4 kg na balança. Use
            a calculadora abaixo para estimar a cotação da sua rota.
          </>
        }
        faqSection={<FAQAccordion items={faqItems} id="frete-aereo" />}
        seoContent={
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Como Funciona o Cálculo de Frete Aéreo no Brasil
              </h2>
              <p>
                O frete aéreo comercial no Brasil é o modal mais estratégico para vencer as barreiras geográficas
                continentais do país. Enquanto uma viagem rodoviária entre São Paulo e Manaus ou Fortaleza pode levar
                mais de duas semanas devido às condições de estradas e travessias fluviais, um voo de carga ou no
                porão de aeronaves comerciais de passageiros conclui a transferência em menos de quatro horas.
              </p>
              <p className="mt-3">
                Para quem vende pela internet ou precisa enviar peças de reposição urgentes, o modal aéreo deixou de ser
                um luxo corporativo e se tornou uma ferramenta vital de fidelização e diminuição de carrinhos abandonados.
              </p>
              <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">
                Como calcular a cotação de frete aéreo em 3 passos
              </h3>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Meça e pese a caixa:</strong> comprimento, largura e altura em centímetros e o peso real na
                  balança. Se forem vários volumes iguais, multiplique pela quantidade.
                </li>
                <li>
                  <strong>Ache o peso faturável:</strong> peso cubado = (C × L × A) ÷ 6.000. Vale o maior entre ele e
                  o peso real. Exemplo: 40 × 30 × 30 cm ÷ 6.000 = 6 kg faturáveis para uma caixa de 4 kg.
                </li>
                <li>
                  <strong>Compare a cotação estimada:</strong> some frete peso, seguro ad-valorem sobre o valor da nota
                  e taxas. A calculadora acima estima esse total por rota e compara com o expresso rodoviário.
                </li>
              </ol>
              <p className="mt-3">
                Os valores são estimativas de planejamento, não tarifa fechada: a cotação final depende da companhia,
                da rota aeroportuária e das taxas do dia. Para aprofundar, veja a{" "}
                <a href="/ferramentas/calculadora-peso-cubado" className="text-primary font-semibold underline">
                  calculadora de peso cubado
                </a>
                , a{" "}
                <a href="/ferramentas/calculadora-cubagem" className="text-primary font-semibold underline">
                  calculadora de cubagem rodoviária
                </a>{" "}
                e o{" "}
                <a href="/ferramentas/simulador-lotacao-vs-fracionada" className="text-primary font-semibold underline">
                  simulador lotação vs fracionada
                </a>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">A Regra de Ouro: Fator de Cubagem IATA (6.000)</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Nos aviões, o espaço físico é tão escasso quanto o peso. Por isso, a IATA (International Air Transport Association)
                  adota a relação volumétrica universal de <strong>6.000 cm³/kg</strong> (ou 167 kg por m³).
                </p>
                <div className="mt-3 p-3 bg-white border border-slate-200 rounded-lg font-mono text-xs text-blue-900 font-bold">
                  Peso Cubado (kg) = (C × L × A em cm) ÷ 6.000
                </div>
                <p className="text-[11px] text-slate-500 mt-2">
                  A transportadora cobrará sempre pelo maior valor entre o peso físico da balança e o peso cubado calculado.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">Composição dos Custos de Envio Aéreo</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  O valor final do Conhecimento de Transporte Aéreo (CTe / AWB - Air Waybill) é composto por:
                </p>
                <ul className="text-xs text-slate-600 space-y-1 mt-2 list-disc pl-4">
                  <li><strong>Frete Peso:</strong> Tarifa por quilograma faturado de acordo com a rota aeroportuária.</li>
                  <li><strong>Ad-Valorem / GRIS:</strong> Taxa de seguro de responsabilidade civil proporcional ao valor da NF.</li>
                  <li><strong>Taxa de Combustível (Fuel):</strong> Ajuste tarifário flutuante atrelado ao QAV (querosene de aviação).</li>
                  <li><strong>Terminal / TECA:</strong> Custos de movimentação aeroportuária e triagem nos hubs.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                Quando Vale a Pena Enviar por Frete Aéreo?
              </h3>
              <p>
                A decisão entre o frete aéreo e o rodoviário expresso deve considerar a relação entre o custo extra do frete
                e o valor da urgência da entrega:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>
                  <strong>Produtos de Alto Ticket Médio:</strong> Em smartphones, notebooks, joias e vestuário de luxo,
                  a diferença de R$ 20 ou R$ 30 no frete representa menos de 3% do valor do produto, enquanto a redução
                  do prazo de 10 dias para 24 horas garante a conversão e protege contra sinistros de roubo em estradas.
                </li>
                <li>
                  <strong>Manutenção e Quebra de Linha (AOG / Industrial):</strong> Peças de máquinas ou veículos parados
                  custam milhares de reais por dia de inatividade. O frete aéreo na modalidade imediata/amanhã é o único
                  capaz de sanar a emergência.
                </li>
                <li>
                  <strong>Mercadorias Perecíveis e Saúde:</strong> Vacinas, amostras biológicas e cosméticos que exigem
                  estabilidade de temperatura não sobrevivem aos longos dias de calor nas carretas rodoviárias.
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-xl">
              <strong className="text-blue-900 font-bold block mb-1">Minha dica:</strong>
              <p className="text-xs text-blue-800 leading-relaxed">
                Utilize a calculadora acima para simular o índice de ROI da Urgência antes de fechar orçamentos com
                seus clientes. Ao demonstrar de forma transparente o tempo economizado e o custo por dia adiantado, você agrega
                valor profissional e fecha propostas comerciais mais rentáveis.
              </p>
            </div>
          </div>
        }
      >
        <FreteAereoCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000020" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
