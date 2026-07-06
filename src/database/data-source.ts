import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../config/env";
import { Usuario } from "../entities/Usuario";

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: env.databasePath,

    synchronize: true,

    logging: true, //Exibe no terminal todos os comandos sql sendo executados.

    entities: [ Usuario ],

    migrations: [],

    subscribers: []
});
