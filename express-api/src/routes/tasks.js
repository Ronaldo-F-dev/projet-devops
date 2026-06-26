const { Router } = require("express");
const { Task } = require("../db");

const router = Router();

router.get("/health", (_, res) => res.json({ status: "ok" }));

router.get("/tasks", async (_, res) => {
  const tasks = await Task.findAll({ order: [["id", "ASC"]] });
  res.json(tasks);
});

router.post("/tasks", async (req, res) => {
  const { title, done } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });
  const task = await Task.create({ title, done: done ?? false });
  res.status(201).json(task);
});

router.get("/tasks/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.put("/tasks/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  const { title, done } = req.body;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  await task.save();
  res.json(task);
});

router.delete("/tasks/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  await task.destroy();
  res.status(204).send();
});

module.exports = router;
