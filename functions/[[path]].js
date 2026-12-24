// Endereço sem idioma vai para /pt ou /en conforme o navegador.
// Só roda nos caminhos listados em public/_routes.json; o resto é arquivo estático.
export function onRequest({ request }) {
  const url = new URL(request.url);
  const aceito = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const lang = aceito.startsWith("pt") ? "pt" : "en";
  url.pathname = `/${lang}${url.pathname.replace(/\/$/, "")}`;
  return new Response(null, {
    status: 302,
    headers: { location: url.href, vary: "accept-language" },
  });
}
