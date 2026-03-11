import { ITask } from "@/type/type";

const baseUrl = "http://localhost:3001";

export const getAllTodos = async (): Promise<ITask[]> => {
  const res = await fetch(`${baseUrl}/task`, { cache: "no-store" });
  const todos = await res.json();
  return todos;
};

export const addTodo = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/task`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  const newTodo = await res.json();
  return newTodo;
};

export const edited = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/task/${todo.id}`, {
    method: "PUT",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({ task: todo.task }),
  });
  const newTodo = await res.json();
  return newTodo;
};

export const deleted = async (id: string): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/task/${id}`, {
    method: "DELETE",
  });
  const newTodo = await res.json();
  return newTodo;
};
