import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import ValeAPenaRodarCalculator from "@/components/calculators/ValeAPenaRodarCalculator";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";

export const metadata: Metadata = {
  title: "Vale a Pena Rodar? Simulador de Viabilidade e Negociação de Frete",
  description:
    "Recebeu uma oferta de frete? Cruze o valor com o piso mínimo da ANTT 2026, seu custo real e a média CONAB da rota: semáforo do frete e contraproposta pronta para o WhatsApp.",
  alternates: {
    canonical: "/ferramentas/vale-a-pena-rodar",
  },
  openGraph: {
    title: "Vale a Pena Rodar? Simulador de Viabilidade e Negociação de Frete",
    description:
      "Semáforo do frete: a oferta cobre o piso da ANTT e seus custos? Gere a contraproposta técnica pronta para enviar no WhatsApp.",
    url: "https://fretelab.com.br/ferramentas/vale-a-pena-rodar",
    type: "website",
  },
};

export default function Page() {
  const faqItems = [
    {
      question: "Como sei se uma oferta de frete vale a pena?",
      answer:
        "Compare a oferta com três referências: o piso mínimo legal da ANTT para a viagem, o seu custo operacional real (diesel, manutenção, pneus e impostos — o pedágio da ida é vale-pedágio do contratante, fora do frete) e, quando existir, a média praticada na rota. Se a oferta fica abaixo do piso, é ilegal e prejuízo certo; se cobre o piso mas não o custo, você roda sem formar caixa; acima do custo com margem, a operação é saudável.",
    },
    {
      question: "O que significa cada cor do semáforo do frete?",
      answer:
        "Vermelho: oferta abaixo do piso mínimo da ANTT (Portaria SUROC nº 22/2026) — não aceite. Amarelo: cobre o piso, mas fica abaixo do custo referencial estimado ou a menos de 10% acima da maior referência (piso ou custo) — negocie. Verde: supera piso e custo com margem saudável — vale a pena rodar.",
    },
    {
      question: "De onde vêm os dados do simulador?",
      answer:
        "O piso usa os coeficientes oficiais das Tabelas A, B, C e D da ANTT (Anexo II da Resolução nº 5.867/2020, reajustados pela Portaria SUROC nº 22/2026, vigentes desde 30/09/2026) — é o mínimo legal da viagem. A média por rota vem do Boletim Logístico mensal da CONAB (preços de fretes agrícolas praticados, em R$/tonelada) e serve de referência de mercado. O custo referencial é uma estimativa transparente a partir de premissas editáveis — diesel, consumo, manutenção por km e impostos — que você ajusta para a realidade do seu caminhão. A oferta é o valor proposto pelo embarcador, testado contra essas três referências. E o pedágio da ida fica fora da conta: por lei (Lei nº 10.209/2001), é vale-pedágio antecipado pelo contratante, separado do frete.",
    },
    {
      question: "Quem paga o pedágio da ida?",
      answer:
        "Quem contrata. Desde 2001, a Lei nº 10.209/2001 determina que o embarcador/contratante antecipa o vale-pedágio até o embarque, separado do frete — o vale não integra o frete nem o piso da ANTT (regulamentação: Resolução ANTT nº 6.024/2023). Por isso o simulador não soma o pedágio da ida ao seu custo: se a oferta 'inclui pedágio', o frete de verdade é a oferta menos o pedágio. O pedágio que continua sendo custo do transportador é o do retorno vazio, que o vale não cobre — e nele os eixos suspensos são isentos (Lei nº 13.103/2015). Exceção: carga fracionada com vários embarcadores não tem antecipação obrigatória do vale.",
    },
    {
      question: "O custo referencial é uma tabela oficial?",
      answer:
        "Não. É uma estimativa calculada com as premissas declaradas na própria ferramenta (padrões: diesel a R$ 5,89/L, 2,5 km/L, R$ 1,20/km de manutenção/pneus/desgaste e 12% de impostos). Referências de custo como a planilha NTC/Decope existem e são úteis, mas o número que decide é o custo real da sua operação — por isso os parâmetros são ajustáveis.",
    },
    {
      question: "Qual a diferença entre as Tabelas A, B, C e D da ANTT?",
      answer:
        "Todas são de carga lotação. Tabela A: contratação da composição completa (cavalo + carreta) ou caminhão simples — o caso comum. Tabela B: contratação só da unidade de tração (cavalo mecânico), com o implemento do contratante. Tabela C: operação de alto desempenho com composição completa. Tabela D: alto desempenho só com a unidade de tração. Alto desempenho exige frota dedicada ou fidelizada em contrato, 2 ou 3 turnos e carga/descarga em até 3 horas pelo contratante (Resolução nº 5.867/2020, art. 2º, XVI) — não vale para viagem avulsa comum. No simulador, o modo automático escolhe a tabela pela forma de contratação; no manual, você seleciona direto.",
    },
    {
      question: "Como o retorno vazio entra no cálculo?",
      answer:
        "Ative a opção de retorno vazio, informe a distância de retorno (padrão: a mesma da ida) e o trecho rodado vazio. O piso ganha a parcela oficial de 0,92 × CCD × km vazios (Resolução ANTT nº 5.867/2020, art. 5º, §6º) e o custo referencial passa a considerar os km totais (ida + retorno), diluídos no frete de ida. O pagamento do retorno vazio é obrigatório no transporte de contêineres e em frotas específicas/dedicadas (art. 3º, §4º); nos demais casos é custo real do transportador e argumento de negociação. O pedágio do retorno vazio também é custo do transportador (o vale-pedágio cobre o trajeto carregado contratado), com eixos suspensos isentos no retorno vazio (Lei nº 13.103/2015).",
    },
    {
      question: "Carga especial (indivisível/excedente) tem tabela na ANTT?",
      answer:
        "Não. A ANTT trabalha com 12 tipos oficiais de carga e a carga especial/indivisível não é um deles. No simulador, ao selecionar carga especial, a referência é uma estimativa declarada: o piso oficial do tipo base escolhido (carga geral, por padrão) mais um adicional percentual editável — sugestão inicial de 30% — pelos custos de AET/licenças, escolta e restrições de horário e rota. O adicional não é valor oficial; ajuste ao seu caso concreto.",
    },
    {
      question: "Como uso a contraproposta gerada?",
      answer:
        "Depois de simular, copie o texto ou toque em \"Enviar pelo WhatsApp\". A mensagem é curta, educada e técnica: cita a oferta recebida, o piso da ANTT da viagem, seu custo referencial, a média CONAB da rota quando houver, o valor proposto e o vale-pedágio antecipado pelo contratante, separado do frete (Lei nº 10.209/2001). Revise os números antes de enviar — a ferramenta é uma referência de negociação, não uma garantia de lucro.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb
        items={[
          { name: "Ferramentas", item: "/ferramentas" },
          { name: "Vale a Pena Rodar?", item: "/ferramentas/vale-a-pena-rodar" },
        ]}
      />
      <CalculatorLayout
        title="Vale a Pena Rodar? Simulador de Viabilidade e Negociação de Frete"
        quickAnswer={
          <>
            compare a oferta com o piso mínimo da ANTT (Portaria SUROC nº 22/2026), o seu custo de
            referência e a média CONAB da rota. Abaixo do piso, é vermelho e não vale rodar; acima
            do custo com margem, é verde. O pedágio da ida fica fora da conta: é vale-pedágio do
            contratante, separado do frete (Lei 10.209/2001).
          </>
        }
        description="Digite a oferta que você recebeu e veja na hora, no semáforo do frete, se ela cobre o piso mínimo da ANTT, seus custos reais e a média da rota — com contraproposta pronta para o WhatsApp."
        faqSection={<FAQAccordion items={faqItems} id="vale-a-pena-rodar" />}
        seoContent={
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              A maior dor não é a tabela: é saber se o preço da praça paga a viagem
            </h2>
            <p>
              Calcular o piso da ANTT é só o primeiro passo. O que decide se o caminhão volta com
              dinheiro ou com prejuízo é cruzar a oferta do embarcador com o custo real da viagem —
              diesel, manutenção, desgaste e impostos (o pedágio da ida é vale-pedágio do contratante) — e com o que a praça está pagando
              naquela rota. Este simulador faz esse cruzamento e classifica a proposta no{" "}
              <strong>semáforo do frete</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>🔴 Vermelho:</strong> oferta abaixo do piso mínimo legal da ANTT (Tabelas A–D,
                Portaria SUROC nº 22/2026). Alerta de ilegalidade e prejuízo imediato.
              </li>
              <li>
                <strong>🟡 Amarelo:</strong> cobre a lei, mas fica abaixo do custo referencial ou
                com margem apertada. O caminhão roda, mas não forma caixa para manutenção.
              </li>
              <li>
                <strong>🟢 Verde:</strong> supera o custo com margem saudável e, havendo média
                CONAB da rota, está alinhado com o preço praticado.
              </li>
            </ul>
            <h3 className="text-xl font-bold text-slate-800">De onde vêm os números</h3>
            <p>
              O piso mínimo usa os mesmos coeficientes oficiais da nossa{" "}
              <Link href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
                calculadora da tabela ANTT 2026
              </Link>{" "}
              (piso = distância × CCD + CC). A média praticada vem dos{" "}
              <Link href="/valores-de-frete" className="text-primary font-semibold underline">
                valores de frete por rota da CONAB
              </Link>
              , atualizados todo mês. O custo referencial é estimado com premissas declaradas e
              editáveis — ajuste diesel, consumo, manutenção por km e impostos para o seu caminhão,
              ou aprofunde na{" "}
              <Link href="/ferramentas/calculadora-custo-operacional" className="text-primary font-semibold underline">
                calculadora de custo por km
              </Link>
              .
            </p>
            <h3 className="text-xl font-bold text-slate-800">Negocie com argumento, não com achismo</h3>
            <p>
              Quase toda negociação de frete acontece no WhatsApp. Por isso o simulador gera uma{" "}
              <strong>contraproposta pronta para copiar ou enviar</strong>, citando o piso legal, o
              custo da viagem e a média da rota — argumento técnico, tom profissional. E lembre:
              espera além de 5 horas na carga/descarga gera{" "}
              <Link href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
                hora parada
              </Link>{" "}
              paga por lei; e o pedágio da ida é por conta do contratante, antecipado como
              vale-pedágio até o embarque e separado do frete (Lei nº 10.209/2001) — se a oferta
              &quot;inclui pedágio&quot;, desconte: o frete real é menor. Para conferir o
              resultado depois da viagem, use a{" "}
              <Link href="/ferramentas/calculadora-lucro-frete" className="text-primary font-semibold underline">
                calculadora de lucro do frete
              </Link>
              .
            </p>
            <p className="text-sm text-slate-500">
              Aviso: esta ferramenta é uma referência de viabilidade e negociação. Os valores são
              estimativas a partir das premissas informadas e das fontes citadas — não são garantia
              de lucro nem substituem o cálculo do custo real da sua operação.
            </p>
          </div>
        }
      >
        <ValeAPenaRodarCalculator />
      </CalculatorLayout>
      <AdSenseBanner slot="1000000022" minHeight={250} className="max-w-7xl mx-auto px-4" />
    </>
  );
}
