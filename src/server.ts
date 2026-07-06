import { env } from "./config/env";
import app from "./app";
import { AppDataSource } from "./database/data-source";

AppDataSource.initialize()
    .then(() => {
        console.log("Banco de dados conectado.");

        app.listen(env.port, () => {
            console.log(`Servidor rodando na porta ${env.port}`);
        });
    })
    .catch((error) => {
        console.error("Erro ao conectar ao banco:", error);
    });