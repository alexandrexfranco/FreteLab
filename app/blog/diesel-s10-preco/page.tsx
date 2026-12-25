import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import { splitTextParagraphs } from "@/lib/splitLongParagraphs";

export const metadata: Metadata = {
  title: "Preço do Diesel S10 em 2026 e o Impacto no Frete",
  description:
    "Diesel S10 a R$ 7,05/L na média ANP de 13 a 19/12/2026: como o preço mexe no custo por km, no gatilho de 5% da tabela ANTT e na sua margem.",
  alternates: { canonical: "/blog/diesel-s10-preco" },
  openGraph: {
    title: "Preço do Diesel S10 em 2026 e o Impacto no Frete",
    description:
      "Média ANP de R$ 7,05/L em dezembro de 2026, referência de R$ 7,33/L na tabela ANTT e o que recalcular para proteger a margem.",
    url: "https://fretelab.com.br/blog/diesel-s10-preco",
    type: "article",
  },
};

const faq = [
  {
    question: "Qual é o preço médio do diesel S10 hoje?",
    answer:
      "No levantamento semanal mais recente da ANP, da semana de 13 a 19 de dezembro de 2026, o diesel S10 custou em média R$ 7,05 por litro nos postos brasileiros, queda de 0,84% sobre a semana anterior. É uma média nacional: no Acre a média foi de R$ 8,00 e em Goiás, de R$ 6,71, então o preço que vale para a sua conta é o do posto onde você abastece.",
  },
  {
    question: "Quando a tabela de piso mínimo da ANTT muda por causa do diesel?",
    answer:
      "Pela Lei nº 13.703/2018, sempre que o preço médio do diesel S10 apurado pela ANP oscila mais de 5%, para cima ou para baixo, em relação ao diesel de referência da tabela vigente, a ANTT publica coeficientes reajustados. Além disso, há revisão semestral, com publicação até 20 de janeiro e 20 de julho de cada ano.",
  },
  {
    question: "O diesel caiu: o piso mínimo vai cair junto?",
    answer:
      "Só se a queda passar de 5% em relação à referência atual de R$ 7,33 por litro, ou seja, se a média da ANP ficar abaixo de cerca de R$ 6,96 por litro, ou na revisão semestral de janeiro de 2027. Com a média em R$ 7,05, a diferença é de aproximadamente 3,8% abaixo da referência, ainda sem disparar o gatilho.",
  },
  {
    question: "Qual diesel devo usar na minha conta de custo: a média da ANP ou o preço do posto?",
    answer:
      "O preço que você realmente paga, ponderado pelos postos da sua rota. A média da ANP serve como termômetro do mercado e é a base do gatilho da tabela ANTT, mas quem decide se o frete dá lucro é o seu custo por km real, com o seu consumo e o seu preço de abastecimento.",
  },
  {
    question: "Diesel S10 e diesel comum são a mesma coisa?",
    answer:
      "Não. O S10 tem no máximo 10 partes por milhão de enxofre e é o combustível exigido pelos motores mais novos, com sistema de pós-tratamento de emissões. O diesel comum, chamado de S500, tem até 500 partes por milhão. Usar S500 num caminhão feito para S10 pode danificar o sistema de emissões e gerar custo de manutenção muito maior que a economia no litro.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Preço do diesel S10 em 2026 e o impacto no frete",
      description:
        "Como a variação do diesel S10 reajusta a tabela de piso mínimo da ANTT e o que o caminhoneiro deve recalcular no custo por km.",
      datePublished: "2026-12-15",
      dateModified: "2026-12-19",
      inLanguage: "pt-BR",
      author: {
        "@type": "Person",
        name: "Alexandre Franco",
        jobTitle: "Entusiasta em Logística",
        image: "https://fretelab.com.br/alexandre-franco.svg",
        url: "https://fretelab.com.br/autor",
        sameAs: ["https://www.linkedin.com/in/alexandrexfranco/"],
      },
      publisher: { "@type": "Organization", name: "FreteLab", url: "https://fretelab.com.br" },
      mainEntityOfPage: "https://fretelab.com.br/blog/diesel-s10-preco",
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

const linkClass = "text-primary font-semibold underline";
const h2Class = "text-2xl font-bold text-slate-900 pt-4";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SEOBreadcrumb
        items={[
          { name: "Blog", item: "/blog" },
          { name: "Preço do diesel S10", item: "/blog/diesel-s10-preco" },
        ]}
      />
      <main className="min-h-screen bg-slate-50/50 py-12 px-4">
        <article className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200/80 shadow-sm space-y-6 text-slate-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Preço do diesel S10 em 2026: o que muda no seu frete
          </h1>
          <p className="text-sm text-slate-500">
            Por <strong>Alexandre Franco</strong>, entusiasta em logística · Atualizado em 19 de dezembro de 2026
          </p>
          <p>
            Eu acompanho o preço do diesel toda semana porque ele é, disparado, o maior custo de uma viagem — e é ele que move a tabela de piso mínimo da ANTT.
          </p>
<p>
            Na semana de 13 a 19 de dezembro de 2026, a ANP fez novo levantamento semanal.
          </p>
          <p>
            A Agência Nacional do Petróleo, Gás Natural e Biocombustíveis apurou o diesel S10 a{" "} <strong>R$ 7,05 por litro</strong>. É a média dos postos brasileiros.
          </p>
          <p>
            A queda foi de 0,84% sobre a semana anterior.
          </p>
          <p>
            É a quarta semana seguida de recuo, depois de um ano em que o litro chegou a pesar bem mais no bolso de quem roda.
          </p>
<p>
            Neste artigo eu junto o que realmente importa para a sua conta. Você vai ver quanto o diesel está custando.
          </p>
          <p>
            Também vai entender como esse preço entra na tabela da ANTT. E qual é o gatilho que reajusta o piso mínimo.
          </p>
          <p>
            No fim, mostro o que recalcular, na alta e na baixa. Assim você não roda no prejuízo sem perceber.
          </p>

          <h2 className={h2Class}>Quanto está o diesel S10: os números da ANP</h2>
          <p>
            A ANP pesquisa semanalmente os preços de revenda em postos de todo o país e publica a média nacional na Síntese Semanal de Preços dos Combustíveis.
          </p>
          <p>
            A edição nº 50/2026, da semana de 6 a 12 de dezembro, trouxe o diesel B S10 a R$ 7,11 por litro, com queda de 1,11% na semana e alta de 17,13% em 12 meses.
          </p>
          <p>
            Na semana seguinte, de 13 a 19 de dezembro, a média caiu de novo, para R$ 7,05.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-left">
                  <th className="p-3 border-b border-slate-200">Semana encerrada em</th>
                  <th className="p-3 border-b border-slate-200">Preço médio do S10</th>
                  <th className="p-3 border-b border-slate-200">Variação na semana</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-b border-slate-100">21/11/2026</td>
                  <td className="p-3 border-b border-slate-100">R$ 7,26/L</td>
                  <td className="p-3 border-b border-slate-100">−0,41%</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">28/11/2026</td>
                  <td className="p-3 border-b border-slate-100">R$ 7,25/L</td>
                  <td className="p-3 border-b border-slate-100">−0,14%</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">05/12/2026</td>
                  <td className="p-3 border-b border-slate-100">R$ 7,19/L</td>
                  <td className="p-3 border-b border-slate-100">−0,83%</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">12/12/2026</td>
                  <td className="p-3 border-b border-slate-100">R$ 7,11/L</td>
                  <td className="p-3 border-b border-slate-100">−1,11%</td>
                </tr>
                <tr>
                  <td className="p-3">19/12/2026</td>
                  <td className="p-3">R$ 7,05/L</td>
                  <td className="p-3">−0,84%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            Fonte: ANP, Levantamento de Preços de Combustíveis e Síntese Semanal nº 50/2026, consultados em
            19/12/2026. Preço médio de revenda, diesel B S10.
          </p>
          <p>
            Média nacional é termômetro, não é o preço da sua rota.
          </p>
          <p>
            Na mesma semana de 13 a 19 de dezembro, a média estadual mais alta foi a do Acre, R$ 8,00 por litro, e a mais baixa, a de Goiás, R$ 6,71 — quase R$ 1,30 de diferença por litro.
          </p>
          <p>
            Numa viagem de 1.000 km com consumo de 2,5 km/l, são 400 litros: a diferença entre abastecer na média goiana e na acreana passa de R$ 500 na mesma viagem.
          </p>
          <p>
            É por isso que eu insisto: a conta que vale é a do seu abastecimento real, e a média da ANP entra como referência de mercado e como base oficial do reajuste da tabela.
          </p>

          <h2 className={h2Class}>Por que a tabela ANTT muda com o diesel?</h2>
          <p>
            A Política Nacional de Pisos Mínimos do Transporte Rodoviário de Cargas, criada pela Lei nº 13.703/2018, manda que o piso reflita os custos operacionais do transporte, com prioridade para diesel e pedágio.
          </p>
          <p>
            O piso de cada viagem sai de uma conta simples: distância multiplicada pelo coeficiente de custo de deslocamento (CCD), mais o coeficiente de carga e descarga (CC).
          </p>
          <p>
            Como o diesel é a maior fatia do custo de deslocamento, quando ele se mexe, o CCD se mexe junto.
          </p>
          <p>
            A lei prevê dois momentos de atualização. O primeiro é a revisão semestral, publicada até 20 de janeiro e 20 de julho de cada ano.
          </p>
<p>
            O segundo é o gatilho extraordinário. Ele vale quando o preço médio do diesel S10 da ANP oscila mais de 5%.
          </p>
          <p>
            A oscilação pode ser para cima ou para baixo. A comparação é com o diesel de referência da planilha vigente.
          </p>
          <p>
            Nesse caso, uma nova tabela deve ser publicada. Os coeficientes saem reajustados.
          </p>
          <p>
            Foi esse gatilho que disparou a tabela atual.
          </p>
<p>
            A Portaria SUROC nº 22/2026 está vigente desde 30 de setembro de 2026. Ela adotou o diesel de referência de <strong>R$ 7,33 por litro</strong>.
          </p>
          <p>
            Esse valor é a média da ANP da semana de 20 a 26 de setembro de 2026. A portaria também reajustou os coeficientes de deslocamento.
          </p>
          <p>
            Com a média agora em R$ 7,05, estamos cerca de 3,8% abaixo da referência — ainda sem disparar o gatilho de baixa, que só acionaria com a média abaixo de aproximadamente R$ 6,96 por litro.
          </p>
          <p>
            Para cima, o gatilho dispararia com a média acima de cerca de R$ 7,70. A próxima revisão programada é a semestral, até 20 de janeiro de 2027.
          </p>
<p>
            Na prática, isso cria uma janela a seu favor. O diesel de rua está abaixo da referência da tabela.
          </p>
          <p>
            Então o piso mínimo vigente usa um combustível mais caro. É mais caro do que o que você paga hoje.
          </p>
          <p>
            Quem negocia só pelo piso e abastece bem, embolsa a diferença.
          </p>
          <p>
            Mas atenção ao outro lado: se o diesel voltar a subir e furar os R$ 7,70 de média, a tabela reajusta — e contrato fechado sem cláusula de reajuste vira prejuízo até a próxima renegociação.
          </p>

          <h2 className={h2Class}>Quanto o diesel pesa na sua viagem: faça a conta</h2>
          <p>
            Para enxergar o tamanho do impacto, montei a conta de uma viagem de 1.000 km em três consumos típicos,
            comparando o preço médio atual da ANP com a referência da tabela vigente:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-left">
                  <th className="p-3 border-b border-slate-200">Consumo do caminhão</th>
                  <th className="p-3 border-b border-slate-200">Litros em 1.000 km</th>
                  <th className="p-3 border-b border-slate-200">Gasto a R$ 7,05/L</th>
                  <th className="p-3 border-b border-slate-200">Gasto a R$ 7,33/L</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-b border-slate-100">2,0 km/l</td>
                  <td className="p-3 border-b border-slate-100">500 L</td>
                  <td className="p-3 border-b border-slate-100">R$ 3.525,00</td>
                  <td className="p-3 border-b border-slate-100">R$ 3.665,00</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">2,5 km/l</td>
                  <td className="p-3 border-b border-slate-100">400 L</td>
                  <td className="p-3 border-b border-slate-100">R$ 2.820,00</td>
                  <td className="p-3 border-b border-slate-100">R$ 2.932,00</td>
                </tr>
                <tr>
                  <td className="p-3">3,0 km/l</td>
                  <td className="p-3">333 L</td>
                  <td className="p-3">R$ 2.350,00</td>
                  <td className="p-3">R$ 2.443,00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Repare em duas coisas.
          </p>
          <p>
            Primeiro: só a diferença entre a referência da tabela e o preço médio atual já vale mais de R$ 100 numa viagem de 1.000 km com consumo de 2,5 km/l.
          </p>
          <p>
            Segundo: melhorar o consumo de 2,0 para 2,5 km/l economiza mais de R$ 700 na mesma viagem — muito mais do que qualquer queda semanal do diesel.
          </p>
          <p>
            Velocidade de cruzeiro, calibragem, alinhamento e peso morto no baú pesam tanto quanto o preço na bomba.
          </p>
          <p>
            Para rodar essa conta com os seus números, use a{" "} <Link href="/ferramentas/calculadora-diesel" className={linkClass}> calculadora de diesel </Link>{" "} e a{" "} <Link href="/ferramentas/calculadora-consumo-combustivel" className={linkClass}> calculadora de consumo de combustível </Link> .
          </p>

          <h2 className={h2Class}>O que recalcular quando o diesel muda</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Custo por km:</strong> o diesel é a maior fatia do custo variável. Toda vez que o preço que
              você paga mudar de patamar, atualize a{" "}
              <Link href="/ferramentas/calculadora-custo-operacional" className={linkClass}>
                calculadora de custo por km
              </Link>{" "}
              antes de aceitar o próximo frete.
            </li>
            <li>
              <strong>Piso mínimo legal:</strong> confira o valor da sua rota na{" "}
              <Link href="/ferramentas/calculadora-antt" className={linkClass}>
                tabela de frete ANTT 2026
              </Link>
              . O piso é o mínimo legal da carga lotação, não o preço justo da sua operação — quem tem custo acima
              dele precisa negociar acima dele.
            </li>
            <li>
              <strong>Margem da viagem:</strong> compare o frete oferecido com o seu custo total, incluindo o
              retorno. A ferramenta{" "}
              <Link href="/ferramentas/vale-a-pena-rodar" className={linkClass}>
                Vale a pena rodar?
              </Link>{" "}
              coloca frete, piso ANTT e custo lado a lado.
            </li>
            <li>
              <strong>Espera também custa:</strong> caminhão parado em fila consome diária, não diesel, mas corrói a
              margem do mesmo jeito. Se a espera passar de 5 horas, entra a{" "}
              <Link href="/ferramentas/calculadora-hora-parada" className={linkClass}>
                hora parada
              </Link>
              .
            </li>
            <li>
              <strong>Contrato continuado:</strong> em frete recorrente, amarre uma cláusula de reajuste atrelada ao
              diesel da ANP ou ao gatilho de 5% da tabela. É a proteção mais barata que existe contra a próxima alta.
            </li>
          </ul>

          <h2 className={h2Class}>S10, biodiesel e o que mais entra no preço</h2>
          <p>
            O diesel vendido no posto é o diesel B: a mistura do diesel A, derivado do petróleo, com biodiesel de origem vegetal ou animal, no percentual definido pelo governo.
          </p>
          <p>
            O “S10” indica o teor máximo de enxofre, 10 partes por milhão, exigido pelos motores com tecnologia de emissões mais recente.
          </p>
          <p>
            É esse produto, o diesel B S10, que a ANP acompanha e que serve de referência para a tabela da ANTT.
          </p>
          <p>
            O preço final que você paga junta o custo do produto nas refinarias e importações, o custo do biodiesel, os tributos federais e estaduais, e as margens de distribuição e revenda.
          </p>
          <p>
            Por isso o litro varia tanto entre estados e até entre postos da mesma rodovia: imposto estadual e custo de transporte do combustível até o posto mudam a conta.
          </p>
          <p>
            Planejar onde abastecer ao longo da rota, sem desviar demais nem rodar com o tanque no limite, é parte do lucro da viagem — e o{" "} <Link href="/ferramentas/planejador-viagem" className={linkClass}> planejador de viagem </Link>{" "} ajuda a enxergar isso antes de sair.
          </p>
          <p>
            Um cuidado que eu sempre reforço: não troque o S10 pelo diesel comum só porque está mais barato.
          </p>
          <p>
            Nos caminhões projetados para S10, o combustível errado compromete o sistema de pós-tratamento, acende luz de avaria, derruba potência e pode gerar uma conta de oficina que apaga meses de economia no litro.
          </p>

          <h2 className={h2Class}>Perguntas frequentes</h2>
          <div className="space-y-4">
            {faq.map((item) => (
              <div key={item.question}>
                <h3 className="font-bold text-slate-900">{item.question}</h3>
                {splitTextParagraphs(item.answer).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          <p className="text-sm text-slate-500 border-t border-slate-100 pt-4">
            Fontes consultadas em 19/12/2026: ANP, Síntese Semanal de Preços dos Combustíveis nº 50/2026. Também o Levantamento de Preços de Combustíveis da ANP.
          </p>
          <p className="text-sm text-slate-500">
            Da ANTT, a página do Indicador do Óleo Diesel S10. E a Portaria SUROC nº 22/2026. Lei nº 13.703/2018.
          </p>
          <p className="text-sm text-slate-500">
            Preços de combustível mudam toda semana. Confira o levantamento mais recente da ANP. E o preço do seu posto antes de fechar o frete.
          </p>
        </article>
      </main>
    </>
  );
}
