const tasks = [];

function addTask(title) {
  if (!title || title.trim() === "") {
    console.log("❌ La tarea no puede estar vacía");
    return;
  }
  const task = { id: tasks.length + 1, title: title.trim(), done: false };
  tasks.push(task);
  console.log(`✅ Agregada: [${task.id}] ${task.title}`);
}

function listTasks() {
  if (tasks.length === 0) {
    console.log("📭 No hay tareas todavía");
    return;
  }
  console.log("\n📌 Tareas:");
  for (const t of tasks) {
    console.log(`${t.done ? "✅" : "⬜"} [${t.id}] ${t.title}`);
  }
  console.log("");
}

function markDone(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.log("❌ No existe una tarea con ese id");
    return;
  }
  task.done = true;
  console.log(`✅ Marcada como hecha: [${task.id}] ${task.title}`);
}

addTask("Aprender a usar VS Code");
addTask("Correr mi primer programa con Node");
listTasks();
markDone(1);
listTasks();
