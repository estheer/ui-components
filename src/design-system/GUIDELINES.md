# Guía de diseño

Derivada de las capturas en `./references` (panel de mantenimiento inmobiliario asistido por agentes de IA). Los tokens viven en [`styles/tokens.css`](./styles/tokens.css).

## 1. Personalidad

1. **Calmado y técnico.** UI densa pero serena. Una sola familia de color (violeta); el color semántico se reserva para el estado.
2. **Suave y redondeado.** Superficies blancas flotando sobre un fondo lavanda. Pills para acciones, radios grandes para contenedores.
3. **IA como colaborador.** El agente tiene identidad propia (icono ✦, degradado índigo, fondo lavanda). Habla en claro y deja siempre la última palabra a la persona ("edit anything").

## 2. Principios

- **La jerarquía se construye con color y peso, no con tamaño.** La escala es compacta (10–26px) y solo usa pesos 400 y 500.
- **Una acción primaria por vista o modal.** El resto: `secondary` / `outline` / `ghost`.
- **Separar por contraste de superficie antes que por borde.** Cards blancas sobre `background`; el borde es opcional y siempre `border`.
- **El estado nunca depende solo del color.** Badges llevan texto; alertas, icono; errores, mensaje.
- **El agente propone, la persona decide.** Todo contenido generado es editable y está etiquetado ("Suggested by the agent").

## 3. Tokens: cuándo usar cada uno

| Necesidad | Token |
|---|---|
| Acción principal, enlaces, foco, progreso | `primary` (`-hover`, `-active`) |
| Fondo de chip del agente, hover de elementos neutros | `primary-subtle` |
| Selección activa en tabs/chips/segmented | `ink` |
| Sidebar y banner del agente | `indigo-deep` → `indigo-mid` |
| Fondo de app / tarjetas y modales | `background` / `surface` |
| Texto / texto secundario | `foreground` / `muted-foreground` |
| Borde decorativo / borde de control interactivo | `border` / `input-border` |
| Estados | `success`, `warning`, `error` (+ `-subtle` fondo, `-foreground` texto) |

**Radios:** `md` (12) inputs · `lg` (16) cards · `xl` (24) modales · `full` botones, chips y badges.
**Sombras:** `card` en cards · `pop` en modales/popovers · `raised` en pills elevados (segmented activo).
**Espaciado:** base 4px. Padding de card 16–20px; gap entre cards 16px.

## 4. Accesibilidad (WCAG AA)

- Los pares texto/fondo del sistema están verificados en la cabecera de `tokens.css`. No inventes combinaciones: usa los pares `*-subtle` + `*-foreground`.
- `placeholder` (#8A86A6) **no** cumple 4.5:1: úsalo solo para placeholders, nunca para información necesaria. El texto meta usa `muted-foreground`.
- Los controles de formulario usan `input-border` (3.4:1), por encima del mínimo de 3:1 para componentes de UI. La referencia usa bordes más pálidos; se oscureció a propósito.
- Foco visible siempre: anillo violeta de 2px con offset. No lo elimines.
- Todo botón icono necesita `aria-label`. Los iconos decorativos llevan `aria-hidden`.
- Objetivos táctiles: usa `size="md"` o `lg` en móvil (`sm` mide 32px).
- Se respeta `prefers-reduced-motion`.

## 5. UX Writing

**Idioma de la interfaz:** inglés, como en las referencias. Estos principios aplican igual si se localiza.

### Tono de voz
- **Claro, directo y humano.** Frases cortas, palabras de uso diario, sin jerga técnica.
- **Tranquilo.** Sin signos de exclamación, sin mayúsculas gritonas, sin culpar al usuario.
- **Orientado a la acción y al resultado:** di qué pasa a continuación.

### Botones
- Verbo + objeto, en *sentence case*: **Create work order**, **Message resident**, **Save as draft**.
- Evita "OK", "Submit", "Click here". Usa "See which", "View all" para navegación.
- Destructivos: nombra lo que se destruye: **Delete draft**, no "Delete".

### Errores
Estructura: *qué pasó* + *cómo arreglarlo*. Nunca solo un código.

| Evita | Prefiere |
|---|---|
| Invalid input | Enter a valid email, like name@example.com. |
| Error 500 | We couldn't book the vendor. Try another vendor or message the resident. |
| You forgot the unit | Choose a unit so the agent can find the right vendors. |

### Texto de ayuda y vacíos
- Helper: una frase que anticipa la duda. *"Routine means fixed within 7 days. The agent books the next free slot."*
- Estados vacíos: explican por qué está vacío y ofrecen la siguiente acción.
- Agente: primera persona del plural o neutra, en pasado para lo hecho ("Resolved 7 requests…") y futuro simple para lo planeado ("Book the best quote…").
- Números y fechas: cifras ("3 licensed plumbers"), moneda con símbolo ("$640"), horas "9:14 AM".

## 6. Do's & Don'ts

| ✅ Do | ❌ Don't |
|---|---|
| Usa `primary` para **una** acción principal por vista | Poner dos botones `primary` juntos |
| Usa `ink` para indicar selección activa en chips y tabs | Usar `ink` como botón de acción |
| Usa `Badge` con `dot` para prioridad y estado | Colorear texto suelto de rojo/verde/ámbar |
| Combina `*-subtle` con `*-foreground` | Usar `warning` (#E8A317) como color de texto |
| Mantén pills (`rounded-full`) en botones, chips y badges | Mezclar botones cuadrados con botones pill |
| Cards `rounded-lg` + `shadow-card` sobre `background` | Añadir sombra fuerte o borde grueso a una card |
| Muestra un mensaje de error bajo el campo con `role="alert"` | Indicar el error solo con borde rojo |
| Etiqueta el contenido del agente y permite editarlo | Presentar texto generado como definitivo |
| Usa `cn()` para extender clases de un componente | Pasar `style` con colores hardcodeados |
| Usa solo pesos 400 y 500 | Usar negritas (700+) o tamaños fuera de la escala |
| Usa tokens (`bg-primary`) | Usar HEX o colores arbitrarios (`bg-[#6d4ed6]`) |

## 7. Formularios y tablas

- **Etiqueta, ayuda y error** los gestiona `Field` (usado por `Textarea`, `Select` y `RadioGroup`; `Input` tiene la misma lógica propia). El error sustituye a la ayuda y lleva `role="alert"`.
- **Elige el control por el número de opciones:** 2 → `Switch` (efecto inmediato) o `Checkbox` (se envía con el formulario) · 2–5 y todas deben verse → `RadioGroup` · 6+ → `Select`.
- `Switch` aplica el cambio al instante; no lo uses para algo que requiera pulsar "Save".
- Checkbox o Switch **sin label visible** (celdas de tabla): `aria-label` obligatorio, con el nombre de la fila ("Select Leak under kitchen sink").
- **Tabla:** encabezados en `muted-foreground`, sin bandas alternas; el hover y la selección (`TableRow selected`) marcan la fila. Cifras con `tabular`, alineadas a la derecha. Pon siempre un `TableCaption` (visible o `sr-only`).
- Las tablas vacías explican por qué y ofrecen la siguiente acción (`TableEmpty`, story `Empty`).
- **Búsqueda en tablas:** `TableToolbar` + `SearchInput` sobre la tabla. El filtrado lo hace quien usa la tabla. Anuncia el recuento con `aria-live="polite"` ("Showing 3 of 6 work orders") y, si no hay resultados, usa `TableEmpty` con una acción "Clear search". `Escape` borra el texto.
- **Filtros por estado:** `Tabs` variante `chips` con contador. Rodea la tabla con un `TabsContent` para que `aria-controls` apunte a algo real.

## 7b. Dialog y Tabs

- **Dialog:** `DialogHeader` (título obligatorio, descripción recomendada) → `DialogBody` (único con scroll) → `DialogFooter`. Un solo `Button` primary, a la derecha. Radix atrapa el foco, cierra con `Escape` y devuelve el foco al disparador.
- Tamaños: `sm` confirmaciones, `md` formularios, `lg` contenido amplio. Las confirmaciones destructivas nombran lo que se elimina ("Delete draft") y ofrecen la salida contraria ("Keep draft").
- No anides diálogos. Si un formulario necesita otro paso, cambia el contenido del mismo diálogo.
- **Tabs `chips`:** filtros de una lista, la activa en `ink`. **Tabs `segmented`:** cambio entre vistas del mismo contenido. **No uses `Tabs` como selector de un campo de formulario** (p. ej. prioridad): para eso está `ToggleGroup`.
- **ToggleGroup:** mismo aspecto que Tabs, pero es un control de formulario. `type="single"` se comporta como radios (nunca queda sin selección una vez elegida una opción); `type="multiple"` con `variant="chips"` para varias categorías. Hasta 5 opciones cortas; con más, usa `Select`. Lleva `label` o `aria-label`.
- **Avatar:** `name` es obligatorio (nombre accesible e iniciales si no hay foto o falla). El agente de IA usa siempre `variant="agent"` (degradado índigo + ✦); no mezcles ese estilo con personas. `AvatarGroup` con `max` para pilas largas. Tamaños: `xs`/`sm` en tablas y listas densas, `md` por defecto, `lg`/`xl` en cabeceras de perfil.

## 7c. Tooltip y Progress

- **Tooltip:** texto corto que *complementa*, nunca información imprescindible ni controles (no se ve en táctil). Se abre con ratón y con foco de teclado; `Escape` lo cierra. En botones de solo icono, `aria-label` y tooltip dicen lo mismo. Un botón `disabled` no lo muestra: envuélvelo en un elemento enfocable y explica por qué está desactivado. Envuelve zonas con muchos tooltips en `TooltipProvider` para compartir el retardo.
- **Progress:** necesita siempre nombre (`label` visible o `aria-label`). El color (`primary` → `success` → `warning` → `error`) refuerza la urgencia pero **nunca la transmite solo**: añade `valueLabel` ("2h left"). Sin valor (`value={null}`) es indeterminado: úsalo solo si no puedes saber cuánto falta; con `prefers-reduced-motion` queda estático. Usa `size="sm"` dentro de tablas.

## 7d. DropdownMenu y Pagination

- **DropdownMenu** es para *acciones* ("Edit", "Delete") y filtros ligeros. Para elegir un valor de un formulario usa `Select`. Primer elemento más usado arriba; las acciones destructivas al final, tras un `DropdownMenuSeparator`, con `destructive` y el nombre del objeto ("Delete work order").
- Elige el tipo de elemento según el resultado: `DropdownMenuItem` ejecuta y cierra · `DropdownMenuRadioItem` filtro de una sola opción (el trigger muestra la opción activa) · `DropdownMenuCheckboxItem` opciones independientes (usa `onSelect={(e) => e.preventDefault()}` para que no se cierre al marcar).
- Un trigger de solo icono ("···") lleva `aria-label` con el nombre de la fila ("Actions for Leak under kitchen sink"). Radix gestiona flechas, `Escape`, tipeo para saltar y retorno de foco.
- **Pagination:** la página actual en `ink` con `aria-current="page"`. Muestra siempre primera y última página y "…" donde se omiten, con un número fijo de huecos para que no salte. Ponla en el pie de la card junto al recuento ("Showing 6–10 of 23") con `aria-live`. Usa `variant="compact"` en móvil. No la renderices con una sola página, salvo que el diseño lo pida.

## 7e. Popover y Sidebar

- **Popover** es para contenido propio anclado a un disparador: una explicación, un formulario corto. Para una lista de acciones usa `DropdownMenu`; para una frase, `Tooltip`; si necesita toda la atención o bloquea el resto, `Dialog`. Tiene `role="dialog"`: pasa siempre `aria-label` o `aria-labelledby`. Si no hay otra salida clara (botón "Cancel"/"Apply"), usa `showClose`. Un popover no abre otro popover.
- **Sidebar:** una por app, a la izquierda, ancho 256px. Estructura: `SidebarHeader` (espacio de trabajo) → `SidebarContent` (grupos con etiqueta) → `SidebarFooter` (estado del agente y cuenta). Los `SidebarItem` van siempre dentro de un `SidebarGroup`.
- Un único ítem activo (`active` → `aria-current="page"`). Etiquetas de ítem de una o dos palabras, en *sentence case*. Contador solo si hay algo pendiente de la persona: `primary` para aprobaciones, `warning` para riesgo, `plain` en ítems fijados.
- Con router, usa `asChild` con tu `Link` para que el ítem sea un enlace real; con `href`, un `<a>`; sin ninguno, un `<button>`.
- Sobre el fondo índigo no uses `primary` ni `border` (no contrastan): el sistema usa blanco con opacidad (`text-white/85`, `/70` para meta, `bg-white/10` para superficies) y foco blanco. Ese blanco con opacidad solo es válido dentro de `Sidebar`.
- Pendiente: versión colapsada (solo iconos) y cajón para móvil (la barra se oculta bajo `md`).

## 7f. Gráficas

- **Elige la forma por el trabajo del dato.** Un valor suelto → cifra o `Progress`, no una gráfica de una barra. Partes de un todo que se quieren comparar (≤ 6, valores cercanos) → lista de barras ordenadas (nombre, barra, cifra), **no donut**. Tendencia o comparación entre periodos → columnas o líneas.
- **Color:** `chart-1` (`#6D4ED6`) y `chart-2` (`#9C85E6`), en ese orden, sin reasignar por ranking. Validados con `validate_palette.js` (ΔE ≥ 15 y contraste ≥ 3:1 sobre `surface`). Una serie nominal usa siempre `chart-1`. Más de 2 series: valida la paleta ampliada antes de usarla. No se usan colores de estado (`success`, `warning`, `error`) como series.
- **Marcas:** columnas de máximo 24px, extremo de datos redondeado a 4px y base recta; 2px de `surface` entre segmentos; rejilla de 1px sólida con `border`; sin bordes alrededor de las marcas.
- **Etiquetas:** leyenda siempre con ≥ 2 series (los colores van en el cuadrito, el texto en `muted-foreground`); valor solo en el último punto o el extremo, nunca en todos.
- **Accesibilidad:** cada columna es un botón enfocable con `aria-label` completo y `Tooltip` (ratón y teclado); toda gráfica tiene una vista en tabla equivalente ("View as table").
- Las gráficas del sistema son de momento ejemplos (`examples/WeeklyRequestsChart.tsx`). No hay modo oscuro: las series se han validado solo contra `surface` claro.

## 8. Añadir componentes nuevos

1. Carpeta `components/Nombre/` con `Nombre.tsx`, `index.ts` y `Nombre.stories.tsx` (CSF3, `tags: ["autodocs"]`, `argTypes`).
   El `title` de la story lleva la categoría: `Actions/…`, `Forms/…`, `Data display/…`, `Feedback/…`, `Navigation/…` u `Overlays/…` (no `Components/…`). Si añades una categoría nueva, inclúyela en `storySort.order` (`.storybook/preview.ts`) y en `collapsedRoots` (`.storybook/manager.ts`, en minúsculas y con guiones).
2. Variantes con `cva`; fusiona `className` con `cn()`; `forwardRef` en elementos DOM.
3. Cubre `default`, `hover`, `focus-visible`, `active`, `disabled` (y `error` si aplica).
4. Interacción compleja (modal, select, tabs…): usa primitivas de Radix UI en vez de reimplementar foco y ARIA.
5. Exporta desde `src/design-system/index.ts`.
