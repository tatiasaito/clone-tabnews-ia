import Confete from "./confete";

async function obterTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await obterTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        {total === null
          ? "Não foi possível obter o total de conteúdos publicados."
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
      </p>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
