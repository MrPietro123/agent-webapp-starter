import { createTools, runAgent } from "./agent.js";

const state = { todos: [] };
const tools = createTools(state);

const log = document.getElementById("log");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const todoList = document.getElementById("todos");

// Injected at build time by CI (see deploy.yml); falls back to "local".
document.getElementById("build-info").textContent = import.meta.env.VITE_BUILD_SHA || "local";

function addLine(who, text) {
  const li = document.createElement("li");
  li.className = who;
  li.textContent = text;
  log.append(li);
}

function renderTodos() {
  todoList.replaceChildren();
  if (!state.todos.length) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "Nothing yet. Ask the agent to add one.";
    todoList.append(li);
    return;
  }
  for (const t of state.todos) {
    const li = document.createElement("li");
    li.textContent = t;
    todoList.append(li);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addLine("user", text);
  addLine("agent", runAgent(text, tools).reply);
  renderTodos();
  input.value = "";
});
