import { randomUUID } from "crypto";
import { Database } from "./database.js";
import { buildRoutePath } from "./utils/build-route-params.js";
import path from "path";

const database = new Database();

export const routes = [
  {
    method: 'POST',
    path: buildRoutePath('/tasks'),
    handler: (req, res) => {
      const { title, description } = req.body;

      if (title) {
        const task = ({
          id: randomUUID(),
          title,
          description,
          created_at: new Date().toISOString(),
          updated_at: null,
          completed_at: "Pendente",
        });

        database.insert('tasks', task);

        return res.writeHead(201).end();
      }
      else {
        return res.writeHead(404).end("Não foi possível criar a task. Por favor informa o titúlo");
      }

    }
  },
  {
    method: 'GET',
    path: buildRoutePath('/tasks'),
    handler: (req, res) => {
      const { search } = req.query;
      const tasks = database.select('tasks', search ? {
        title: search,
        description: search
      } : null);

      return res.end(JSON.stringify(tasks));
    }
  },
  {
    method: 'PUT',
    path: buildRoutePath('/tasks/:id'),
    handler: (req, res) => {
      const { id } = req.params;
      const { title, description } = req.body;

      const task = database.getTaskId('tasks', id);

      if (!task) {
        return res.writeHead(404).end("Task não encontrada!");
      }
      else {
        database.update('tasks', id, {
          title,
          description,
          updated_at: new Date().toISOString()
        });

        return res.writeHead(204).end("Task atualizada com sucesso!");
      }

    }
  },
  {
    method: "PATCH",
    path: buildRoutePath('/tasks/:id/complete'),
    handler: (req, res) => {
      const { id } = req.params;

      const task = database.getTaskId('tasks', id);

      if (!task) {
        return res.writeHead(404).end("Task não encontrada!");
      } else {
        database.completeTask('tasks', id, "Concluida"
        );
      }

      return res.writeHead(204).end("Status da tarefa alterada!");
    }
  },
  {
    method: "DELETE",
    path: buildRoutePath('/tasks/:id'),
    handler: (req, res) => {
      const { id } = req.params;

      const task = database.getTaskId('tasks', id);

      if (!task) {
        return res.writeHead(404).end("Task não encontrada!");
      } else {
        database.delete('tasks', id);
      }

      return res.writeHead(204).end("Task deletada com sucesso!");


    }
  }

];