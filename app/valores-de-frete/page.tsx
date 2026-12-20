import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";
import FAQAccordion from "@/components/shared/FAQAccordion";
import AdSenseBanner from "@/components/ads/AdSenseBanner";
import { CONAB_FRETES } from "@/lib/conabFretes";

export const metadata: Metadata = {
  title: "Valores de Frete por Rota: Preço por Tonelada (CONAB) e Piso ANTT",
  description:
    "Preço do frete por tonelada nas principais rotas de grãos do Brasil (levantamento mensal da CONAB), piso mínimo ANTT por tipo de carga e onde consultar SIFRECA e NTC/Decope.",
  alternates: { canonical: "/valores-de-frete" },
  openGraph: {
    title: "Valores de Frete por Rota: Preço por Tonelada e Piso ANTT",
    description:
      "Frete praticado por rota (CONAB), piso mínimo legal (ANTT) e as bases SIFRECA e NTC/Decope explicadas.",
    url: "https://fretelab.com.br/valores-de-frete",
    type: "website",
  },
};

// Coeficientes oficiais Tabela A (Portaria SUROC nº 22/2026), os mesmos da
// calculadora ANTT do site: CCD em R$/km e CC em R$/viagem.
const ANTT_RESUMO = [
  { carga: "Carga geral", eixos3: "5,2177 / 541,86", eixos6: "7,5347 / 671,93" },
  { carga: "Granel sólido", eixos3: "5,2555 / 552,24", eixos6: "7,5641 / 680,01" },
  { carga: "Granel líquido", eixos3: "5,3511 / 569,57", eixos6: "7,7372 / 709,72" },
  { carga: "Frigorificada ou aquecida", eixos3: "6,1659 / 623,27", eixos6: "8,8911 / 772,35" },
  { carga: "Perigosa (carga geral)", eixos3: "5,6021 / 642,55", eixos6: "7,9558 / 777,73" },
];

function fmtValor(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function fmtVar(v: number) {
  return `${v > 0 ? "+" : ""}${v}%`;
}

export default function Page() {
  const faqItems = [
    {
      question: "Qual é a diferença entre piso mínimo da ANTT e preço praticado do frete?",
      answer:
        "O piso mínimo da ANTT é o menor valor que a lei permite pagar pelo transporte rodoviário de cargas, calculado por tipo de carga, eixos e distância. O preço praticado é o que o mercado realmente paga na rota, que varia com safra, oferta de caminhões, diesel e retorno. Na prática, o frete negociado costuma ficar acima do piso.",
    },
    {
      question: "De onde vêm os valores de frete por rota desta página?",
      answer: `São os preços de fretes agrícolas coletados pela CONAB nas principais rotas de escoamento de grãos, publicados mensalmente no Boletim Logístico. Os valores atuais são de ${CONAB_FRETES.mesReferencia} (${CONAB_FRETES.boletim}). A própria CONAB ressalva que a pesquisa é uma coleta de informações e não define preço referencial de mercado.`,
    },
    {
      question: "Como calculo o frete de uma rota que não está na tabela?",
      answer:
        "Use o piso mínimo da ANTT como base legal (distância × CCD + CC) na nossa calculadora ANTT e compare com rotas parecidas da tabela da CONAB. Para carga geral fora do agro, a planilha referencial da NTC/Decope, por faixa de distância e veículo, é a referência de custo mais usada por transportadoras.",
    },
    {
      question: "O valor por tonelada inclui pedágio?",
      answer:
        "Não necessariamente. No piso da ANTT, o pedágio fica fora e é pago à parte pelo contratante (Lei nº 10.209/2001). Nos preços praticados coletados pela CONAB, as condições variam por negociação. Some o pedágio da rota separadamente na calculadora de pedágio.",
    },
    {
      question: "Quanto está o frete por tonelada de Sorriso para Santos?",
      answer: `Em ${CONAB_FRETES.mesReferencia}, o frete praticado de Sorriso (MT) para Santos (SP) foi de R$ 510 por tonelada, segundo a CONAB (${CONAB_FRETES.boletim}), para uma rota de 1.961 km. É preço praticado coletado no mercado, não tabela oficial de preço: o mínimo legal da viagem é o piso da ANTT.`,
    },
    {
      question: "Com que frequência os valores são atualizados?",
      answer:
        "A tabela da CONAB é atualizada todo mês, quando sai o novo Boletim Logístico. O piso da ANTT é reajustado ao menos duas vezes por ano e sempre que o diesel varia mais de 5%.",
    },
  ];

  return (
    <>
      <SEOBreadcrumb items={[{ name: "Valores de Frete por Rota", item: "/valores-de-frete" }]} />
      <main className="min-h-screen bg-slate-50/50">
        <div className="max-w-5xl mx-auto px-4 py-10 md:py-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Valores de frete por rota: preço por tonelada
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            Atualizado em {CONAB_FRETES.atualizadoEm} — dados CONAB de {CONAB_FRETES.mesReferencia}.
          </p>
          <div className="mb-10 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-base text-slate-800 leading-relaxed">
            <strong className="text-emerald-800">Resposta curta: </strong>
            em {CONAB_FRETES.mesReferencia}, o frete praticado de Sorriso (MT) para Santos (SP) foi
            de <strong>R$ 510 por tonelada</strong> e o de Cascavel (PR) para Paranaguá (PR), de{" "}
            <strong>R$ 195/t</strong> (CONAB, {CONAB_FRETES.boletim}). A tabela completa das 23
            rotas está logo abaixo; o piso mínimo legal é o da ANTT (Portaria SUROC nº 22/2026).
          </div>
          <div className="space-y-5 text-base md:text-lg text-slate-700 leading-relaxed mb-10">
            <p>
              Quanto vale um frete? Depende de qual número você procura. O{" "}
              <strong>piso mínimo da ANTT</strong> é o valor de lei: abaixo dele, contratar é
              infração. Já o <strong>preço praticado</strong> é o que o mercado realmente paga na
              rota, e ele sobe e desce com a safra, a oferta de caminhões, o diesel e a chance de
              carga de retorno.
            </p>
            <p>
              Nesta página você encontra os dois: a tabela mensal da CONAB com o frete praticado
              por tonelada nos principais corredores de grãos, o resumo do piso ANTT vigente e
              onde consultar as outras bases usadas no setor, SIFRECA e NTC/Decope.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Frete praticado por rota — CONAB ({CONAB_FRETES.mesReferencia})
          </h2>
          <p className="text-slate-700 leading-relaxed mb-5">
            Preços de fretes agrícolas coletados pela CONAB nas principais rotas de escoamento de
            grãos para Santos, Paranaguá e Arco Norte, mais corredores do Sudeste e a rota para
            Vitória (ES). Fonte:{" "}
            <a
              href={CONAB_FRETES.fonteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline"
            >
              {CONAB_FRETES.boletim} — {CONAB_FRETES.fonteNome}
            </a>
            . A CONAB ressalva que a pesquisa é uma coleta de informações e não define preço
            referencial de mercado.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white mb-4">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-slate-900 text-white text-left">
                  <th className="px-4 py-3 whitespace-nowrap">Origem</th>
                  <th className="px-4 py-3 whitespace-nowrap">Destino</th>
                  <th className="px-4 py-3 whitespace-nowrap">Distância</th>
                  <th className="px-4 py-3 whitespace-nowrap">Frete (R$/t)</th>
                  <th className="px-4 py-3 whitespace-nowrap">Var. ano</th>
                  <th className="px-4 py-3 whitespace-nowrap">Var. mês</th>
                </tr>
              </thead>
              <tbody>
                {CONAB_FRETES.rotas.map((r, i) => (
                  <tr key={`${r.origem}-${r.destino}`} className={i % 2 ? "bg-slate-50" : ""}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{r.origem}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{r.destino}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{r.km.toLocaleString("pt-BR")} km</td>
                    <td className="px-4 py-2.5 font-bold text-slate-900 whitespace-nowrap">{fmtValor(r.valorTonelada)}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{fmtVar(r.variacaoAno)}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{fmtVar(r.variacaoMes)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500 mb-10">
            Variação ano: contra o mesmo mês do ano anterior. Variação mês: contra o mês anterior.
            No celular, deslize a tabela para o lado para ver todas as colunas.
          </p>

          <AdSenseBanner slot="1000000022" minHeight={250} className="mb-10" />

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Piso mínimo ANTT: o valor de lei
          </h2>
          <div className="space-y-5 text-slate-700 leading-relaxed mb-5">
            <p>
              O piso mínimo é calculado pela fórmula{" "}
              <strong>piso = distância (km) × CCD + CC</strong>, em que o CCD é o custo de
              deslocamento por quilômetro e o CC é o custo de carga e descarga por viagem. Os
              coeficientes vigentes são os da Portaria SUROC nº 22/2026, desde 30/09/2026. Pedágio
              não entra no piso e é pago à parte.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white mb-4">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="bg-slate-900 text-white text-left">
                  <th className="px-4 py-3 whitespace-nowrap">Tipo de carga (Tabela A)</th>
                  <th className="px-4 py-3 whitespace-nowrap">3 eixos — CCD / CC</th>
                  <th className="px-4 py-3 whitespace-nowrap">6 eixos — CCD / CC</th>
                </tr>
              </thead>
              <tbody>
                {ANTT_RESUMO.map((r, i) => (
                  <tr key={r.carga} className={i % 2 ? "bg-slate-50" : ""}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{r.carga}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{r.eixos3}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{r.eixos6}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-10">
            CCD em R$/km e CC em R$/viagem. Para calcular o piso exato da sua rota, com todos os
            eixos e tipos de carga, use a{" "}
            <Link href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
              calculadora da tabela ANTT
            </Link>
            . E para cruzar uma oferta recebida com o piso, seus custos e a média da rota, use o{" "}
            <Link href="/ferramentas/vale-a-pena-rodar" className="text-primary font-semibold underline">
              simulador Vale a Pena Rodar? (semáforo do frete)
            </Link>
            .
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Outras bases de valores de frete
          </h2>
          <div className="space-y-5 text-slate-700 leading-relaxed mb-10">
            <p>
              <strong>SIFRECA (ESALQ/USP)</strong> — o Sistema de Informações de Fretes do
              ESALQ-LOG é a referência nacional de preço praticado no agro: coleta semanal por
              rota e produto (soja, milho, açúcar, fertilizantes e mais de 50 itens), com
              histórico e sazonalidade. O acesso completo é por assinatura, voltado a
              transportadoras, tradings e embarcadores que negociam volume. Site oficial:{" "}
              <a
                href="https://sifreca.esalq.usp.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold underline"
              >
                sifreca.esalq.usp.br
              </a>
              .
            </p>
            <p>
              <strong>NTC/Decope</strong> — as planilhas referenciais de custos da NTC &amp;
              Logística mostram o custo de referência por faixa de distância e veículo (truck,
              carreta), separadas por tipo de operação: carga lotação geral, frigorificada,
              contêiner, líquida/química, entre outras. Servem de base de negociação para carga
              geral fora do agro; não incluem impostos, pedágio nem margem. Planilhas no portal
              oficial:{" "}
              <a
                href="https://www.portalntc.org.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold underline"
              >
                portalntc.org.br
              </a>
              .
            </p>
            <p>
              Resumo prático: piso legal é ANTT; preço de mercado no agro por rota é CONAB
              (gratuito, mensal) ou SIFRECA (assinatura, semanal); custo de referência da carga
              geral é NTC/Decope.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">Perguntas frequentes</h2>
          <div className="mb-10">
            <FAQAccordion items={faqItems} id="valores-de-frete" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Calcule antes de fechar</h2>
          <p className="text-slate-700 leading-relaxed">
            Compare a oferta com a{" "}
            <Link href="/ferramentas/calculadora-frete" className="text-primary font-semibold underline">
              calculadora de frete
            </Link>
            , some o{" "}
            <Link href="/ferramentas/calculadora-pedagio" className="text-primary font-semibold underline">
              pedágio da rota
            </Link>{" "}
            e, se ficar esperando na carga ou descarga, cobre a{" "}
            <Link href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
              hora parada que a lei garante
            </Link>
            . Para entender a conta por quilômetro, veja o{" "}
            <Link href="/blog/como-calcular-o-frete-por-km" className="text-primary font-semibold underline">
              guia de frete por km
            </Link>{" "}
            e o artigo sobre{" "}
            <Link href="/blog/pedagio-free-flow-br-116-251-como-pagar" className="text-primary font-semibold underline">
              pedágio free flow nas BRs 116 e 251
            </Link>
            .
          </p>
        </div>
      </main>
    </>
  );
}
