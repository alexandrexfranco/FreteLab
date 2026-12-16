import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Calculadoras Gratuitas para Caminhoneiros e Transportadoras",
  description:
    "Todas as calculadoras gratuitas do FreteLab: tabela ANTT 2026, hora parada, frete por km, custo por km, cubagem, pedágio e diesel. Sem cadastro.",
  alternates: { canonical: "/ferramentas" },
  openGraph: {
    title: "Calculadoras Gratuitas para Caminhoneiros",
    description:
      "Tabela ANTT 2026, hora parada, frete por km, custo por km, cubagem, pedágio e diesel — grátis e sem cadastro.",
    url: "https://fretelab.com.br/ferramentas",
    type: "website",
  },
};

const FERRAMENTAS = [
  { href: "/ferramentas/vale-a-pena-rodar", nome: "Vale a Pena Rodar? (Semáforo do Frete)", desc: "A oferta cobre o piso ANTT e seus custos? Semáforo do frete + contraproposta para WhatsApp." },
  { href: "/ferramentas/calculadora-hora-parada", nome: "Calculadora de Hora Parada", desc: "Valor da estadia após 5h de espera, pela Lei 11.442 (R$ 2,50/t·h em 2026)." },
  { href: "/valores-de-frete", nome: "Valores de Frete por Rota", desc: "Preço do frete por tonelada nas principais rotas (CONAB, mensal) e piso ANTT." },
  { href: "/ferramentas/calculadora-antt", nome: "Tabela de Frete ANTT 2026", desc: "Piso mínimo do frete por eixos, tipo de carga e distância (Portaria SUROC 22/2026)." },
  { href: "/ferramentas/calculadora-frete", nome: "Calculadora de Frete", desc: "Preço do frete de caminhão considerando distância e custos da viagem." },
  { href: "/ferramentas/calculadora-frete-km", nome: "Frete por KM", desc: "Quanto cobrar por quilômetro rodado na sua rota." },
  { href: "/ferramentas/calculadora-custo-operacional", nome: "Custo por KM", desc: "Custo operacional completo do caminhão por quilômetro." },
  { href: "/ferramentas/calculadora-lucro-frete", nome: "Lucro do Frete", desc: "Veja se o frete oferecido vale a pena antes de aceitar." },
  { href: "/ferramentas/calculadora-cubagem", nome: "Calculadora de Cubagem", desc: "Volume da carga em m³ a partir das medidas das caixas." },
  { href: "/ferramentas/calculadora-peso-cubado", nome: "Peso Cubado", desc: "Peso real x peso volumétrico da carga." },
  { href: "/ferramentas/calculadora-pedagio", nome: "Calculadora de Pedágio", desc: "Custo de pedágio da rota por número de eixos." },
  { href: "/ferramentas/calculadora-diesel", nome: "Calculadora de Diesel", desc: "Consumo e gasto com combustível na viagem." },
  { href: "/ferramentas/calculadora-consumo-combustivel", nome: "Consumo de Combustível", desc: "Média de km/l do caminhão." },
  { href: "/ferramentas/calculadora-frete-retorno", nome: "Frete de Retorno", desc: "Voltar vazio ou pegar frete barato? Compare." },
  { href: "/ferramentas/planejador-viagem", nome: "Planejador de Viagem", desc: "Custo total da viagem de caminhão." },
  { href: "/ferramentas/tabela-fipe-caminhoes", nome: "Tabela FIPE Caminhões", desc: "Preço de caminhões usados pela FIPE." },
  { href: "/ferramentas/calculadora-custo-pneu", nome: "Custo de Pneu por KM", desc: "Custo por quilômetro dos pneus (CPK)." },
  { href: "/ferramentas/simulador-frete", nome: "Simulador de Frete", desc: "Orçamento rápido de carga e transporte." },
  { href: "/ferramentas/simulador-lotacao-vs-fracionada", nome: "Lotação vs Fracionada", desc: "FTL ou LTL: qual compensa na sua operação." },
  { href: "/ferramentas/simulador-frota-propria-vs-terceirizada", nome: "Frota Própria vs Terceirizada", desc: "Compare manter frota ou contratar autônomo/agregado." },
  { href: "/ferramentas/calculadora-margem-lucro", nome: "Margem de Lucro do Frete", desc: "Margem sobre o preço cobrado." },
  { href: "/ferramentas/calculadora-ocupacao-carga", nome: "Ocupação de Carga", desc: "Aproveitamento do espaço do baú/carretas." },
  { href: "/ferramentas/conversor-peso-volume", nome: "Conversor Peso x Volume", desc: "Conversão para cubagem logística." },
  { href: "/ferramentas/calculadora-frete-aereo", nome: "Calculadora de Frete Aéreo", desc: "Cotação e cubagem IATA de carga aérea." },
];

export default function Page() {
  return (
    <>
      <SEOBreadcrumb items={[{ name: "Ferramentas", item: "/ferramentas" }]} />
      <main className="min-h-screen bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Calculadoras gratuitas para caminhoneiros
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed mb-10">
            Ferramentas práticas para quem vive da estrada: calcule o piso mínimo da{" "}
            <Link href="/ferramentas/calculadora-antt" className="text-primary font-semibold underline">
              tabela de frete ANTT 2026
            </Link>
            , cobre a{" "}
            <Link href="/ferramentas/calculadora-hora-parada" className="text-primary font-semibold underline">
              hora parada
            </Link>{" "}
            que a lei garante e descubra seu custo por km antes de aceitar qualquer frete. Tudo grátis, sem cadastro.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FERRAMENTAS.map((f) => (
              <li key={f.href}>
                <Link
                  href={f.href}
                  className="block h-full bg-white border border-slate-200 rounded-2xl p-5 hover:border-primary/50 hover:shadow-md transition-all"
                >
                  <span className="block font-extrabold text-slate-900 mb-1">{f.nome}</span>
                  <span className="block text-sm text-slate-600 leading-relaxed">{f.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
