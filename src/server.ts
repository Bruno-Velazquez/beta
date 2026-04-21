import { AppDataSource } from "./data-source";
import { createApp } from "./app";

const PORT = Number(process.env.PORT ?? 3000);

async function main() {
  await AppDataSource.initialize();

  const app = createApp();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API escuchando en http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Error iniciando servidor:", err);
  process.exit(1);
});

