import { readFile } from "node:fs/promises";
import path from "node:path";
import slugify from "slugify";

export type Artigo = {
  slug: string;
  titulo: string;
  autor: string;
  data: string;
  resumo: string;
  conteudo: string[];
};

export async function getArtigos(): Promise<Artigo[]> {
  const arquivo = path.join(process.cwd(), "data", "artigos.json");
  const artigos: Omit<Artigo, "slug">[] = JSON.parse(await readFile(arquivo, "utf-8"));

  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.titulo, { lower: true, strict: true, locale: "pt" }),
  }));
}

export async function getArtigo(slug: string) {
  const artigos = await getArtigos();
  return artigos.find((artigo) => artigo.slug === slug);
}

export function formatarData(data: string) {
  return new Date(data).toLocaleDateString("pt-BR", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}