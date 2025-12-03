// Podemos salvar os dados dentro de um arquivo físico, assim não vamos perder os novos dados.

import fs from "node:fs/promises";

// Lidando com caminhos no nodejs
// console.log(import.meta.url); // Mostra o caminho completo desde a raiz até a página atual
const databasePath = new URL("../db.json", import.meta.url);

// console.log(databasePath);

// { "users": [... array com todos os usuários] }
export class Database {
  #database = {}; // # se torna uma prop privada

  constructor() {
    fs.readFile(databasePath, "utf-8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();
      });
  }

  #persist() {
    // Persiste no banco de dados
    fs.writeFile(databasePath, JSON.stringify(this.#database));
  }

  // Utilizando search como parametro para realizar buscas por key e value, filtrando a lista do banco de dados
  select(table, search) {
    let data = this.#database[table] ?? [];

    if (search) {
      data = data.filter((row) => {
        return Object.entries(search).some(([key, value]) => {
          return row[key].toLowerCase().includes(value.toLowerCase());
        });
      });
    }

    return data;
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }

    this.#persist();

    return data;
  }

  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = { id, ...data };
      this.#persist();
    }
  }

  delete(table, id) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
      this.#persist();
    }
  }
}
