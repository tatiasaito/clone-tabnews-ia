import { expect, inject, test } from "vitest";

const url = inject("url");

test("GET /api/v1/status retorna o estado do banco de dados", async () => {
  const resposta = await fetch(`${url}/api/v1/status`);
  expect(resposta.status).toBe(200);

  const corpo = await resposta.json();

  expect(new Date(corpo.updated_at).toISOString()).toBe(corpo.updated_at);
  expect(corpo.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    opened_connections: 1,
  });
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${url}/api/v1/status`);
});
