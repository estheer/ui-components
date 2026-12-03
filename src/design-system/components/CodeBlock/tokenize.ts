/** Un trozo de línea con su categoría de color. */
export interface CodeToken {
  kind:
    | "keyword"
    | "op"
    | "fn"
    | "number"
    | "string"
    | "comment"
    | "preprocessor"
    | "type"
    | "punct"
    | "text";
  value: string;
}

/** Control de flujo y estructura. */
const KEYWORDS = new Set([
  "for", "foreach", "each", "to", "downto", "while", "repeat", "until", "do",
  "if", "else", "then", "elif", "end", "return", "stop", "break", "continue",
  "function", "procedure", "let", "set", "in", "of", "with", "where", "is",
]);

/** Operadores escritos con palabras. */
const WORD_OPS = new Set(["and", "or", "not", "mod", "div", "xor"]);

/** Operaciones sobre estructuras: se pintan como llamadas. */
const BUILTINS = new Set([
  "swap", "push", "pop", "peek", "top", "enqueue", "dequeue", "insert",
  "delete", "remove", "append", "visit", "mark", "sort", "merge", "partition",
  "heapify", "rotate", "union", "find", "min", "max", "length", "size",
  "parent", "left", "right", "next", "prev", "head", "tail", "root",
]);

const LITERALS = new Set(["true", "false", "null", "nil", "none", "infinity", "∞"]);

/**
 * Directivas del preprocesador de C.
 *
 * Importan porque `#` abre comentario en pseudocódigo pero es el preprocesador
 * en C, y pintar `#include <stdio.h>` como comentario le enseña algo falso a
 * quien está aprendiendo. Se distingue por la palabra que sigue al `#`.
 */
const DIRECTIVES = new Set([
  "include", "define", "undef", "if", "ifdef", "ifndef", "else", "elif",
  "endif", "pragma", "error", "warning", "line",
]);

/**
 * Tokeniza una línea de pseudocódigo en inglés.
 *
 * Es deliberadamente pequeño: el pseudocódigo que se enseña tiene una gramática
 * minúscula y conocida, así que un léxico a mano da control total sobre qué se
 * resalta y no añade ni dependencia ni paso asíncrono, a diferencia de un
 * resaltador completo. Para otro dialecto, pasa tu propia función a `CodeBlock`.
 */
export function tokenizePseudocode(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  const push = (kind: CodeToken["kind"], value: string) => {
    if (!value) return;
    const last = tokens[tokens.length - 1];
    // Fusiona tramos contiguos del mismo tipo para generar menos spans.
    if (last && last.kind === kind) last.value += value;
    else tokens.push({ kind, value });
  };

  while (i < line.length) {
    const rest = line.slice(i);

    // Directiva del preprocesador: `#` seguido de una directiva conocida.
    const directive = /^#\s*([a-z]+)/.exec(rest);
    if (directive && DIRECTIVES.has(directive[1]!)) {
      // La línea entera, incluido el `<stdio.h>`, que no es una comparación.
      push("preprocessor", rest);
      break;
    }

    // Comentario hasta el final de la línea. El `#` sigue valiendo para
    // pseudocódigo, donde sí es un comentario.
    const comment = /^(\/\/|#).*/.exec(rest);
    if (comment) {
      push("comment", comment[0]);
      break;
    }

    const str = /^"[^"]*"|^'[^']*'/.exec(rest);
    if (str) {
      push("string", str[0]);
      i += str[0].length;
      continue;
    }

    const num = /^\d+(\.\d+)?/.exec(rest);
    if (num) {
      push("number", num[0]);
      i += num[0].length;
      continue;
    }

    const word = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest);
    if (word) {
      const w = word[0];
      const lower = w.toLowerCase();
      // Una palabra seguida de "(" es una llamada, aunque no esté en la lista.
      const callsAhead = /^\s*\(/.test(rest.slice(w.length));
      if (KEYWORDS.has(lower)) push("keyword", w);
      else if (WORD_OPS.has(lower)) push("op", w);
      else if (LITERALS.has(lower)) push("number", w);
      else if (BUILTINS.has(lower) || callsAhead) push("fn", w);
      else push("text", w);
      i += w.length;
      continue;
    }

    const op = /^(<=|>=|!=|==|<-|->|\+\+|--|[=+\-*/<>≤≥≠←→])/.exec(rest);
    if (op) {
      push("op", op[0]);
      i += op[0].length;
      continue;
    }

    const punct = /^[[\](){},.;:]/.exec(rest);
    if (punct) {
      push("punct", punct[0]);
      i += punct[0].length;
      continue;
    }

    push("text", line[i]!);
    i += 1;
  }

  return tokens;
}
