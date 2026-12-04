import { test } from "node:test";
import assert from "node:assert";
import { addTask, toggleTask, deleteTask, filterTasks } from "./tasks.js";

test("addTask adds a trimmed task and ignores empty text", () => {
  let tasks = addTask([], "  Learn React  ");
  assert.strictEqual(tasks.length, 1);
  assert.strictEqual(tasks[0].text, "Learn React");
  assert.strictEqual(tasks[0].done, false);
  assert.strictEqual(addTask(tasks, "   ").length, 1);
});

test("toggleTask flips done for one task only", () => {
  const tasks = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: false }];
  const result = toggleTask(tasks, 1);
  assert.strictEqual(result[0].done, true);
  assert.strictEqual(result[1].done, false);
  assert.strictEqual(tasks[0].done, false); // original is not changed
});

test("deleteTask removes by id", () => {
  const tasks = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: true }];
  assert.deepStrictEqual(deleteTask(tasks, 1).map((t) => t.id), [2]);
});

test("filterTasks filters by status", () => {
  const tasks = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: true }];
  assert.strictEqual(filterTasks(tasks, "all").length, 2);
  assert.strictEqual(filterTasks(tasks, "active").length, 1);
  assert.strictEqual(filterTasks(tasks, "done")[0].id, 2);
});
