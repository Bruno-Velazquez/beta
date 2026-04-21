import "reflect-metadata";
import { DataSource } from "typeorm";
import { Usuario } from "./entities/Usuario";

export const AppDataSource = new DataSource({
  type: "sqljs",
  location: "db.sqlite",
  autoSave: true,
  entities: [Usuario],
  synchronize: true,
  logging: false,
});

