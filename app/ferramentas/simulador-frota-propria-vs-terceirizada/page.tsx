import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import FrotaPropriaVsTerceirizadaCalculator from "@/components/calculators/FrotaPropriaVsTerceirizadaCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Simulador de Frota Própria vs Terceirizada (Autônomo / Agregado) | FreteLab",
  description:
    "Descubra se vale a pena comprar veículos ou terceirizar fretes. Compare custos de motoristas CLT, depreciação, combustível, seguro e tarifas de terceiros.",
  alternates: {
    canonical: "/ferramentas/simulador-frota-propria-vs-terceirizada",
  },
  keywords: [
    "frota propria vs terceirizada",
    "simulador frota propria",
    "quando compensa terceirizar frete",
    "custo caminhao proprio vs agregado",
    "ponto de equilibrio frota propria",
    "motorista clt custo total",
  ],
};

export default function Page() {
  const faqItems = [
    {
      question: "Quando compensa mais ter frota própria do que terceirizar?",
      answer:
        "A frota própria costuma compensar quando a empresa possui alta e constante quilometragem mensal (geralmente acima de 5.000 a 7.000 km por veículo), rotas regulares e previsíveis, ou quando a operação exige nível de serviço especializado (como produtos refrigerados ou transporte de valores com motoristas treinados pela marca).",
    },
    {
      question: "Qual o impacto dos encargos trabalhistas de um motorista CLT?",
      answer:
        "No Brasil, o custo real de um motorista contratado em regime CLT (com salário, FGTS, INSS patronal, provisão de férias, 13º salário, diárias de alimentação, exames toxicológicos e benefícios sindicais) gira em torno de 65% a 80% acima do salário nominal da carteira de trabalho.",
    },
    {
      question: "O que é o modelo de frota híbrida?",
      answer:
        "A frota híbrida é a estratégia adotada pelas maiores distribuidoras e transportadoras: a empresa mantém uma frota própria enxuta dimensionada para a sua demanda mínima regular (garantindo que os veículos próprios nunca fiquem ociosos) e contrata agregados ou transportadoras autônomas terceirizadas para atender aos picos sazonais de entrega.",
    },
    {
      question: "Como calcular o ponto de equilíbrio (break-even) da frota própria?",
      answer:
        "O ponto de equilíbrio é a quantidade mínima de quilômetros rodados no mês para que a economia no custo por km cubra o total de despesas fixas (financiamento, salários e seguros). Ele é obtido dividindo os custos fixos mensais pela margem de contribuição (tarifa terceirizada por km menos o custo variável próprio por km).",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Simulador Frota Própria vs Terceirizada", item: "/ferramentas/simulador-frota-propria-vs-terceirizada" },
        ]}
      />
      <CalculatorLayout
        title="Simulador: Frota Própria vs. Frota Terceirizada"
        description="Avalie o investimento e os custos operacionais da sua logística de transporte. Compare a compra de veículos e contratação de motoristas CLT contra a terceirização com autônomos e agregados."
        faqSection={<FAQAccordion items={faqItems} id="frota-propria-terceirizada" />}
        seoContent={
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Decisão Estratégica: Comprar Caminhões ou Terceirizar o Transporte?
              </h2>
              <p>
                A decisão entre manter uma <strong>frota própria de veículos</strong> ou recorrer à <strong>terceirização com transportadoras e agregados</strong>
                é um dos maiores dilemas da gestão logística e financeira de indústrias, comércios atacadistas e operadores do e-commerce.
              </p>
              <p className="mt-3">
                Enquanto a frota própria confere controle total do nível de serviço, pontualidade e padronização visual da marca,
                ela imobiliza grande capital (CAPEX) e impõe altos custos fixos mensais com salários de motoristas CLT, encargos sociais,
                seguros e manutenção periódica que continuam sendo cobrados mesmo se as vendas caírem.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">🚛 Vantagens da Frota Própria</h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li><strong>Controle de Qualidade:</strong> Motoristas dedicados e treinados na cultura da empresa.</li>
                  <li><strong>Marketing Móvel:</strong> Caminhões com baú padronizado divulgando sua marca nas ruas e rodovias.</li>
                  <li><strong>Menor custo por km em alta rodagem:</strong> Para rotas intensivas, o custo unitário é diluído.</li>
                  <li><strong>Disponibilidade Imediata:</strong> Veículos no pátio prontos para viagens sem depender de agenciamento.</li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                <h3 className="font-bold text-slate-900 text-base mb-2">🤝 Vantagens da Frota Terceirizada</h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li><strong>Zero Passivo Trabalhista:</strong> Sem encargos CLT, horas extras, rescisões ou ações trabalhistas.</li>
                  <li><strong>Flexibilidade Total:</strong> Paga-se apenas pelo frete executado (custo 100% variável).</li>
                  <li><strong>Proteção contra Sazonalidade:</strong> Se as vendas caírem 30%, seu custo logístico cai 30%.</li>
                  <li><strong>Preservação de Capital de Giro:</strong> Sem dívidas de financiamento bancário para compra de frotas.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                Como Interpretar o Ponto de Equilíbrio (Break-Even)
              </h3>
              <p>
                O ponto de equilíbrio calculado nesta ferramenta representa a quilometragem mensal que o veículo precisa rodar
                para que a frota própria seja financeiramente mais vantajosa do que a terceirização.
              </p>
              <p className="mt-2">
                Se a sua estimativa de rodagem estiver <strong>abaixo</strong> do ponto de equilíbrio, a terceirização é a escolha mais
                segura e rentável. Se a rodagem estiver <strong>acima</strong>, a compra do veículo próprio trará economias expressivas
                de escala a médio e longo prazo.
              </p>
            </div>
          </div>
        }
      >
        <FrotaPropriaVsTerceirizadaCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000023" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
