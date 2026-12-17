// A tiny tool-using agent. It has the same shape as a real LLM agent loop:
//   1. decide which tool to call (here: rules; later: an LLM)
//   2. run the tool
//   3. return a result
// To make it "real", replace `decide()` with a call to an LLM API through a backend proxy.

export function safeCalc(expr) {
  // Only digits, operators, dots, spaces and parentheses are allowed.
  if (!/^[\d+\-*/().\s]+$/.test(expr)) throw new Error("Only numbers and + - * / ( ) are allowed.");
  const result = Function(`"use strict"; return (${expr})`)();
  if (!Number.isFinite(result)) throw new Error("Result is not a finite number.");
  return result;
}

export function createTools(state) {
  return {
    time: () => new Date().toLocaleTimeString(),
    calc: ({ expr }) => String(safeCalc(expr)),
    add_todo: ({ text }) => {
      state.todos.push(text);
      return `Added "${text}".`;
    },
    list_todos: () => (state.todos.length ? state.todos.join(", ") : "No todos yet."),
  };
}

export function decide(input) {
  const text = input.trim();
  if (/what time/i.test(text)) return { tool: "time", args: {} };
  let m = text.match(/^calc\s+(.+)$/i);
  if (m) return { tool: "calc", args: { expr: m[1] } };
  m = text.match(/^add todo\s+(.+)$/i);
  if (m) return { tool: "add_todo", args: { text: m[1] } };
  if (/^list todos?$/i.test(text)) return { tool: "list_todos", args: {} };
  return null;
}

export function runAgent(input, tools) {
  const step = decide(input);
  if (!step) return { reply: "I can't do that yet. Try the examples above." };
  try {
    return { tool: step.tool, reply: tools[step.tool](step.args) };
  } catch (err) {
    return { tool: step.tool, reply: `Error: ${err.message}` };
  }
}
