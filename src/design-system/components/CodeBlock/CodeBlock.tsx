import * as React from "react";
import { cn } from "../../lib/cn";
import { tokenizePseudocode, type CodeToken } from "./tokenize";

const TOKEN_CLASS: Record<CodeToken["kind"], string> = {
  keyword: "text-code-keyword",
  op: "text-code-keyword",
  fn: "text-code-fn",
  number: "text-code-number",
  string: "text-code-string",
  comment: "text-code-comment italic",
  preprocessor: "text-code-fn",
  type: "text-code-type",
  punct: "text-code-punct",
  text: "text-code-text",
};

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Las líneas, con su sangría original. Se numeran desde `startLine`. */
  lines: readonly string[];
  /** Línea o líneas resaltadas, empezando en `startLine`. */
  highlight?: number | readonly number[];
  /** Primer número de línea. Por defecto 1. */
  startLine?: number;
  /** Cabecera opcional sobre el código. */
  title?: React.ReactNode;
  /** Pie opcional: complejidad, variables, lo que haga falta. */
  footer?: React.ReactNode;
  /** Oculta la columna de números. */
  hideLineNumbers?: boolean;
  /**
   * Lleva la línea resaltada a la vista al cambiar. Actívalo solo si el panel
   * tiene scroll propio; por defecto está activado.
   */
  followHighlight?: boolean;
  /** Tokenizador propio por líneas, para otro dialecto. */
  tokenize?: (line: string) => CodeToken[];
  /**
   * Tokenizador de todas las líneas a la vez. Tiene preferencia sobre
   * `tokenize`, y es el que hace falta cuando algo abarca varias líneas, como
   * los comentarios de bloque de C.
   */
  tokenizeAll?: (lines: readonly string[]) => CodeToken[][];
  /** Nombre accesible del bloque. */
  label?: string;
}

/**
 * Panel de código oscuro con números de línea y resaltado de la línea en curso.
 *
 * Pensado para acompañar a una animación paso a paso: el consumidor va pasando
 * `highlight` y el panel marca esa línea y la mantiene a la vista.
 *
 * Accesibilidad: la línea resaltada lleva `aria-current="step"`, y el bloque es
 * un `<ol>` para que un lector de pantalla pueda recorrer el algoritmo línea a
 * línea. El scroll automático respeta `prefers-reduced-motion` (salta en vez de
 * deslizarse) a través de `scroll-smooth motion-reduce:scroll-auto`.
 */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      className,
      lines,
      highlight,
      startLine = 1,
      title,
      footer,
      hideLineNumbers = false,
      followHighlight = true,
      tokenize = tokenizePseudocode,
      tokenizeAll,
      label = "Pseudocode",
      ...props
    },
    ref,
  ) => {
    const active = React.useMemo(() => {
      if (highlight === undefined) return new Set<number>();
      return new Set(typeof highlight === "number" ? [highlight] : highlight);
    }, [highlight]);

    // Se calcula una vez por cambio de contenido, no por línea en cada render.
    const tokenized = React.useMemo(
      () => (tokenizeAll ? tokenizeAll(lines) : lines.map((line) => tokenize(line))),
      [lines, tokenize, tokenizeAll],
    );

    const scrollRef = React.useRef<HTMLOListElement>(null);
    const activeRef = React.useRef<HTMLLIElement>(null);

    // `block: "nearest"` deja la línea quieta si ya se ve: evita que el panel
    // dé un salto en cada paso cuando el algoritmo cabe entero en pantalla.
    const firstActive = active.size ? Math.min(...active) : undefined;
    React.useEffect(() => {
      if (!followHighlight || firstActive === undefined) return;
      activeRef.current?.scrollIntoView({ block: "nearest" });
    }, [followHighlight, firstActive]);

    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-0 flex-col overflow-hidden rounded-lg bg-code-bg text-code-text",
          className,
        )}
        {...props}
      >
        {title !== undefined && (
          <div className="shrink-0 border-b border-white/10 px-4 py-2.5 text-2xs font-medium tracking-eyebrow text-code-gutter uppercase">
            {title}
          </div>
        )}

        <ol
          ref={scrollRef}
          aria-label={label}
          className={cn(
            "min-h-0 flex-1 overflow-y-auto py-2 font-mono text-sm leading-relaxed",
            "scroll-smooth motion-reduce:scroll-auto",
            "[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255/0.2)_transparent]",
          )}
        >
          {lines.map((line, i) => {
            const n = startLine + i;
            const isActive = active.has(n);
            return (
              <li
                key={n}
                ref={isActive && n === firstActive ? activeRef : undefined}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "flex gap-3 px-4 transition-colors duration-150",
                  isActive && "bg-code-line-active",
                )}
              >
                {!hideLineNumbers && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "tabular w-5 shrink-0 text-right select-none",
                      isActive ? "text-code-text" : "text-code-gutter",
                    )}
                  >
                    {n}
                  </span>
                )}
                <code className="whitespace-pre">
                  {/* Una línea vacía seguiría ocupando alto gracias a la ​. */}
                  {line.length === 0 ? "​" : null}
                  {(tokenized[i] ?? []).map((t, k) => (
                    <span key={k} className={TOKEN_CLASS[t.kind]}>
                      {t.value}
                    </span>
                  ))}
                </code>
              </li>
            );
          })}
        </ol>

        {footer !== undefined && (
          <div className="shrink-0 border-t border-white/10 px-4 py-3">{footer}</div>
        )}
      </div>
    );
  },
);
CodeBlock.displayName = "CodeBlock";
