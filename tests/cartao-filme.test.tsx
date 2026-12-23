import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { CartaoFilme } from "@/components/cartao-filme";
import { getFilme } from "@/lib/filmes";

it("exibe o filme e aponta para a página de detalhe", async () => {
  const filme = (await getFilme("cores-de-verao"))!;
  const html = renderToStaticMarkup(<CartaoFilme filme={filme} />);

  expect(html).toContain('href="/filmes/cores-de-verao"');
  expect(html).toContain("Cores de Verão");
  expect(html).toContain("10 anos");
});
