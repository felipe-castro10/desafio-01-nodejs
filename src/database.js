

import { importCsv, writerCSV } from './utils/import-csv.js';
import fs from 'node:fs';





export class Database {

  #database = {};

  constructor() {

    this.#write()
  }



  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }
    importCsv(this.#database[table]);

    return data;
  }

  async #write() {
    const data = await writerCSV();
    if (Array.isArray(this.#database['tasks'])) {
      this.#database['tasks'].push(data);
    } else {
      this.#database['tasks'] = data;
    }
  }



  select(table, search) {

    let data = this.#database[table] ?? [];

    if (search) {
      data = data.filter(row => {
        return Object.entries(search).some(([key, value]) => {
          return row[key].toLowerCase().includes(value.toLowerCase());
        });
      });
    }


    return data;
  }

  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex(row => row.id === id);

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = { id, ...data };
    }
    importCsv(this.#database[table]);


  }

  getTaskId(table, id) {
    const task = this.#database[table].find(row => row.id === id);

    return task;
  }

  delete(table, id) {
    const rowIndex = this.#database[table].findIndex(row => row.id === id);

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
    }
    importCsv(this.#database[table]);
  }

  completeTask(table, id, completed_at) {
    const index = this.#database[table].findIndex(row => row.id === id);
    if (index !== -1) {
      if (this.#database[table][index].completed_at === completed_at) {
        this.#database[table][index].completed_at = "Pendente";
      } else {
        this.#database[table][index].completed_at = completed_at;
      }
    }

    importCsv(this.#database[table]);
  }

}