import type { Metadata } from "next";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import HoraParadaCalculator from "@/components/calculators/HoraParadaCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Calculadora Hora Parada 2026: R$ 2,50/t·h",
  description:
    "Hora parada 2026: após 5h de espera, a Lei 11.442 garante R$ 2,50/t·h. Calcule sua estadia grátis e compartilhe o resultado no WhatsApp.",
  alternates: {
    canonical: "/ferramentas/calculadora-hora-parada",
  },
  openGraph: {
    title: "Calculadora Hora Parada 2026: R$ 2,50/t·h",
    description: "Hora parada 2026: após 5h de espera, a Lei 11.442 garante R$ 2,50/t·h. Calcule sua estadia grátis e compartilhe o resultado no WhatsApp.",
    url: "https://fretelab.com.br/ferramentas/calculadora-hora-parada",
    type: "website",
  },
};

export default function Page() {
  const faqItems = [
    {
      question: "A partir de quantas horas o motorista começa a receber pela hora parada?",
      answer:
        "O transportador começa a receber a partir da 5ª hora de espera. As primeiras 5 horas de permanência no local de carga ou descarga são consideradas franquia legal de tolerância e não geram remuneração.",
    },
    {
      question: "Qual é o valor da hora parada de caminhão por lei?",
      answer:
        "O valor de referência estabelecido na Lei nº 11.442 é reajustado anualmente pelo INPC acumulado. Em 2026, o valor vigente é de R$ 2,50 por tonelada/hora ou fração (Nota Técnica SUROC nº 4102/2026 da ANTT, reajuste de 3,76% pelo INPC), calculado sobre a capacidade total de carga do veículo. O cálculo deve ser feito proporcionalmente sobre a capacidade total do caminhão, mesmo que a carga transportada seja menor.",
    },
    {
      question: "Quanto vale a hora parada do caminhão em 2026?",
      answer:
        "R$ 2,50 por tonelada/hora ou fração (ANTT, Nota Técnica SUROC nº 4102/2026), devido após 5 horas de espera para carga ou descarga (Lei 11.442/2007, art. 11), sobre a capacidade total do veículo. Exemplo: carreta de 32 t com 4 horas excedentes = 32 × 4 × R$ 2,50 = R$ 320. Com 8 horas excedentes, a mesma carreta recebe R$ 640.",
    },
    {
      question: "Fiquei 8 horas esperando para descarregar: quanto recebo de estadia?",
      answer:
        "As 5 primeiras horas são a franquia legal; restam 3 horas excedentes. O valor é 3 × capacidade do veículo (t) × R$ 2,50. Exemplos em 2026: truck de 14 t = R$ 105; carreta de 27 t = R$ 202,50; carreta de 32 t = R$ 240; bitrem de 40 t = R$ 300.",
    },
    {
      question: "Como o transportador deve comprovar o horário de chegada ao destino?",
      answer:
        "A comprovação é feita através de qualquer documento que ateste de forma clara o momento da chegada e apresentação do caminhão na empresa. Podem ser utilizados canhotos das Notas Fiscais com registro manual ou carimbo de data e hora, tickets de pesagem da balança, registros informatizados de controle de portaria ou notificações eletrônicas.",
    },
    {
      question: "O cálculo da estadia baseia-se na carga real ou na capacidade do caminhão?",
      answer:
        "O cálculo é feito obrigatoriamente com base na capacidade máxima de carga útil do veículo (em toneladas), e não sobre o peso líquido da mercadoria que está sendo transportada, conforme determina expressamente o Artigo 11 da Lei nº 11.442.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Calculadora de Hora Parada", item: "/ferramentas/calculadora-hora-parada" },
        ]}
      />
      <CalculatorLayout
        title="Calculadora de Hora Parada 2026: Valor da Estadia"
        quickAnswer={
          <>
            em 2026, a hora parada vale <strong>R$ 2,50 por tonelada/hora</strong> após 5 horas de
            espera para carga ou descarga (Lei 11.442/2007, art. 11; ANTT, Nota Técnica SUROC nº
            4102/2026). Exemplo: carreta de 32 t com 4 horas excedentes = 32 × 4 × R$ 2,50 ={" "}
            <strong>R$ 320</strong>.
          </>
        }
        description="Calcule facilmente o valor da indenização devida por atrasos no carregamento ou descarregamento do caminhão, de acordo com o limite de 5 horas e regras da Lei nº 11.442."
        faqSection={<FAQAccordion items={faqItems} id="hora-parada" />}
        seoContent={
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Como funciona a Lei da Hora Parada (Lei 11.442/2007)</h2>
            <p>
              A lei de hora parada (estadia) protege os caminhoneiros autônomos (TAC) e as empresas de transporte de cargas (ETC) contra a retenção indevida dos veículos nos pátios das empresas contratantes ou destinatárias das mercadorias.
            </p>
            <p>
              Segundo o <strong>Artigo 11, § 5º da Lei nº 11.442/2007</strong>, o prazo máximo para carga e descarga do veículo é de <strong>5 horas</strong>, contadas a partir da chegada do caminhão ao local de destino.
            </p>

            <h3 className="text-xl font-bold text-slate-800">O que acontece após as 5 horas de tolerância?</h3>
            <p>
              Caso a operação de carregamento ou descarregamento ultrapasse o limite de 5 horas, o contratante do frete ou o destinatário da mercadoria fica obrigado a pagar uma indenização por cada hora excedente (ou fração de hora) de permanência do caminhão.
            </p>
            <p>
              Essa indenização é calculada com base na <strong>capacidade total de carga do veículo (em toneladas)</strong> multiplicada pelo valor hora estipulado.
            </p>

            <h3 className="text-xl font-bold text-slate-800">Fórmula de Cálculo da Estadia</h3>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-sm text-slate-700 space-y-2">
              <p>1. Tempo de Espera = (Hora Início Descarga) - (Hora Chegada)</p>
              <p>2. Horas Excedentes = Máximo(0, Tempo de Espera - 5 horas)</p>
              <p>3. Valor Total = Horas Excedentes × Capacidade do Veículo (ton.) × R$ 2,50</p>
            </div>

            <h3 className="text-xl font-bold text-slate-800">Importância de Registrar o Horário de Chegada</h3>
            <p>
              Para assegurar o direito à indenização por hora parada, é fundamental que o motorista faça constar o horário de sua chegada no documento de frete ou portaria.
            </p>
            <p>
              De acordo com a legislação, o embarcador e o destinatário são obrigados a fornecer um documento que comprove o horário de entrada e saída do veículo em suas dependências. Sem essa comprovação, torna-se muito mais difícil cobrar os valores devidos em caso de litígio.
            </p>

            <h3 className="text-xl font-bold text-slate-800">Tabela de estadia: quanto vale cada hora excedente</h3>
            <p>Com o valor vigente de R$ 2,50 por tonelada/hora (ANTT, 2026), a indenização por hora além das 5 de tolerância fica assim:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="px-4 py-2">Capacidade do veículo</th>
                    <th className="px-4 py-2">Por hora excedente</th>
                    <th className="px-4 py-2">4h excedentes</th>
                    <th className="px-4 py-2">8h excedentes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["4 t (3/4)", "R$ 10,00", "R$ 40,00", "R$ 80,00"],
                    ["8 t (toco)", "R$ 20,00", "R$ 80,00", "R$ 160,00"],
                    ["14 t (truck)", "R$ 35,00", "R$ 140,00", "R$ 280,00"],
                    ["27 t (carreta)", "R$ 67,50", "R$ 270,00", "R$ 540,00"],
                    ["32 t (carreta)", "R$ 80,00", "R$ 320,00", "R$ 640,00"],
                    ["40 t (bitrem)", "R$ 100,00", "R$ 400,00", "R$ 800,00"],
                  ].map(([cap, h, h4, h8]) => (
                    <tr key={cap} className="border-t border-slate-100">
                      <td className="px-4 py-2 font-bold">{cap}</td>
                      <td className="px-4 py-2">{h}</td>
                      <td className="px-4 py-2">{h4}</td>
                      <td className="px-4 py-2">{h8}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              E antes de fechar o próximo frete, confira se o valor oferecido respeita o{" "}
              <a href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
                piso mínimo da tabela de frete ANTT 2026
              </a>
              , teste a oferta no{" "}
              <a href="/ferramentas/vale-a-pena-rodar" className="text-primary font-semibold underline">
                simulador Vale a Pena Rodar?
              </a>{" "}
              e estime o combustível na{" "}
              <a href="/ferramentas/calculadora-diesel" className="text-primary font-semibold underline">
                calculadora de diesel da viagem
              </a>
              .
            </p>
          </div>
        }
      >
        <HoraParadaCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000016" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
