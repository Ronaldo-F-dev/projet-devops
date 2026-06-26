import "reflect-metadata";
import { DataSource } from "typeorm";
import { Task } from "./tasks/task.entity";

const dataSource = new DataSource({
  type: "postgres",
  url:
    process.env.DATABASE_URL ||
    "postgresql://nestjs_api:CHANGE_ME@127.0.0.1:5432/nestjs_api",
  entities: [Task],
  synchronize: false,
  migrations: [],
});

dataSource
  .initialize()
  .then(async () => {
    await dataSource.synchronize();
    console.log("Migration NestJS terminée — tables créées.");
    await dataSource.destroy();
    process.exit(0);
  })
  .catch((err) => {
    console.error("[FATAL] Échec de la migration :", err.message);
    process.exit(1);
  });
