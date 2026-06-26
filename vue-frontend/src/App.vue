<template>
  <main>
    <h1>Tâches</h1>

    <form @submit.prevent="handleCreate">
      <input v-model="newTitle" placeholder="Nouvelle tâche..." required />
      <button type="submit">Ajouter</button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>

    <ul>
      <li v-for="task in tasks" :key="task.id">
        <input
          type="checkbox"
          :checked="task.done"
          @change="handleToggle(task)"
        />
        <span :class="{ done: task.done }">{{ task.title }}</span>
        <button @click="handleDelete(task.id)">Supprimer</button>
      </li>
    </ul>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getTasks, createTask, updateTask, deleteTask } from "./api";

const tasks = ref([]);
const newTitle = ref("");
const error = ref("");

onMounted(async () => {
  tasks.value = await getTasks();
});

async function handleCreate() {
  if (!newTitle.value.trim()) return;
  const task = await createTask(newTitle.value.trim());
  tasks.value.push(task);
  newTitle.value = "";
}

async function handleToggle(task) {
  const updated = await updateTask(task.id, { done: !task.done });
  const idx = tasks.value.findIndex((t) => t.id === task.id);
  tasks.value[idx] = updated;
}

async function handleDelete(id) {
  await deleteTask(id);
  tasks.value = tasks.value.filter((t) => t.id !== id);
}
</script>

<style>
body { font-family: sans-serif; max-width: 600px; margin: 2rem auto; padding: 0 1rem; }
form { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
input[type="text"], input:not([type]) { flex: 1; padding: 0.4rem; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0; border-bottom: 1px solid #eee; }
li span { flex: 1; }
.done { text-decoration: line-through; color: #999; }
.error { color: red; }
</style>
