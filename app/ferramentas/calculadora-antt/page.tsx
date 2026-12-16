import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import AnttCalculator from "@/components/calculators/AnttCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Tabela de Frete ANTT 2026: Calcule o Piso Mínimo",
  description:
    "Tabela ANTT 2026 atualizada (Portaria SUROC 22/2026): calcule o piso mínimo do frete por eixos, tipo de carga e distância. Grátis e sem cadastro.",
  alternates: {
    canonical: "/ferramentas/calculadora-antt",
  },
  openGraph: {
    title: "Tabela de Frete ANTT 2026: Calcule o Piso Mínimo",
    description: "Tabela ANTT 2026 atualizada (Portaria SUROC 22/2026): calcule o piso mínimo do frete por eixos, tipo de carga e distância. Grátis e sem cadastro.",
    url: "https://fretelab.com.br/ferramentas/calculadora-antt",
    type: "website",
  },
};

export default function Page() {
  const faqItems = [
    {
      question: "O que é a tabela de frete da ANTT?",
      answer:
        "É a tabela oficial que define o piso mínimo de frete obrigatório para o transporte rodoviário de cargas no Brasil, criada pela Política Nacional de Pisos Mínimos do Transporte Rodoviário de Cargas (Lei nº 13.703/2018).",
    },
    {
      question: "Como é calculado o valor do frete ANTT?",
      answer:
        "Piso mínimo = distância (km) × CCD + CC. O CCD é o coeficiente de custo de deslocamento (R$/km) e o CC é o coeficiente de carga e descarga (R$/viagem), definidos pela ANTT para cada tipo de carga e número de eixos carregados.",
    },
    {
      question: "Qual é a tabela de frete ANTT vigente em 2026?",
      answer:
        "Vale o Anexo II da Resolução ANTT nº 5.867/2020, atualizado pela Resolução nº 6.084/2026 e reajustado pela Portaria SUROC nº 22/2026, vigente desde 30 de setembro de 2026. Para carga geral na Tabela A, o CCD vai de R$ 4,0738/km (2 eixos) a R$ 9,4114/km (9 eixos).",
    },
    {
      question: "O pedágio está incluído no piso mínimo da ANTT?",
      answer:
        "Não. O pedágio não integra o piso mínimo e deve ser pago à parte pelo contratante, conforme a Lei nº 10.209/2001. Lucro, tributos e taxas também ficam fora do piso e são negociados no preço final do frete.",
    },
    {
      question: "O que acontece se o frete for contratado abaixo da tabela ANTT?",
      answer:
        "Contratar abaixo do piso mínimo sujeita o contratante a multa e ao pagamento de indenização ao transportador. Desde 2026, também não é possível gerar o CIOT para operação abaixo do piso quando ele é aplicável.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Calculadora ANTT", item: "/ferramentas/calculadora-antt" },
        ]}
      />
      <CalculatorLayout
        title="Tabela de Frete ANTT 2026: Piso Mínimo"
        description="Calcule o piso mínimo do frete pela tabela ANTT vigente (Portaria SUROC 22/2026): informe tipo de carga, eixos e distância e veja o valor de lei."
        faqSection={<FAQAccordion items={faqItems} id="antt" />}
        seoContent={
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Como Funciona a Política de Piso Mínimo da ANTT</h2>
            <p>
              A Tabela de Frete ANTT foi instituída com o objetivo de garantir uma remuneração mínima digna aos caminhoneiros,
              cobrindo os custos essenciais da viagem para evitar que fretes sejam contratados abaixo do custo de subsistência.
            </p>
            <h3 className="text-xl font-bold text-slate-800">Quem deve seguir a tabela ANTT?</h3>
            <p>
              O cumprimento do piso mínimo é obrigatório para todos os embarcadores, transportadores e cooperativas. O não
              pagamento dos valores mínimos sujeita o contratante a multas e obriga ao pagamento de indenização de até duas
              vezes o valor do frete contratado irregularmente.
            </p>
            <h3 className="text-xl font-bold text-slate-800">Tabela ANTT 2026 — Carga Geral (Tabela A)</h3>
            <p>
              Coeficientes vigentes desde 30/09/2026 (Portaria SUROC nº 22/2026). Piso mínimo = distância × CCD + CC,
              sem pedágio e sem retorno vazio:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="px-4 py-2">Eixos</th>
                    <th className="px-4 py-2">CCD (R$/km)</th>
                    <th className="px-4 py-2">CC (R$/viagem)</th>
                    <th className="px-4 py-2">Piso em 500 km</th>
                    <th className="px-4 py-2">Piso em 1.000 km</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [2, "4,0738", "451,84", "2.488,74", "4.525,64"],
                    [3, "5,2177", "541,86", "3.150,71", "5.759,56"],
                    [4, "5,9180", "588,86", "3.547,86", "6.506,86"],
                    [5, "6,8284", "657,56", "4.071,76", "7.485,96"],
                    [6, "7,5347", "671,93", "4.439,28", "8.206,63"],
                    [7, "8,2727", "831,66", "4.968,01", "9.104,36"],
                    [9, "9,4114", "903,32", "5.609,02", "10.314,72"],
                  ].map(([eixos, ccd, cc, p500, p1000]) => (
                    <tr key={eixos} className="border-t border-slate-100">
                      <td className="px-4 py-2 font-bold">{eixos}</td>
                      <td className="px-4 py-2">{ccd}</td>
                      <td className="px-4 py-2">{cc}</td>
                      <td className="px-4 py-2">R$ {p500}</td>
                      <td className="px-4 py-2">R$ {p1000}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              A calculadora acima já usa esses coeficientes oficiais para carga geral, granel sólido, granel líquido,
              frigorificada e perigosa. Ficou esperando na carga ou descarga? Calcule também a{" "}
              <a href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
                hora parada (estadia) que a Lei 11.442 garante
              </a>
              . Recebeu uma oferta e quer saber se ela paga a viagem? Use o{" "}
              <a href="/ferramentas/vale-a-pena-rodar" className="text-primary font-semibold underline">
                simulador Vale a Pena Rodar? (semáforo do frete)
              </a>
              . E para comparar o piso com o preço que o mercado paga, veja os{" "}
              <a href="/valores-de-frete" className="text-primary font-semibold underline">
                valores de frete por rota (CONAB)
              </a>
              .
            </p>
          </div>
        }
      >
        <AnttCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000009" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}

