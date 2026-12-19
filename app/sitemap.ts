import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

// Regenera periodicamente para incluir artigos novos do blog sem novo deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://fretelab.com.br";

  const staticPages = [
    "",
    "/sobre",
    "/autor",
    "/metodologia",
    "/valores-de-frete",
    "/politica-de-privacidade",
    "/termos-de-uso",
    "/contato",
    "/blog",
    "/ferramentas",
    "/blog/lei-13103-2015-descanso-motorista",
    "/blog/diesel-s10-preco",
  ];

  const calculators = [
    "/ferramentas/vale-a-pena-rodar",
    "/ferramentas/calculadora-frete-retorno",
    "/ferramentas/simulador-lotacao-vs-fracionada",
    "/ferramentas/simulador-frota-propria-vs-terceirizada",
    "/ferramentas/calculadora-frete-aereo",
    "/ferramentas/calculadora-frete",
    "/ferramentas/calculadora-frete-km",
    "/ferramentas/calculadora-lucro-frete",
    "/ferramentas/calculadora-diesel",
    "/ferramentas/calculadora-pedagio",
    "/ferramentas/calculadora-cubagem",
    "/ferramentas/calculadora-peso-cubado",
    "/ferramentas/calculadora-custo-operacional",
    "/ferramentas/calculadora-antt",
    "/ferramentas/simulador-frete",
    "/ferramentas/conversor-peso-volume",
    "/ferramentas/planejador-viagem",
    "/ferramentas/calculadora-margem-lucro",
    "/ferramentas/calculadora-ocupacao-carga",
    "/ferramentas/calculadora-consumo-combustivel",
    "/ferramentas/calculadora-hora-parada",
    "/ferramentas/tabela-fipe-caminhoes",
    "/ferramentas/calculadora-custo-pneu",
  ];

  let blogEntries: { route: string; lastModified: Date }[] = [];
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, publishedAt: true, createdAt: true },
    });
    blogEntries = articles.map((art) => ({
      route: `/blog/${art.slug}`,
      lastModified: art.updatedAt || art.publishedAt || art.createdAt,
    }));
  } catch (error) {
    console.warn("Database connection warning in sitemap generator:", error);
  }

  const staticEntries = [...staticPages, ...calculators].map((route) => ({
    route,
    lastModified: new Date("2026-12-19"),
  }));

  return [...staticEntries, ...blogEntries].map(({ route, lastModified }) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/ferramentas") ? 0.9 : route.startsWith("/blog/") ? 0.7 : 0.5,
  }));
}
