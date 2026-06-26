"use client";

import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask, Task } from "../lib/api";

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const task = await createTask(newTitle.trim());
    setTasks((prev) => [...prev, task]);
    setNewTitle("");
  }

  async function handleToggle(task: Task) {
    const updated = await updateTask(task.id, { done: !task.done });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  async function handleDelete(id: number) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main>
      <h1>Tâches</h1>

      <form onSubmit={handleCreate} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nouvelle tâche..."
          required
          style={{ flex: 1, padding: "0.4rem" }}
        />
        <button type="submit">Ajouter</button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0", borderBottom: "1px solid #eee" }}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => handleToggle(task)}
            />
            <span style={{ flex: 1, textDecoration: task.done ? "line-through" : "none", color: task.done ? "#999" : "inherit" }}>
              {task.title}
            </span>
            <button onClick={() => handleDelete(task.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
