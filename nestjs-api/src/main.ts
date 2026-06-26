import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const port = process.env.PORT || 3002;
  await app.listen(port, "0.0.0.0");
  console.log(`nestjs-api running on port ${port}`);
}

bootstrap().catch((err) => {
  console.error("[FATAL] Impossible de démarrer l'application :", err.message);
  process.exit(1);
});
