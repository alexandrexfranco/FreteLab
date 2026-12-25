import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import { splitTextParagraphs } from "@/lib/splitLongParagraphs";

export const metadata: Metadata = {
  title: "Lei 13.103/2015: Descanso do Motorista e Hora Parada",
  description:
    "Lei do Motorista atualizada pelo STF: jornada de 8h, descanso de 11h ininterruptas, pausa de 30 min a cada 6h, descanso semanal de 35h e hora parada.",
  alternates: { canonical: "/blog/lei-13103-2015-descanso-motorista" },
  openGraph: {
    title: "Lei 13.103/2015: Descanso do Motorista e Hora Parada",
    description:
      "Jornada, descanso diário de 11 horas sem fracionar, pausa na direção e como isso se conecta com a estadia paga após 5h de espera.",
    url: "https://fretelab.com.br/blog/lei-13103-2015-descanso-motorista",
    type: "article",
  },
};

const faq = [
  {
    question: "Posso fracionar o descanso de 11 horas em 8 horas mais 3 horas?",
    answer:
      "Não. O texto original da Lei 13.103/2015 permitia fracionar, mas o STF, ao julgar a ADI 5322 em 2023, declarou essa possibilidade inconstitucional. Hoje o descanso entre jornadas é de 11 horas ininterruptas dentro de cada período de 24 horas, e ele não pode coincidir com as pausas obrigatórias de direção.",
  },
  {
    question: "A pausa de 30 minutos pode ser fracionada?",
    answer:
      "Pode. No transporte de carga, o Código de Trânsito exige 30 minutos de descanso dentro de cada 6 horas de condução, e esse tempo pode ser dividido em paradas menores, desde que o motorista nunca passe de 5 horas e 30 minutos contínuos ao volante.",
  },
  {
    question: "Tempo de espera na carga e descarga conta como jornada?",
    answer:
      "Para o motorista empregado, sim. A Lei 13.103/2015 excluía a espera da jornada e pagava uma indenização de 30% do salário-hora, mas o STF derrubou essa regra na ADI 5322: a espera conta como tempo de trabalho, inclusive para horas extras. Isso é diferente da hora parada do transportador autônomo, que continua valendo pela Lei 11.442/2007.",
  },
  {
    question: "Motorista autônomo também precisa cumprir o descanso?",
    answer:
      "Precisa. A jornada de 8 horas é regra da CLT e vale para o motorista empregado, mas os limites de direção e descanso do Código de Trânsito — no máximo 5h30 contínuas ao volante, pausa de 30 minutos a cada 6 horas de condução e 11 horas de descanso a cada 24 horas — valem para todo motorista profissional, empregado ou autônomo.",
  },
  {
    question: "O que acontece se eu descumprir o tempo de descanso?",
    answer:
      "Dirigir em desacordo com os tempos de direção e descanso do art. 67-C do Código de Trânsito é infração média, com multa e retenção do veículo até o cumprimento do descanso aplicável. Se o condutor repete a mesma infração em 12 meses, ela é convertida em infração grave.",
  },
  {
    question: "Descanso com o caminhão em movimento, revezando com outro motorista, vale?",
    answer:
      "Não vale mais. O STF declarou inconstitucional o descanso com o veículo em movimento na ADI 5322. Mesmo com dois motoristas se revezando, o repouso só conta com o veículo parado, em condições adequadas.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Lei 13.103/2015: descanso do motorista, jornada e hora parada",
      description:
        "Como funcionam a jornada e o descanso do motorista profissional pela Lei 13.103/2015, com as mudanças do STF na ADI 5322, e a hora parada da Lei 11.442/2007.",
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
      mainEntityOfPage: "https://fretelab.com.br/blog/lei-13103-2015-descanso-motorista",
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
          { name: "Lei 13.103/2015 e descanso do motorista", item: "/blog/lei-13103-2015-descanso-motorista" },
        ]}
      />
      <main className="min-h-screen bg-slate-50/50 py-12 px-4">
        <article className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200/80 shadow-sm space-y-6 text-slate-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Lei 13.103/2015: descanso do motorista, jornada e hora parada
          </h1>
          <p className="text-sm text-slate-500">
            Por <strong>Alexandre Franco</strong>, entusiasta em logística · Atualizado em 19 de dezembro de 2026
          </p>
          <p>
            A <strong>Lei nº 13.103/2015</strong>, conhecida como Lei do Motorista ou Lei dos Caminhoneiros, é a norma que disciplina a jornada de trabalho e o tempo de direção de quem dirige profissionalmente no transporte rodoviário de cargas e de passageiros.
          </p>
<p>
            Ela mexeu em três leis ao mesmo tempo. Mexeu na CLT e no Código de Trânsito Brasileiro. E na Lei nº 11.442/2007, do transportador autônomo de cargas.
          </p>
          <p>
            Essa lei trata inclusive da{" "} <strong>hora parada</strong>. É o valor pago quando a carga ou a descarga demora além do limite legal.
          </p>
          <p>
            Um aviso importante antes dos números: parte do texto de 2015 não vale mais.
          </p>
          <p>
            Em 2023, ao julgar a Ação Direta de Inconstitucionalidade 5322, o Supremo Tribunal Federal derrubou 11 pontos da lei, justamente os que flexibilizavam o descanso.
          </p>
          <p>
            Muita página na internet ainda repete a regra antiga — fracionar as 11 horas, descansar com o caminhão andando, espera fora da jornada.
          </p>
          <p>
            Neste artigo eu explico a regra como ela vale hoje, conferida no texto oficial da lei e na decisão do STF.
          </p>

          <h2 className={h2Class}>As regras em um quadro só</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-left">
                  <th className="p-3 border-b border-slate-200">Tema</th>
                  <th className="p-3 border-b border-slate-200">Regra em vigor</th>
                  <th className="p-3 border-b border-slate-200">Onde está</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-b border-slate-100">Jornada do empregado</td>
                  <td className="p-3 border-b border-slate-100">
                    8 horas por dia, com até 2 horas extras — ou até 4, se houver acordo ou convenção coletiva
                  </td>
                  <td className="p-3 border-b border-slate-100">CLT, art. 235-C</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">Intervalo para refeição</td>
                  <td className="p-3 border-b border-slate-100">Mínimo de 1 hora</td>
                  <td className="p-3 border-b border-slate-100">CLT, art. 235-C, § 2º</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">Direção contínua</td>
                  <td className="p-3 border-b border-slate-100">No máximo 5 horas e 30 minutos ininterruptas ao volante</td>
                  <td className="p-3 border-b border-slate-100">CTB, art. 67-C</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">Pausa na condução (carga)</td>
                  <td className="p-3 border-b border-slate-100">
                    30 minutos de descanso dentro de cada 6 horas de direção, podendo fracionar
                  </td>
                  <td className="p-3 border-b border-slate-100">CTB, art. 67-C, § 1º</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">Descanso entre jornadas</td>
                  <td className="p-3 border-b border-slate-100">
                    11 horas ininterruptas dentro de cada 24 horas, sem fracionar
                  </td>
                  <td className="p-3 border-b border-slate-100">CLT, art. 235-C, § 3º; CTB, art. 67-C, § 3º</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-100">Descanso semanal em viagem longa</td>
                  <td className="p-3 border-b border-slate-100">
                    24 horas por semana ou fração, mais as 11 horas diárias: 35 horas no total, sem acumular
                  </td>
                  <td className="p-3 border-b border-slate-100">CLT, art. 235-D</td>
                </tr>
                <tr>
                  <td className="p-3">Espera na carga e descarga</td>
                  <td className="p-3">
                    Empregado: conta como jornada. Transportador: hora parada após 5 horas de espera
                  </td>
                  <td className="p-3">ADI 5322; Lei 11.442/2007, art. 11</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={h2Class}>Jornada de trabalho do motorista empregado</h2>
          <p>
            Para quem é empregado, a jornada diária é de <strong>8 horas</strong>, prorrogável por até 2 horas extras — ou até 4 horas extras quando houver previsão em acordo ou convenção coletiva da categoria.
          </p>
          <p>
            Salvo previsão em contrato, essa jornada não tem horário fixo de início, de fim nem de intervalos: ela acompanha a operação.
          </p>
          <p>
            O intervalo para refeição é de no mínimo <strong>1 hora</strong>, e pode coincidir com a parada obrigatória de direção prevista no Código de Trânsito.
          </p>
          <p>
            Conta como trabalho efetivo todo o tempo em que o motorista está à disposição do empregador.
          </p>
          <p>
            E aqui entra a mudança do STF: o texto de 2015 dizia que o tempo de espera aguardando carga, descarga ou fiscalização não contava como jornada e seria indenizado a 30% do salário-hora.
          </p>
          <p>
            O Supremo derrubou essa regra na ADI 5322 — hoje, para o empregado, <strong>espera é jornada</strong>, inclusive para o cálculo de horas extras.
          </p>
          <p>
            Em 2024, o STF definiu que a decisão vale a partir de 12 de julho de 2023, sem retroagir.
          </p>
          <p>
            A convenção coletiva também pode prever jornada especial de 12 horas de trabalho por 36 de descanso, em regime de compensação.
          </p>
          <p>
            E a remuneração pode ser atrelada à distância percorrida, ao tempo de viagem ou à carga transportada, desde que isso não comprometa a segurança nem empurre o motorista a violar os limites de direção e descanso.
          </p>

          <h2 className={h2Class}>Tempo de direção e pausas: a regra do Código de Trânsito</h2>
          <p>
            Os limites de direção valem para todo motorista profissional, empregado ou autônomo, porque estão no Código de Trânsito Brasileiro, no art. 67-C.
          </p>
          <p>
            É proibido dirigir por mais de{" "} <strong>5 horas e 30 minutos ininterruptas</strong>.
          </p>
          <p>
            No transporte de carga, dentro de cada 6 horas de condução devem caber <strong>30 minutos de descanso</strong>, que podem ser fracionados em paradas menores — o que não pode é passar de 5h30 seguidas ao volante.
          </p>
          <p>
            No transporte de passageiros, a pausa é de 30 minutos a cada 4 horas de condução.
          </p>
          <p>
            Tempo de direção é só o período efetivamente ao volante, em curso entre origem e destino.
          </p>
          <p>
            E o condutor só pode iniciar uma viagem depois de cumprir integralmente o descanso de 11 horas — nenhum transportador, embarcador ou operador de terminal pode mandar um motorista sair sem esse descanso cumprido, nem mesmo subcontratado.
          </p>
          <p>
            Em situação excepcional e justificada, devidamente registrada, o tempo de direção pode ser estendido pelo período necessário para chegar a um lugar seguro, sem comprometer a segurança da rodovia.
          </p>

          <h2 className={h2Class}>Descanso diário de 11 horas: sem fracionar</h2>
          <p>
            Dentro de cada período de 24 horas, são asseguradas <strong>11 horas de descanso</strong>.
          </p>
          <p>
            O ponto que mais gera confusão: o texto original permitia dividir essas 11 horas, com 8 horas ininterruptas no primeiro período e o restante ao longo do dia, inclusive coincidindo com as pausas de direção.
          </p>
          <p>
            O STF declarou isso inconstitucional na ADI 5322, por entender que o descanso entre jornadas precisa permitir a recuperação física e mental completa do motorista — é também uma questão de segurança de quem está na estrada.
          </p>
          <p>
            Hoje, portanto, são <strong>11 horas corridas</strong>, com o veículo parado: o descanso com o caminhão em movimento, no revezamento de dois motoristas, também foi invalidado.
          </p>
<p>
            Nas viagens de longa distância, vale uma regra própria. São aquelas em que o motorista fica fora da base e de casa por mais de 24 horas.
          </p>
          <p>
            O repouso diário pode ser feito no veículo. Ou em alojamento do empregador, do contratante, do embarcador ou do destinatário.
          </p>
          <p>
            Também pode ser em outro local com condições adequadas.
          </p>
          <p>
            A lei também veda cobrar do motorista pelo uso dos locais de espera sob responsabilidade de transportador, embarcador, terminais, aduanas e portos.
          </p>

          <h2 className={h2Class}>Descanso semanal em viagens longas</h2>
          <p>
            Nas viagens de longa distância com duração superior a 7 dias, o repouso semanal do empregado é de 24 horas por semana ou fração trabalhada, sem prejuízo do descanso diário de 11 horas — totalizando{" "} <strong>35 horas</strong>.
          </p>
          <p>
            O texto de 2015 permitia fracionar esse repouso e acumular descansos semanais para gozar na volta à base; o STF invalidou o fracionamento e o acúmulo.
          </p>
          <p>
            Na prática, o descanso semanal precisa ser cumprido no seu período, com condições adequadas, e não empurrado para o fim da viagem.
          </p>
          <p>
            Para quem planeja rota, a consequência é direta: viagem longa não se monta só com distância e velocidade média.
          </p>
          <p>
            É preciso encaixar pausas de 30 minutos, o bloco de 11 horas por dia e o repouso semanal de 35 horas — e escolher onde parar com segurança.
          </p>
          <p>
            O{" "} <Link href="/ferramentas/planejador-viagem" className={linkClass}> planejador de viagem do FreteLab </Link>{" "} ajuda a montar esse quebra-cabeça antes de sair, em vez de descobrir o problema no meio da rodovia.
          </p>

          <h2 className={h2Class}>E a espera na carga e descarga? A hora parada</h2>
          <p>
            Espera, descanso e direção são três contas diferentes — e misturar as três é o erro mais comum que eu vejo.
          </p>
          <p>
            Para o transportador, a regra está no art. 11 da Lei nº 11.442/2007: o prazo máximo para carregar ou descarregar é de <strong>5 horas</strong> contadas da chegada do caminhão ao local.
          </p>
          <p>
            Passado esse prazo, o contratante deve pagar a hora parada de <strong>R$ 2,50 por tonelada/hora ou fração</strong> — valor vigente em 2026, atualizado pela ANTT pelo INPC — calculado sobre a capacidade total de carga do veículo.
          </p>
          <p>
            Exemplo: um truck com capacidade de 14 toneladas que espera 9 horas tem 4 horas excedentes e direito a 4 × 14 × R$ 2,50 = <strong>R$ 140,00</strong> de estadia.
          </p>
          <p>
            Parece pouco, mas multiplique pela frequência de filas no mês e pelo custo do caminhão parado — diária, motorista, oportunidade perdida — e o valor vira margem.
          </p>
          <p>
            Faça a conta do seu caso na{" "} <Link href="/ferramentas/calculadora-hora-parada" className={linkClass}> calculadora de hora parada </Link> .
          </p>
          <p>
            E lembre: para o motorista empregado, essa mesma espera conta como jornada desde a decisão do STF; são direitos diferentes, de pessoas diferentes, sobre o mesmo relógio.
          </p>

          <h2 className={h2Class}>Controle, fiscalização e penalidades</h2>
          <p>
            O motorista profissional é responsável por controlar e registrar o tempo de condução.
          </p>
          <p>
            O controle é feito por registrador instantâneo inalterável de velocidade e tempo — o tacógrafo —, por diário de bordo, papeleta ou ficha de trabalho externo, ou por meios eletrônicos instalados no veículo, conforme norma do Contran.
          </p>
          <p>
            A guarda e a exatidão dessas informações são responsabilidade do condutor até a entrega do veículo.
          </p>
          <p>
            Dirigir em desacordo com os tempos de direção e descanso do art. 67-C é infração média no Código de Trânsito, com multa e <strong>retenção do veículo até o cumprimento do descanso aplicável</strong>.
          </p>
          <p>
            Se o condutor comete a mesma infração de novo dentro de 12 meses, ela é convertida em infração grave.
          </p>
          <p>
            Ou seja: além da multa, o caminhão fica parado onde foi abordado — o prejuízo de agenda costuma ser maior que o da autuação.
          </p>

          <h2 className={h2Class}>Como comprovar e cobrar os seus direitos</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Registre a chegada:</strong> canhoto da nota fiscal, ticket de balança, controle de portaria ou
              foto com horário. Sem registro, cobrar hora parada depois fica muito mais difícil.
            </li>
            <li>
              <strong>Peça o comprovante de entrada e saída:</strong> o embarcador e o destinatário são obrigados a
              fornecer o documento que comprova os horários.
            </li>
            <li>
              <strong>Inclua a estadia na negociação:</strong> deixe a regra das 5 horas e o valor por tonelada/hora
              escritos no contrato ou na ordem de coleta, antes da viagem.
            </li>
            <li>
              <strong>Guarde os registros de jornada:</strong> tacógrafo, diário de bordo e papeletas são a prova do
              descanso cumprido — e do descumprido, quando a empresa força a barra.
            </li>
            <li>
              <strong>Confira o frete antes de aceitar:</strong> piso mínimo da{" "}
              <Link href="/ferramentas/calculadora-antt" className={linkClass}>
                tabela de frete ANTT 2026
              </Link>
              , seu{" "}
              <Link href="/ferramentas/calculadora-custo-operacional" className={linkClass}>
                custo por km
              </Link>{" "}
              e o impacto do{" "}
              <Link href="/blog/diesel-s10-preco" className={linkClass}>
                preço do diesel S10
              </Link>{" "}
              na margem.
            </li>
          </ul>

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
            Fontes consultadas em 19/12/2026: Lei nº 13.103/2015, no texto oficial do Planalto. STF, decisão na ADI 5322.
          </p>
          <p className="text-sm text-slate-500">
            O julgamento foi concluído em 30/06/2023. Os efeitos valem a partir de 12/07/2023. Lei nº 11.442/2007, art. 11.
          </p>
          <p className="text-sm text-slate-500">
            Este artigo é informativo. Ele não substitui orientação jurídica. Acordos e convenções coletivas da sua categoria podem detalhar jornada, intervalos e remuneração.
          </p>
        </article>
      </main>
    </>
  );
}
