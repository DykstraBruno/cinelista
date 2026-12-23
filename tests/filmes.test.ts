import { describe, expect, it } from "vitest";
import {
  corClassificacao,
  formatarDuracao,
  getFilme,
  getFilmes,
  getFilmesPorStatus,
  rotuloClassificacao,
} from "@/lib/filmes";

describe("catálogo", () => {
  it("lista os filmes em ordem de estreia", async () => {
    const datas = (await getFilmes()).map((filme) => filme.dataEstreia);

    expect(datas.length).toBeGreaterThan(0);
    expect(datas).toEqual([...datas].sort());
  });

  it("não repete slugs", async () => {
    const slugs = (await getFilmes()).map((filme) => filme.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(["em-cartaz", "em-breve"] as const)(
    "filtra filmes com status %s",
    async (status) => {
      const filmes = await getFilmesPorStatus(status);

      expect(filmes.length).toBeGreaterThan(0);
      expect(filmes.every((filme) => filme.status === status)).toBe(true);
    },
  );

  it("busca um filme pelo slug", async () => {
    const filme = await getFilme("horizonte-de-eventos");

    expect(filme?.titulo).toBe("Horizonte de Eventos");
  });

  it("retorna undefined para slug inexistente", async () => {
    expect(await getFilme("nao-existe")).toBeUndefined();
  });
});

describe("formatadores", () => {
  it.each([
    [142, "2h 22min"],
    [60, "1h 0min"],
    [45, "45min"],
  ])("formata %i minutos como %s", (minutos, esperado) => {
    expect(formatarDuracao(minutos)).toBe(esperado);
  });

  it("rotula a classificação indicativa", () => {
    expect(rotuloClassificacao("L")).toBe("Livre");
    expect(rotuloClassificacao("14")).toBe("14 anos");
  });

  it("usa cor neutra para classificação desconhecida", () => {
    expect(corClassificacao("L")).toBe("#1b873f");
    expect(corClassificacao("99")).toBe("#4b5563");
  });
});
