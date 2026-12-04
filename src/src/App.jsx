import { useState, useEffect } from "react";
import { addTask, toggleTask, deleteTask, filterTasks } from "./tasks.js";

const STORAGE_KEY = "reactTaskList";

export default function App() {
  // useState: the tasks, the text in the input box, and the selected filter
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  });
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  // useEffect: runs every time "tasks" changes, and saves them in the browser
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleSubmit(event) {
    event.preventDefault();
    setTasks(addTask(tasks, text));
    setText("");
  }

  const visible = filterTasks(tasks, filter);
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main>
      <h1>Task List</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you need to do?"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {["all", "active", "done"].map((f) => (
          <button key={f} className={f === filter ? "selected" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <ul>
        {visible.map((task) => (
          <li key={task.id} className={task.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks(toggleTask(tasks, task.id))}
              />
              {task.text}
            </label>
            <button onClick={() => setTasks(deleteTask(tasks, task.id))}>Delete</button>
          </li>
        ))}
      </ul>

      <p>{remaining} task(s) left</p>
    </main>
  );
}
