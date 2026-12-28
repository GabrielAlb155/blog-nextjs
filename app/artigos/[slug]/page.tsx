import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatarData, getArtigo, getArtigos } from "@/lib/artigos";

type Props = {
  params: Promise<{ slug: string }>;
};

// Slugs que não existem no JSON retornam 404
export const dynamicParams = false;

// SSG: gera uma página para cada artigo durante o build
export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({ slug: artigo.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await getArtigo(slug);

  if (!artigo) return { title: "Artigo não encontrado" };

  return {
    title: `${artigo.titulo} | Blog Next.js`,
    description: artigo.resumo,
  };
}

export default async function PaginaArtigo({ params }: Props) {
  const { slug } = await params;
  const artigo = await getArtigo(slug);

  if (!artigo) notFound();

  return (
    <article>
      <Link href="/">← Voltar</Link>
      <h1>{artigo.titulo}</h1>
      <p className="info">
        Por {artigo.autor} · <time dateTime={artigo.data}>{formatarData(artigo.data)}</time>
      </p>
      {artigo.conteudo.map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}
    </article>
  );
}