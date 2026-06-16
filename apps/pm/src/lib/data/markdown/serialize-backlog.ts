import type { EstadoTarea } from "../types";
import {
  cleanInline,
  headerIndex,
  isSeparatorLine,
  isTableLine,
  splitCells,
} from "./tables";

export const ESTADO_EMOJI: Record<EstadoTarea, string> = {
  pendiente: "⬜",
  en_curso: "🟦",
  hecho: "✅",
  bloqueado: "⛔",
};

export interface SerializeResult {
  content: string;
  changed: boolean;
}

/**
 * Escritura QUIRÚRGICA: cambia el estado de UNA tarea en el contenido de BACKLOG.md.
 *
 * No regenera el archivo. Recorre líneas trackeando los headers de la tabla activa;
 * al hallar la fila cuyo ID coincide, reemplaza SOLO la celda de Estado (preservando
 * el resto de la fila y todo el archivo). Así el riesgo de romper formato es mínimo.
 */
export function updateBacklogContent(
  md: string,
  taskId: string,
  nuevoEstado: EstadoTarea,
): SerializeResult {
  const eol = md.includes("\r\n") ? "\r\n" : "\n";
  const lines = md.split(/\r?\n/);
  const targetId = taskId.trim().toUpperCase();
  const emoji = ESTADO_EMOJI[nuevoEstado];

  let idCol = -1;
  let estadoCol = -1;
  let changed = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // ¿Es una fila de header? (tabla seguida de separador)
    if (
      isTableLine(line) &&
      i + 1 < lines.length &&
      isSeparatorLine(lines[i + 1])
    ) {
      const headers = splitCells(line);
      idCol = headerIndex(headers, ["id"]);
      estadoCol = headerIndex(headers, ["estado"]);
      continue;
    }

    // Filas de datos de la tabla activa
    if (
      isTableLine(line) &&
      !isSeparatorLine(line) &&
      idCol >= 0 &&
      estadoCol >= 0
    ) {
      const cells = splitCells(line);
      const rowId = cleanInline(cells[idCol] ?? "").trim().toUpperCase();
      if (rowId === targetId) {
        // split por "|" preservando bordes para reconstruir con mínimo daño.
        const parts = line.split("|");
        // parts[0] es lo previo al primer "|" (normalmente vacío); la celda N → parts[N+1]
        const partIdx = estadoCol + 1;
        if (partIdx < parts.length) {
          parts[partIdx] = ` ${emoji} `;
          lines[i] = parts.join("|");
          changed = true;
        }
        break; // un ID es único; cortamos
      }
    }
  }

  return { content: lines.join(eol), changed };
}
