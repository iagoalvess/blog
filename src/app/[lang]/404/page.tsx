import NotFound from "../not-found";

// vira /pt/404.html e /en/404.html, que o Cloudflare Pages mostra para endereço inexistente
export const metadata = { robots: { index: false } };

export default function Page() {
  return <NotFound />;
}
