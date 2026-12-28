import Link from "next/link";
import { formatarData, getArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function Home() {
  const artigos = await getArtigos();

  return (
    <>
      <h1>Artigos</h1>
      <ul className="lista">
        {artigos.map((artigo) => (
          <li key={artigo.slug}>
            <Link href={`/artigos/${artigo.slug}`} className="card">
              <h2>{artigo.titulo}</h2>
              <p>{artigo.resumo}</p>
              <small>{artigo.autor} · {formatarData(artigo.data)}</small>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}