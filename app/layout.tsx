import type { Metadata } from "next";
import Link from "next/link";
import BotaoTema from "@/components/BotaoTema";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Next.js",
  description: "Artigos sobre Next.js, React e desenvolvimento web.",
};

// Aplica o tema antes de a página aparecer, evitando "piscar" na tela
const scriptTema = `
  let tema;
  try { tema = localStorage.getItem("tema"); } catch (e) {}
  if (!tema) tema = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = tema;
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>
        <header className="topo">
          <Link href="/" className="logo">Blog Next.js</Link>
          <BotaoTema />
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}