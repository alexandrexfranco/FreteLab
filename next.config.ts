import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  // Cache longo para imagens estáticas da pasta public (logo, ícone, foto do
  // autor): sem "immutable" de propósito, porque os arquivos mantêm o mesmo
  // nome/URL se a arte mudar um dia — 30 dias + revalidação em segundo plano.
  async headers() {
    return [
      {
        source: "/:all*(svg|png|jpg|jpeg|webp|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  // URLs antigas (pré-reestruturação para /ferramentas) que ainda recebem
  // impressões/cliques no Google: redirecionar 301 para preservar o ranking.
  async redirects() {
    return [
      { source: "/calculadora-hora-parada", destination: "/ferramentas/calculadora-hora-parada", permanent: true },
      { source: "/tabela-estadia", destination: "/ferramentas/calculadora-hora-parada", permanent: true },
      { source: "/tabela-frete-antt", destination: "/ferramentas/calculadora-antt", permanent: true },
      { source: "/calculadora-antt", destination: "/ferramentas/calculadora-antt", permanent: true },
      { source: "/calculadora-frete", destination: "/ferramentas/calculadora-frete", permanent: true },
      { source: "/custo-por-km", destination: "/ferramentas/calculadora-custo-operacional", permanent: true },
      { source: "/calculadora-cubagem", destination: "/ferramentas/calculadora-cubagem", permanent: true },
      { source: "/calculadora-pedagio", destination: "/ferramentas/calculadora-pedagio", permanent: true },
      { source: "/calculadora-diesel", destination: "/ferramentas/calculadora-diesel", permanent: true },
    ];
  },
};

export default nextConfig;
