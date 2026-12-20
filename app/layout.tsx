import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FreteLab: Calculadoras de Frete Grátis para Caminhoneiros",
    template: "%s | FreteLab",
  },
  description:
    "Calculadoras gratuitas para caminhoneiros: tabela de frete ANTT 2026, hora parada, custo por km, cubagem e pedágio. Calcule em segundos, sem cadastro.",
  metadataBase: new URL("https://fretelab.com.br"),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "FreteLab: Calculadoras de Frete Grátis",
    description: "Tabela ANTT 2026, hora parada, custo por km e mais calculadoras gratuitas para o transporte rodoviário.",
    url: "https://fretelab.com.br",
    siteName: "FreteLab",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FreteLab: Calculadoras de Frete Grátis",
    description: "Tabela ANTT 2026, hora parada, custo por km e mais calculadoras gratuitas para o transporte rodoviário.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-adsense-account" content="ca-pub-5289679295360370" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5289679295360370" crossOrigin="anonymous"></script>
        {/* AdSense ca-pub-5289679295360370 — preconnect para API externa e domínios de anúncios */}
        <link rel="preconnect" href="https://fipe.parallelum.com.br" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fipe.parallelum.com.br" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://fretelab.com.br/#organizacao",
                  name: "FreteLab",
                  url: "https://fretelab.com.br",
                  logo: "https://fretelab.com.br/logo-fretelab.svg",
                  email: "contatofretelab@gmail.com",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://fretelab.com.br/#site",
                  name: "FreteLab",
                  url: "https://fretelab.com.br",
                  inLanguage: "pt-BR",
                  publisher: { "@id": "https://fretelab.com.br/#organizacao" },
                },
              ],
            }),
          }}
        />

        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
