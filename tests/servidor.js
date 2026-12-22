import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

async function obterPortaLivre() {
  const servidor = createServer().listen(0);
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

// Sobe o build de produção antes dos testes e o desliga no final.
export default async function setup(project) {
  // O banco local é o mesmo do desenvolvimento.
  process.loadEnvFile(".env.development");

  const porta = await obterPortaLivre();
  const url = `http://localhost:${porta}`;

  // Executa o Next.js sem passar pelo npm, para o sinal chegar direto a ele.
  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(porta)],
    {
      stdio: ["ignore", "ignore", "inherit"],
      env: { ...process.env, NODE_ENV: "production" },
    },
  );
  const encerrado = once(servidor, "exit");

  async function desligar() {
    servidor.kill();
    await encerrado;
  }

  const limite = Date.now() + 30_000;
  while (servidor.exitCode === null && Date.now() < limite) {
    try {
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      project.provide("url", url);
      return desligar;
    } catch {
      await esperar(200);
    }
  }

  await desligar();
  throw new Error("O servidor do Next.js não iniciou.");
}
