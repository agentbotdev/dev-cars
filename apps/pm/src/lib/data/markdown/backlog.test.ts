import { describe, expect, it } from "vitest";
import { parseBacklogContent } from "./parse-backlog";
import { updateBacklogContent } from "./serialize-backlog";

const SAMPLE = [
  "# BACKLOG",
  "",
  "## 🧑 Tareas HUMANAS (Nacho / Sami)",
  "",
  "| ID | Tarea | Prioridad | Estado | Notas |",
  "|---|---|---|---|---|",
  "| H-01 | Conseguir **piloto** | 🔴 Alta | ⬜ | Define P-A |",
  "| H-03 | Crear Supabase | 🔴 Alta | ✅ | Bloquea infra |",
  "",
  "## 🤖 Épica: Infraestructura (Sprint 0)",
  "| ID | Tarea | Estado | Depende |",
  "|---|---|---|---|",
  "| A-10 | Bootstrap monorepo | 🟦 | H-03 |",
  "| A-11 | Supabase RLS | ⛔ | H-03 |",
  "",
  "## 🤖 Épica: PM App",
  "| ID | Tarea | Estado |",
  "|---|---|---|",
  "| A-40 | App de PM | ⬜ |",
  "",
].join("\n");

describe("parseBacklogContent", () => {
  const tasks = parseBacklogContent(SAMPLE);

  it("parsea todas las filas con ID válido", () => {
    expect(tasks).toHaveLength(5);
  });

  it("asigna el carril según la sección", () => {
    expect(tasks.find((t) => t.id === "H-01")?.carril).toBe("humana");
    expect(tasks.find((t) => t.id === "A-10")?.carril).toBe("agente");
  });

  it("mapea los emojis de estado", () => {
    expect(tasks.find((t) => t.id === "H-01")?.estado).toBe("pendiente");
    expect(tasks.find((t) => t.id === "H-03")?.estado).toBe("hecho");
    expect(tasks.find((t) => t.id === "A-10")?.estado).toBe("en_curso");
    expect(tasks.find((t) => t.id === "A-11")?.estado).toBe("bloqueado");
  });

  it("mapea prioridad y limpia markdown inline del título", () => {
    const h1 = tasks.find((t) => t.id === "H-01")!;
    expect(h1.prioridad).toBe("alta");
    expect(h1.titulo).toBe("Conseguir piloto");
  });

  it("extrae dependencias de la columna Depende", () => {
    expect(tasks.find((t) => t.id === "A-10")?.dependencias).toContain("H-03");
  });

  it("detecta la épica desde el heading", () => {
    expect(tasks.find((t) => t.id === "A-10")?.epica).toBe("Infraestructura");
    expect(tasks.find((t) => t.id === "A-40")?.epica).toBe("PM App");
  });
});

describe("updateBacklogContent (escritura quirúrgica)", () => {
  it("cambia el estado de la tarea target", () => {
    const { content, changed } = updateBacklogContent(SAMPLE, "A-40", "hecho");
    expect(changed).toBe(true);
    const tasks = parseBacklogContent(content);
    expect(tasks.find((t) => t.id === "A-40")?.estado).toBe("hecho");
  });

  it("preserva el resto del archivo: solo cambia 1 línea", () => {
    const { content } = updateBacklogContent(SAMPLE, "A-40", "hecho");
    const before = SAMPLE.split("\n");
    const after = content.split("\n");
    expect(after).toHaveLength(before.length);
    const diff = before.filter((l, i) => l !== after[i]);
    expect(diff).toHaveLength(1);
    expect(diff[0]).toContain("A-40");
  });

  it("no toca el estado de otras tareas", () => {
    const { content } = updateBacklogContent(SAMPLE, "A-40", "hecho");
    const tasks = parseBacklogContent(content);
    expect(tasks.find((t) => t.id === "H-01")?.estado).toBe("pendiente");
    expect(tasks.find((t) => t.id === "A-11")?.estado).toBe("bloqueado");
  });

  it("devuelve changed=false para un id inexistente", () => {
    const { changed } = updateBacklogContent(SAMPLE, "Z-99", "hecho");
    expect(changed).toBe(false);
  });

  it("round-trip estable (parse → serialize → parse)", () => {
    const { content } = updateBacklogContent(SAMPLE, "H-01", "en_curso");
    const tasks = parseBacklogContent(content);
    expect(tasks.find((t) => t.id === "H-01")?.estado).toBe("en_curso");
    expect(tasks).toHaveLength(5);
  });
});
