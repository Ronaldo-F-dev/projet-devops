const BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export type Task = { id: number; title: string; done: boolean };

export const getTasks = (): Promise<Task[]> =>
  fetch(`${BASE}/tasks`).then((r) => r.json());

export const createTask = (title: string): Promise<Task> =>
  fetch(`${BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((r) => r.json());

export const updateTask = (id: number, data: Partial<Task>): Promise<Task> =>
  fetch(`${BASE}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const deleteTask = (id: number): Promise<void> =>
  fetch(`${BASE}/tasks/${id}`, { method: "DELETE" }).then(() => undefined);
