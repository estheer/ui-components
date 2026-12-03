import * as React from "react";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy } from "../Field";
import { tokenizePseudocode, type CodeToken } from "../CodeBlock/tokenize";

const TOKEN_CLASS: Record<CodeToken["kind"], string> = {
  keyword: "text-code-keyword",
  op: "text-code-keyword",
  fn: "text-code-fn",
  type: "text-code-type",
  number: "text-code-number",
  string: "text-code-string",
  comment: "text-code-comment italic",
  preprocessor: "text-code-fn",
  punct: "text-code-punct",
  text: "text-code-text",
};

export interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  label?: string;
  helperText?: string;
  error?: string;
  /** Sin edición: se usa para revisar el código de otra persona. */
  readOnly?: boolean;
  /** Tokenizador de todas las líneas, para lo que abarca varias (bloques). */
  tokenizeAll?: (lines: readonly string[]) => CodeToken[][];
  /** Tokenizador por líneas, si al dialecto le basta. */
  tokenize?: (line: string) => CodeToken[];
  hideLineNumbers?: boolean;
  /** Espacios que inserta el tabulador. */
  tabSize?: number;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

/**
 * Editor de código con resaltado.
 *
 * ── Cómo está montado ───────────────────────────────────────────────────────
 *
 * Un `textarea` transparente encima de un `<pre>` coloreado, los dos con la
 * misma métrica. El `textarea` sigue siendo el control real —cursor, selección,
 * deshacer, pegar, lectores de pantalla— y el `<pre>` sólo pinta; va oculto a
 * la accesibilidad para que el texto no se anuncie dos veces.
 *
 * Es mucho menos que traer un editor completo, y aquí pesa: la página ya se
 * descarga un compilador entero, así que añadir otro bulto se nota.
 *
 * **No se ajusta el texto** (`white-space: pre` y scroll horizontal). El ajuste
 * automático es la causa clásica de que las dos capas dejen de cuadrar, porque
 * basta una diferencia mínima de ancho para que una parta la línea donde la
 * otra no. Los editores de código tampoco ajustan.
 */
export const CodeEditor = React.forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  (
    {
      value,
      onChange,
      label,
      helperText,
      error,
      readOnly = false,
      tokenizeAll,
      tokenize = tokenizePseudocode,
      hideLineNumbers = false,
      tabSize = 2,
      id,
      className,
      "aria-label": ariaLabel,
    },
    ref,
  ) => {
    const autoId = React.useId();
    const fieldId = id ?? autoId;

    const textareaRef = React.useRef<HTMLTextAreaElement>(null);
    React.useImperativeHandle(ref, () => textareaRef.current!, []);
    const highlightRef = React.useRef<HTMLPreElement>(null);
    const gutterRef = React.useRef<HTMLDivElement>(null);

    // Una línea vacía al final para que el cursor en la última tenga dónde ir.
    const lines = React.useMemo(() => value.split("\n"), [value]);

    const tokenized = React.useMemo(
      () => (tokenizeAll ? tokenizeAll(lines) : lines.map((line) => tokenize(line))),
      [lines, tokenize, tokenizeAll],
    );

    /** El `<pre>` y el margen siguen al `textarea`, que es el que scrollea. */
    const syncScroll = React.useCallback(() => {
      const source = textareaRef.current;
      if (!source) return;
      if (highlightRef.current) {
        highlightRef.current.scrollTop = source.scrollTop;
        highlightRef.current.scrollLeft = source.scrollLeft;
      }
      if (gutterRef.current) gutterRef.current.scrollTop = source.scrollTop;
    }, []);

    /**
     * El tabulador sangra en vez de cambiar de foco.
     *
     * Eso atraparía el teclado, así que Escape lo libera: tras pulsarlo, el
     * siguiente tabulador sale del editor. Es lo que hacen los editores que se
     * toman en serio la accesibilidad, y sin ello alguien que navegue con
     * teclado se queda encerrado aquí.
     */
    const escaped = React.useRef(false);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === "Escape") {
        escaped.current = true;
        return;
      }
      if (event.key !== "Tab" || escaped.current || readOnly) {
        escaped.current = false;
        return;
      }

      event.preventDefault();
      const area = event.currentTarget;
      const { selectionStart, selectionEnd } = area;
      const indent = " ".repeat(tabSize);
      const next =
        value.slice(0, selectionStart) + indent + value.slice(selectionEnd);
      onChange?.(next);
      // Colocar el cursor tras la sangría, una vez React haya pintado.
      requestAnimationFrame(() => {
        area.selectionStart = area.selectionEnd = selectionStart + indent.length;
      });
    };

    const shared =
      "m-0 whitespace-pre font-mono text-sm leading-relaxed [tab-size:2]";

    const body = (
      <div
        className={cn(
          "relative flex overflow-hidden rounded-lg bg-code-bg",
          "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
          error && "outline-2 outline-offset-2 outline-destructive",
          className,
        )}
      >
        {!hideLineNumbers && (
          <div
            ref={gutterRef}
            aria-hidden="true"
            className="shrink-0 overflow-hidden border-r border-white/10 bg-code-surface py-3 select-none"
          >
            {lines.map((_, index) => (
              <div
                key={index}
                className={cn(shared, "tabular px-2 text-right text-code-gutter")}
              >
                {index + 1}
              </div>
            ))}
          </div>
        )}

        <div className="relative min-w-0 flex-1">
          {/* La capa de color. Oculta a la accesibilidad: el texto ya lo
              anuncia el textarea, y repetirlo lo diría dos veces. */}
          <pre
            ref={highlightRef}
            aria-hidden="true"
            className={cn(
              shared,
              "pointer-events-none absolute inset-0 overflow-hidden px-3 py-3",
            )}
          >
            {tokenized.map((tokens, index) => (
              <div key={index}>
                {tokens.length === 0 ? "​" : null}
                {tokens.map((token, k) => (
                  <span key={k} className={TOKEN_CLASS[token.kind]}>
                    {token.value}
                  </span>
                ))}
              </div>
            ))}
          </pre>

          <textarea
            ref={textareaRef}
            id={fieldId}
            value={value}
            readOnly={readOnly}
            onChange={(event) => onChange?.(event.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            aria-label={ariaLabel ?? label}
            aria-invalid={error ? true : undefined}
            aria-describedby={getDescribedBy(fieldId, { helperText, error })}
            className={cn(
              shared,
              "relative block h-full w-full resize-none overflow-auto px-3 py-3",
              // Texto transparente sobre la capa de color; el cursor sí se ve.
              "bg-transparent text-transparent caret-code-text",
              "selection:bg-primary/40 focus:outline-none",
              "[scrollbar-color:rgb(255_255_255/0.2)_transparent] [scrollbar-width:thin]",
              readOnly && "cursor-default",
            )}
          />
        </div>
      </div>
    );

    if (!label && !helperText && !error) return body;

    return (
      <Field
        id={fieldId}
        {...(label === undefined ? {} : { label })}
        {...(helperText === undefined ? {} : { helperText })}
        {...(error === undefined ? {} : { error })}
        labelFor={fieldId}
      >
        {body}
      </Field>
    );
  },
);
CodeEditor.displayName = "CodeEditor";
