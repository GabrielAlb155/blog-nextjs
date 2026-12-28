"use client";

export default function BotaoTema() {
  function alternarTema() {
    const html = document.documentElement;
    const novoTema = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = novoTema;
    try {
      localStorage.setItem("tema", novoTema);
    } catch {}
  }

  return (
    <button className="botao-tema" onClick={alternarTema} aria-label="Alternar modo claro/escuro">
      🌓 Tema
    </button>
  );
}