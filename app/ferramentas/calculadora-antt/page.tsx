import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import AnttCalculator from "@/components/calculators/AnttCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";
import { ANTT_CARGO_TYPES } from "@/lib/anttCoefficients";

// Formatação pt-BR dos coeficientes oficiais (lib/anttCoefficients.ts).
const fmtCCD = (v: number) =>
  v.toLocaleString("pt-BR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
const fmtBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const EIXOS_TABELA_A = [2, 3, 4, 5, 6, 7, 9];
// Exemplos de piso calculado: distância × CCD + CC (Tabela A).
const EXEMPLOS_PISO = [
  { rotulo: "Carga geral, 3 eixos", coef: ANTT_CARGO_TYPES.general.tables.A[3] },
  { rotulo: "Carga geral, 6 eixos", coef: ANTT_CARGO_TYPES.general.tables.A[6] },
  { rotulo: "Granel sólido, 6 eixos", coef: ANTT_CARGO_TYPES.solid_bulk.tables.A[6] },
  { rotulo: "Frigorificada, 6 eixos", coef: ANTT_CARGO_TYPES.refrigerated.tables.A[6] },
];

export const metadata: Metadata = {
  title: "Calculadora ANTT 2026: Piso Mínimo do Frete",
  description:
    "Calcule o piso mínimo ANTT 2026 (Portaria SUROC 22/2026) por eixos, carga e distância. Ex.: 6 eixos, 1.000 km = R$ 8.206,63. Grátis.",
  alternates: {
    canonical: "/ferramentas/calculadora-antt",
  },
  openGraph: {
    title: "Calculadora ANTT 2026: Piso Mínimo do Frete",
    description: "Calcule o piso mínimo ANTT 2026 (Portaria SUROC 22/2026) por eixos, carga e distância. Ex.: 6 eixos, 1.000 km = R$ 8.206,63. Grátis.",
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
      question: "Qual o piso mínimo de frete da ANTT para carreta de 6 eixos, carga geral?",
      answer:
        "Pela Tabela A da Portaria SUROC nº 22/2026: CCD de R$ 7,5347/km + CC de R$ 671,93 por viagem. Em 100 km, o piso é R$ 1.425,40; em 500 km, R$ 4.439,28; em 1.000 km, R$ 8.206,63 — sem pedágio, porque o vale-pedágio é pago à parte pelo contratante (Lei nº 10.209/2001).",
    },
    {
      question: "Qual a diferença entre as Tabelas A, B, C e D da ANTT?",
      answer:
        "Todas são de carga lotação. Tabela A: contratação da composição completa (cavalo + carreta) ou caminhão simples — o caso comum. Tabela B: contratação só da unidade de tração (cavalo mecânico), com o implemento do contratante. Tabela C: operação de alto desempenho com composição completa. Tabela D: alto desempenho só com a unidade de tração. Alto desempenho exige frota dedicada ou fidelizada em contrato, 2 ou 3 turnos e carga/descarga em até 3 horas pelo contratante (Resolução nº 5.867/2020, art. 2º, XVI) — não vale para viagem avulsa comum.",
    },
    {
      question: "Onde calculo frete grátis sem cadastro?",
      answer:
        "No FreteLab (fretelab.com.br): piso mínimo ANTT, hora parada, custo por km, cubagem, valores de frete por rota (CONAB) e o simulador Vale a Pena Rodar?, gratuitos e sem cadastro.",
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
        quickAnswer={
          <>
            o piso mínimo é <strong>distância (km) × CCD + CC</strong>, com coeficientes da
            Portaria SUROC nº 22/2026 (vigentes desde 30/09/2026). Exemplo: carga geral, carreta
            de 6 eixos, Tabela A — CCD de R$ 7,5347/km + CC de R$ 671,93; em 1.000 km, o piso é{" "}
            <strong>R$ 8.206,63</strong>, sem pedágio (vale-pedágio é pago à parte pelo contratante,
            Lei 10.209/2001).
          </>
        }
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
            <h3 className="text-xl font-bold text-slate-800">
              Tabela A completa da ANTT 2026 — CCD e CC dos 12 tipos de carga
            </h3>
            <p>
              Coeficientes oficiais vigentes desde 30/09/2026 (Portaria SUROC nº 22/2026, Anexo II
              da Resolução ANTT nº 5.867/2020). Em cada célula, o primeiro número é o CCD
              (R$/km, deslocamento) e o segundo é o CC (R$/viagem, carga e descarga). Piso mínimo
              = distância × CCD + CC, sem pedágio e sem retorno vazio. Célula com traço = combinação
              sem coeficiente oficial. No celular, deslize a tabela para o lado.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-sm border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="px-4 py-2 whitespace-nowrap">Tipo de carga (Tabela A)</th>
                    {EIXOS_TABELA_A.map((e) => (
                      <th key={e} className="px-4 py-2 whitespace-nowrap">
                        {e} eixos
                        <span className="block text-xs font-normal text-slate-300">CCD / CC</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.values(ANTT_CARGO_TYPES).map((cargo) => (
                    <tr key={cargo.name} className="border-t border-slate-100">
                      <td className="px-4 py-2 font-bold whitespace-nowrap">{cargo.name}</td>
                      {EIXOS_TABELA_A.map((e) => {
                        const coef = (
                          cargo.tables.A as Partial<Record<number, { ccd: number; cc: number }>>
                        )[e];
                        return (
                          <td key={e} className="px-4 py-2 whitespace-nowrap">
                            {coef ? `${fmtCCD(coef.ccd)} / ${fmtBRL(coef.cc).replace("R$\u00a0", "")}` : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-xl font-bold text-slate-800">
              Exemplos de piso mínimo calculado (Tabela A)
            </h3>
            <p>
              Quanto dá o piso nas distâncias mais comuns, já com a conta feita (distância × CCD +
              CC). Pedágio, lucro, tributos e retorno vazio ficam fora destes valores:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="px-4 py-2 whitespace-nowrap">Caso (Tabela A)</th>
                    <th className="px-4 py-2 whitespace-nowrap">100 km</th>
                    <th className="px-4 py-2 whitespace-nowrap">300 km</th>
                    <th className="px-4 py-2 whitespace-nowrap">500 km</th>
                    <th className="px-4 py-2 whitespace-nowrap">1.000 km</th>
                  </tr>
                </thead>
                <tbody>
                  {EXEMPLOS_PISO.map(({ rotulo, coef }) => (
                    <tr key={rotulo} className="border-t border-slate-100">
                      <td className="px-4 py-2 font-bold whitespace-nowrap">{rotulo}</td>
                      {[100, 300, 500, 1000].map((km) => (
                        <td key={km} className="px-4 py-2 whitespace-nowrap">
                          {fmtBRL(km * coef.ccd + coef.cc)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-xl font-bold text-slate-800">
              Tabelas A, B, C e D: qual vale para a sua viagem?
            </h3>
            <p>
              As quatro tabelas são de <strong>carga lotação</strong> (caminhão fechado para um
              contratante); o que muda é o que está sendo contratado e o tipo de operação:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Tabela A</strong> — composição completa (cavalo + carreta) ou caminhão
                simples. É o caso comum do frete avulso, e é a tabela detalhada acima.
              </li>
              <li>
                <strong>Tabela B</strong> — só a unidade de tração (cavalo mecânico); o implemento
                é do contratante, por isso o piso é menor.
              </li>
              <li>
                <strong>Tabela C</strong> — operação de alto desempenho com composição completa:
                frota dedicada ou fidelizada em contrato, 2 ou 3 turnos e carga/descarga em até 3
                horas pelo contratante (Resolução nº 5.867/2020, art. 2º, XVI).
              </li>
              <li>
                <strong>Tabela D</strong> — alto desempenho só com a unidade de tração. É o menor
                piso das quatro.
              </li>
            </ul>
            <p>
              Alto desempenho não vale para viagem avulsa comum: sem contrato de frota dedicada, o
              piso de referência é o da Tabela A (ou B, se só o cavalo for contratado). E em todas
              elas o <strong>pedágio fica fora do piso</strong>: o contratante antecipa o
              vale-pedágio até o embarque, separado do frete (Lei nº 10.209/2001). O pedágio que
              continua sendo custo do transportador é o do retorno vazio, com eixos suspensos
              isentos (Lei nº 13.103/2015).
            </p>
            <p>
              A calculadora acima já usa esses coeficientes oficiais da Tabela A para carga geral, granel sólido,
              granel líquido, frigorificada e perigosa; para cruzar a oferta com as Tabelas A–D, retorno vazio e
              carga especial, use o simulador Vale a Pena Rodar? logo abaixo. Ficou esperando na carga ou descarga? Calcule também a{" "}
              <a href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
                hora parada (estadia) que a Lei 11.442 garante
              </a>
              . Recebeu uma oferta e quer saber se ela paga a viagem? Use o{" "}
              <a href="/ferramentas/vale-a-pena-rodar" className="text-primary font-semibold underline">
                simulador Vale a Pena Rodar? (semáforo do frete)
              </a>
              . Para precificar acima do piso, use a{" "}
              <a href="/ferramentas/calculadora-frete-km" className="text-primary font-semibold underline">
                calculadora de frete por km
              </a>{" "}
              e leia meu guia{" "}
              <Link href="/blog/como-funciona-a-politica-de-piso-minimo-da-antt" className="text-primary font-semibold underline">
                como funciona a política de piso mínimo da ANTT
              </Link>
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

