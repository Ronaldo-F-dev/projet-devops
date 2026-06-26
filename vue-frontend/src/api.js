const BASE = import.meta.env.VITE_API_BASE_URL;

export const getTasks = () =>
  fetch(`${BASE}/tasks`).then((r) => r.json());

export const createTask = (title) =>
  fetch(`${BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((r) => r.json());

export const updateTask = (id, data) =>
  fetch(`${BASE}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const deleteTask = (id) =>
  fetch(`${BASE}/tasks/${id}`, { method: "DELETE" });
