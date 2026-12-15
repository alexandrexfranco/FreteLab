import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Lei 13.103/2015: Descanso do Motorista e Hora Parada",
  description:
    "Lei do Motorista explicada: jornada, descanso de 11h, pausa de 30 min e a relação com a hora parada (estadia) da Lei 11.442. Veja seus direitos.",
  alternates: { canonical: "/blog/lei-13103-2015-descanso-motorista" },
  openGraph: {
    title: "Lei 13.103/2015: Descanso do Motorista e Hora Parada",
    description:
      "Jornada, descanso diário de 11 horas, pausa a cada 5h30 e como isso se conecta com a estadia paga após 5h de espera.",
    url: "https://fretelab.com.br/blog/lei-13103-2015-descanso-motorista",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Lei 13.103/2015: descanso do motorista, jornada e hora parada",
  description:
    "Como funcionam a jornada e o descanso do motorista profissional pela Lei 13.103/2015 e a indenização por hora parada da Lei 11.442/2007.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  inLanguage: "pt-BR",
  author: { "@type": "Organization", name: "FreteLab" },
  publisher: { "@type": "Organization", name: "FreteLab", url: "https://fretelab.com.br" },
  mainEntityOfPage: "https://fretelab.com.br/blog/lei-13103-2015-descanso-motorista",
};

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
          <p>
            A <strong>Lei nº 13.103/2015</strong>, conhecida como Lei do Motorista, regula a jornada de trabalho e o
            descanso de quem dirige profissionalmente no transporte rodoviário de cargas e de passageiros. Ela também
            alterou a Lei nº 11.442/2007, que trata da <strong>hora parada (estadia)</strong> — o valor pago ao
            transportador quando a carga ou descarga demora além do limite legal.
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Descanso diário e pausas na direção</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Descanso diário de 11 horas</strong> a cada 24 horas, sendo 8 horas ininterruptas no primeiro período.</li>
            <li><strong>Pausa de 30 minutos</strong> a cada 5 horas e 30 minutos de direção contínua, que pode ser fracionada.</li>
            <li><strong>Jornada de 8 horas</strong> para motoristas empregados, com possibilidade de até 2 horas extras (ou 4, se previsto em acordo/convenção coletiva).</li>
            <li>Descanso semanal de 35 horas para viagens longas, com regras próprias de fracionamento.</li>
          </ul>
          <p>
            O controle é feito por tacógrafo, diário de bordo ou meios eletrônicos. Descumprir os tempos de direção e
            descanso gera multa e retenção do veículo até o cumprimento do descanso.
          </p>
          <h2 className="text-2xl font-bold text-slate-900">E a espera na carga e descarga?</h2>
          <p>
            Tempo de espera não é descanso nem direção: é outra conta. Pelo art. 11 da Lei nº 11.442/2007, o prazo
            máximo para carregar ou descarregar é de <strong>5 horas</strong> contadas da chegada do caminhão. Passado
            esse prazo, o contratante deve pagar <strong>R$ 2,50 por tonelada/hora ou fração</strong> (valor vigente em
            2026, atualizado pela ANTT pelo INPC), calculado sobre a capacidade total do veículo.
          </p>
          <p>
            Na prática: um truck de 14 toneladas esperando 9 horas tem 4 horas excedentes e direito a
            4 × 14 × R$ 2,50 = <strong>R$ 140,00</strong> de estadia. Faça a conta do seu caso na{" "}
            <Link href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
              calculadora de hora parada do FreteLab
            </Link>
            .
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Como comprovar e cobrar</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Registre o horário de chegada: canhoto da nota, ticket de balança ou controle de portaria.</li>
            <li>Peça o documento de comprovação de entrada e saída — o embarcador/destinatário é obrigado a fornecer.</li>
            <li>Inclua a estadia na negociação e no documento de transporte; sem registro, cobrar depois fica muito mais difícil.</li>
          </ul>
          <p>
            E antes de aceitar o próximo frete, confira o{" "}
            <Link href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
              piso mínimo da tabela de frete ANTT 2026
            </Link>{" "}
            e o seu{" "}
            <Link href="/ferramentas/calculadora-custo-operacional" className="text-primary font-semibold underline">
              custo por km
            </Link>
            .
          </p>
        </article>
      </main>
    </>
  );
}
