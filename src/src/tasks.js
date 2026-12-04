// Pure functions for the task list. Each function returns a NEW array
// (React needs new arrays to notice that state changed).

export function addTask(tasks, text) {
  const clean = text.trim();
  if (clean === "") return tasks;
  return [...tasks, { id: Date.now() + Math.random(), text: clean, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === "active") return tasks.filter((t) => !t.done);
  if (filter === "done") return tasks.filter((t) => t.done);
  return tasks;
}
