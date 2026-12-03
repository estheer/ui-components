import type { CodeToken } from "./tokenize";

/**
 * Tokenizador de C.
 *
 * Separado del de pseudocódigo porque son lenguajes distintos y mezclarlos
 * empeora los dos: en pseudocódigo `#` abre un comentario y en C es el
 * preprocesador, y C tiene tipos, literales de carácter y comentarios de bloque
 * que el otro no necesita.
 *
 * Recibe **todas las líneas de golpe**, no una a una, porque `/* … *\/` puede
 * abarcar varias y un tokenizador por líneas pintaría bien la primera y mal las
 * siguientes. Ese estado es la única razón de la forma de esta función.
 */

/** Control de flujo y estructura. Se pintan distinto de los tipos. */
const KEYWORDS = new Set([
  "if", "else", "for", "while", "do", "switch", "case", "default", "break",
  "continue", "return", "goto", "sizeof", "typedef", "struct", "union", "enum",
  "static", "extern", "const", "volatile", "register", "inline", "restrict",
  "auto", "_Bool", "typeof",
]);

/** Tipos básicos. Tener su propio color es lo que hace que parezca un IDE. */
const TYPES = new Set([
  "int", "char", "float", "double", "void", "long", "short", "signed",
  "unsigned", "size_t", "ssize_t", "bool", "FILE", "uint8_t", "uint16_t",
  "uint32_t", "uint64_t", "int8_t", "int16_t", "int32_t", "int64_t",
]);

const LITERALS = new Set(["NULL", "true", "false", "EOF", "stdin", "stdout", "stderr"]);

const DIRECTIVES = new Set([
  "include", "define", "undef", "if", "ifdef", "ifndef", "else", "elif",
  "endif", "pragma", "error", "warning", "line",
]);

/** Tokeniza un conjunto de líneas, arrastrando el estado de bloque. */
export function tokenizeC(lines: readonly string[]): CodeToken[][] {
  let inBlockComment = false;
  return lines.map((line) => tokenizeLine(line, () => inBlockComment, (v) => (inBlockComment = v)));
}

function tokenizeLine(
  line: string,
  getInBlock: () => boolean,
  setInBlock: (value: boolean) => void,
): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  const push = (kind: CodeToken["kind"], value: string) => {
    if (!value) return;
    const last = tokens[tokens.length - 1];
    if (last && last.kind === kind) last.value += value;
    else tokens.push({ kind, value });
  };

  // Si veníamos dentro de un comentario de bloque, se busca dónde cierra.
  if (getInBlock()) {
    const end = line.indexOf("*/");
    if (end === -1) {
      push("comment", line);
      return tokens;
    }
    push("comment", line.slice(0, end + 2));
    setInBlock(false);
    i = end + 2;
  }

  // Directiva del preprocesador: toda la línea, incluido el <stdio.h>, que no
  // es una comparación.
  const directive = /^\s*#\s*([a-z]+)/.exec(line.slice(i));
  if (i === 0 && directive && DIRECTIVES.has(directive[1]!)) {
    push("preprocessor", line);
    return tokens;
  }

  while (i < line.length) {
    const rest = line.slice(i);

    const blockStart = /^\/\*/.exec(rest);
    if (blockStart) {
      const end = rest.indexOf("*/", 2);
      if (end === -1) {
        push("comment", rest);
        setInBlock(true);
        return tokens;
      }
      push("comment", rest.slice(0, end + 2));
      i += end + 2;
      continue;
    }

    if (rest.startsWith("//")) {
      push("comment", rest);
      break;
    }

    // Cadenas y caracteres, con escapes: `"a\"b"` es una sola cadena.
    const quoted = /^"(\\.|[^"\\])*"?|^'(\\.|[^'\\])*'?/.exec(rest);
    if (quoted) {
      push("string", quoted[0]);
      i += quoted[0].length;
      continue;
    }

    // Números: hexadecimal, decimal, con sufijos y exponente.
    const num = /^0[xX][0-9a-fA-F]+[uUlL]*|^\d+(\.\d+)?([eE][+-]?\d+)?[uUlLfF]*/.exec(rest);
    if (num) {
      push("number", num[0]);
      i += num[0].length;
      continue;
    }

    const word = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest);
    if (word) {
      const w = word[0];
      // Una palabra seguida de "(" es una llamada, salvo que sea una
      // palabra clave: `if (…)` no es invocar nada.
      const callsAhead = /^\s*\(/.test(rest.slice(w.length));
      if (KEYWORDS.has(w)) push("keyword", w);
      else if (TYPES.has(w)) push("type", w);
      else if (LITERALS.has(w)) push("number", w);
      else if (callsAhead) push("fn", w);
      else push("text", w);
      i += w.length;
      continue;
    }

    const op = /^(<<=|>>=|\.\.\.|->|\+\+|--|<<|>>|<=|>=|==|!=|&&|\|\||[+\-*/%]=|[=+\-*/%<>!&|^~?:])/.exec(rest);
    if (op) {
      push("op", op[0]);
      i += op[0].length;
      continue;
    }

    const punct = /^[[\](){},.;]/.exec(rest);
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
