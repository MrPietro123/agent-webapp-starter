import { describe, it, expect } from "vitest";
import { createTools, runAgent, safeCalc } from "../src/agent.js";

describe("safeCalc", () => {
  it("evaluates arithmetic", () => expect(safeCalc("12 * (3 + 4)")).toBe(84));
  it("rejects code", () => expect(() => safeCalc("process.exit()")).toThrow());
});

describe("runAgent", () => {
  it("adds and lists todos", () => {
    const state = { todos: [] };
    const tools = createTools(state);
    runAgent("add todo buy milk", tools);
    expect(runAgent("list todos", tools).reply).toBe("buy milk");
  });
  it("handles unknown requests", () => {
    expect(runAgent("dance", createTools({ todos: [] })).reply).toMatch(/can't/);
  });
});
