import type { Metadata } from "next";
import Link from "next/link";
import SEOBreadcrumb from "@/components/shared/SEOBreadcrumb";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com Alexandre Franco, autor do FreteLab: dúvidas sobre as calculadoras, correções de dados, sugestões de ferramentas e parcerias.",
  alternates: {
    canonical: "/contato",
  },
};

export default function Page() {
  return (
    <>
      <SEOBreadcrumb items={[{ name: "Contato", item: "/contato" }]} />
      <article className="min-h-screen bg-slate-50/50 py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-2xl border border-slate-200 shadow-sm prose prose-slate text-slate-600">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Contato</h1>
          <p className="text-lg leading-relaxed">
            O FreteLab é criado e mantido por mim, <strong>Alexandre Franco</strong>, entusiasta em Logística.
            Se você encontrou um erro em uma calculadora, quer sugerir uma ferramenta nova ou tem uma dúvida
            sobre os valores e métodos usados no site, escreva para:
          </p>
          <p className="text-xl font-bold">
            <a href="mailto:contatofretelab@gmail.com" className="text-primary hover:underline">
              contatofretelab@gmail.com
            </a>
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Correções e fontes</h2>
          <p>
            As calculadoras usam fontes oficiais, como a tabela de piso mínimo da ANTT e os boletins de
            valores de frete da CONAB, explicadas na página de{" "}
            <Link href="/metodologia" className="text-primary hover:underline">
              Fórmulas e Métodos
            </Link>
            . Se algum coeficiente, valor ou regra estiver desatualizado, me avise pelo e-mail acima indicando
            a página e a fonte correta: corrijo e atualizo a página.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Sobre o autor</h2>
          <p>
            Minha trajetória na logística e os motivos de ter criado o FreteLab estão na página{" "}
            <Link href="/autor" className="text-primary hover:underline">
              Autor
            </Link>
            . Para questões de privacidade e tratamento de dados, veja a{" "}
            <Link href="/politica-de-privacidade" className="text-primary hover:underline">
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
