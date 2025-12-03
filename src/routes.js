import { Database } from "./database.js";
import { randomUUID } from "node:crypto";
import { buildRoutePath } from "./utils/build-route-path.js";

const database = new Database();

// Route parametres, request body, query parametres
// Query params => parametros geralmente opcionais feito para paginação e filtragem

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/users"),
    handler: (req, res) => {
      const { search } = req.query;

      const users = database.select("users", search ? {
        name: search,
        email: search,
      } : null);

      return res.end(JSON.stringify(users)); // Converte o array de usuários em string JSON para envio na resposta HTTP. O res.end() só pode enviar texto (string) ou buffer, por isso é necessário serializar o objeto.
    },
  },
  {
    method: "POST",
    path: buildRoutePath("/users"),
    handler: (req, res) => {
      const { name, email } = req.body; // Request body => são as informações enviadas no corpo da requisição

      const user = {
        id: randomUUID(),
        name,
        email,
      };

      database.insert("users", user);

      return res
        .writeHead(201) // Sucesso ao criar um usuário
        .end();
    },
  },
  {
    method: "PUT",
    path: buildRoutePath("/users/:id"), // Atualizando um usuário específico, portanto utilizando Route params e id dinâmica para exclusão (usar : indica que a informação é dinâmica)
    handler: (req, res) => {
      const { id } = req.params;
      const { name, email } = req.body;

      database.update("users", id, {
        name,
        email,
      });

      return res.writeHead(204).end(); // 204 => Sucesso porém não há conteúdo para retornar nessa requisição
    },
  },
  {
    method: "DELETE",
    path: buildRoutePath("/users/:id"), // Route params => Parametros enviados na própria URL e são nomeados // Deletando um usuário específico, portanto utilizando Route params e id dinâmica para exclusão (usar : indica que a informação é dinâmica)
    handler: (req, res) => {
      const { id } = req.params;

      database.delete("users", id);

      return res.writeHead(204).end(); // 204 => Sucesso porém não há conteúdo para retornar nessa requisição
    },
  },
];
