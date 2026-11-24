# Handoff: Design System `ui-components`

Documento de traspaso para continuar el trabajo en otro agente. Idioma de trabajo con la usuaria: español. Idioma del copy de la UI: inglés.

## 1. Objetivo original

La usuaria pidió actuar como Lead Product Designer y Principal Frontend Architect para construir un Design System completo a partir de las imágenes de `./references`.

**Stack obligatorio:**
- React + TypeScript con tipado estricto.
- Tailwind CSS v4, con tokens en `@theme`.
- `clsx` + `tailwind-merge` mediante `cn()`, y `class-variance-authority`.
- Radix UI cuando haga falta interacción compleja (o arquitectura estilo shadcn).
- Storybook con stories CSF3 por componente.

**Entregables pedidos:**
- Tokens en `src/design-system/styles/tokens.css`.
- Componentes `Button`, `Input`, `Card`, `Badge` y `Alert` en `src/design-system/components/[Componente]/`.
- Stories por componente, más una historia de Foundations (paleta y escala tipográfica).
- `src/design-system/GUIDELINES.md` con principios, UX Writing y Do's & Don'ts.

**Reglas de la usuaria:**
1. Mostrar primero solo el análisis visual y esperar confirmación.
2. Si las imágenes difieren, unificarlas y explicar la decisión.
3. Instalar o indicar las dependencias que falten.

La usuaria **ya confirmó** el análisis y las decisiones 1–6 (ver sección 3).

## 2. Qué muestran las referencias

Hay 5 imágenes en `references/image1.png` a `image5.png`.

> **Ignorar el fondo arcoíris** de las capturas: es el fondo de pantalla de donde se hicieron. No es parte de la UI objetivo.

Son pantallas de un panel de mantenimiento inmobiliario con agentes de IA (marca "Atrium"):
- **image1:** dashboard "Maintenance" con sidebar índigo, gráfica de barras pill, donut, tabs-chips, banner del agente y tabla de work orders.
- **image2 y image3:** modal "New work order" en dos estados (vacío y relleno, con foco en el textarea).
- **image4:** detalle de caso con timeline "Agent plan", lista de personas y tarjetas.
- **image5:** modal de chat "Message Jordan Lee".

**Personalidad:**
1. Calmado y técnico.
2. Suave y redondeado.
3. IA como colaborador (icono ✦, degradado índigo, "edit anything").

**Geometría:** botones, chips y badges son pill; cards de 16px, modales de 24px, inputs de 12px. Hay sombras muy difusas y violáceas, y un foco con anillo violeta más halo. Base de espaciado de 4px.

## 3. Decisiones de diseño acordadas

1. Primario violeta. El negro violáceo (`ink` `#14102E`) se usa solo para selección activa en chips y tabs, no para botones.
2. Primario oscurecido de `#7C5CE0` a **`#6D4ED6`** (5.7:1 con blanco) para cumplir WCAG AA.
3. El texto terciario `#9A97B3` no cumple AA. Queda un token `placeholder` `#8A86A6`, solo para placeholders. El meta-texto usa `muted-foreground` `#6B6788`.
4. Los botones `outline` y `secondary` mantienen el estilo pill blanco de las referencias. `ghost` y `destructive` son nuevos (no aparecen en las capturas).
5. Radios unificados en 5 tokens: `sm` 8, `md` 12, `lg` 16, `xl` 24, `full`.
6. `Badge` admite dos estilos, con punto de color y fondo tintado, o neutro. Se controla con el prop `dot`.

**Decisiones que tomé después y que la usuaria aún no ha revisado:**
- Borde de inputs oscurecido a `#8C87A8` (3.4:1) por WCAG 1.4.11. En las capturas los bordes son más pálidos, así que los inputs se ven más marcados.
- Variante `solid` en `Badge` y variante `agent` (degradado índigo) en `Alert`.
- Escala de texto de Tailwind sobrescrita: `text-base` = 13px, `text-sm` = 12, `text-xs` = 11, `text-2xs` = 10, `text-lg` = 18, `text-xl` = 26.
- Paleta por defecto de Tailwind eliminada con `--color-*: initial`. Solo existen los tokens del sistema (por ejemplo, `bg-red-500` no existe).

## 4. Estado actual de los archivos

Proyecto en `c:\Users\esther.perez\Documents\Proyectos\ui-components`. No es un repositorio git.

```
package.json            deps y scripts (dev, build, typecheck, storybook, build-storybook)
tsconfig.json           strict + noUncheckedIndexedAccess + noUnused*
vite.config.ts          plugins react + @tailwindcss/vite
.gitignore
.storybook/main.ts      stories ../src/**/*.stories.@(ts|tsx); addons docs + a11y
.storybook/preview.ts   importa tokens.css; fondos app/surface/sidebar
src/design-system/
  index.ts              barrel: cn + los 5 componentes
  lib/cn.ts
  styles/tokens.css     @import tailwindcss, fuente Inter, @theme, @layer base
  Foundations.stories.tsx   Colors / Typography / Radii, shadows & spacing
  GUIDELINES.md
  components/{Button,Input,Card,Badge,Alert}/
    <Nombre>.tsx, index.ts, <Nombre>.stories.tsx
```

**Detalles de componentes:**
- **Button:** `cva` con variantes `primary`, `secondary`, `outline`, `ghost`, `destructive` y tamaños `sm` (32px), `md` (36px), `lg` (44px). Tiene `asChild` con Radix Slot.
- **Input:** `label`, `helperText`, `error`, `size`. Usa `useId`, `aria-invalid` y `aria-describedby`; el error lleva `role="alert"`.
- **Card:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **Badge:** `neutral`, `primary`, `success`, `warning`, `error`, `solid`, más el prop `dot`.
- **Alert:** variantes `info`, `agent`, `success`, `warning`, `error`; props `title`, `onDismiss` y `action`. El rol es `alert` para error y warning, y `status` para el resto.

## 4b. Actualización (2026-11-17): segunda tanda de componentes

Node 24 y `node_modules` ya existen (ruta actual: `/home/estherperez/projects/ui-components`). `npm run typecheck` pasa y `storybook build` compila. **Aún no se ha revisado visualmente ninguna historia en el navegador.**

Añadidos (con stories y exportados desde `src/design-system/index.ts`):
- **Field** (interno): label + ayuda + error compartidos. `Input` no se ha migrado a él.
- **Textarea** (`showCount` + `maxLength` para "0 / 500"), **Select** (Radix, prop `options` con `icon` opcional), **Checkbox** (admite `indeterminate`), **RadioGroup** + **RadioGroupItem**, **Switch** (todos Radix).
- **Table**: `Table`, `TableHeader`, `TableBody`, `TableRow` (`selected`), `TableHead` (`sortable`, `sortDirection`, `onSort`), `TableCell`, `TableGroupRow`, `TableCaption`. Stories: Default, Grouped, SortableAndSelectable, Empty.
- Dependencias nuevas: `@radix-ui/react-select`, `-checkbox`, `-radio-group`, `-switch`.

Decisiones sin revisar de esta tanda: radio arbitrario `rounded-[6px]` en Checkbox (no hay token de 6px); track del Switch apagado usa `input-border` (3.4:1); `TableGroupRow` usa `bg-background`.

### Tercera tanda
- **Dialog** (Radix): `Dialog`, `DialogTrigger`, `DialogContent` (`size` sm/md/lg, `hideClose`), `DialogHeader` (`icon`), `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`. Stories: Form, Confirm, Scrollable. Sin animaciones de entrada/salida (Tailwind v4 no trae `animate-in`; haría falta `tw-animate-css` o keyframes propios).
- **Tabs** (Radix): `TabsList variant="chips" | "segmented"`, `TabsTrigger` con `count` e `icon`.
- **SearchInput**: pill con icono, botón de borrar y `Escape`; controlado o no.
- **Table**: nuevos `TableToolbar` y `TableEmpty`; story `WithSearch` (búsqueda + chips + sin resultados).
- Dependencias nuevas: `@radix-ui/react-dialog`, `@radix-ui/react-tabs`.
- Verificado: typecheck, `storybook build` y presencia de las clases Tailwind generadas. **No verificado en navegador**: el Chromium de Playwright de la máquina no arranca (faltan librerías del sistema, p. ej. `libnspr4`).

### Cuarta tanda
- **ToggleGroup** (Radix): `variant` `segmented` | `chips`, `type` `single` | `multiple`, `fullWidth`, `label`/`helperText`/`error`. En `single` no se puede deseleccionar (Radix lo permite por defecto; se intercepta en el wrapper). La story Form de Dialog usa ya la prioridad con ToggleGroup, como image2.
- **Avatar** (Radix): `name` obligatorio, `src` opcional, tamaños xs–xl, `variant` `person` | `agent` (✦). `AvatarGroup` con `max` y "+N".
- Dependencias nuevas: `@radix-ui/react-toggle-group`, `@radix-ui/react-avatar`.
- Mismo caveat: typecheck y `storybook build` OK, sin verificación visual en navegador.

### Quinta tanda
- **Tooltip** (Radix): API simple `<Tooltip content="…"><Button/></Tooltip>` (incluye su propio Provider; `TooltipProvider` exportado para compartir retardo). Estilo de la referencia: blanco, borde, `shadow-pop`, sin flecha.
- **Progress** (Radix): `variant` primary/success/warning/error, `size` sm/md/lg, `label`, `valueLabel`, indeterminado con `value={null}`. Se exige nombre accesible solo por documentación (una unión de tipos rompía la inferencia de Storybook); el addon a11y lo detecta.
- `tokens.css`: nuevo `--animate-progress-indeterminate` + `@keyframes` dentro de `@theme`.
- Dependencias nuevas: `@radix-ui/react-tooltip`, `@radix-ui/react-progress`.
- Mismo caveat: typecheck y `storybook build` OK, sin verificación visual.

### Sexta tanda
- **DropdownMenu** (Radix): `DropdownMenu`, `Trigger`, `Content`, `Item` (`icon`, `destructive`), `CheckboxItem`, `RadioGroup` + `RadioItem`, `Label`, `Separator`, `Group`. Sin submenús ni atajos de teclado visibles (no estaban en las referencias).
- **Pagination** (propio, sin Radix): `page`, `pageCount`, `onPageChange`, `siblingCount`, `variant` `full` | `compact`. La lógica del rango está en `getPageRange.ts` (verificada con 13 casos: 7 huecos fijos con 12 páginas, sin saltos).
- Dependencia nueva: `@radix-ui/react-dropdown-menu`.
- Mismo caveat: typecheck y `storybook build` OK, sin verificación visual en navegador.

### Séptima tanda
- **Popover** (Radix): `Popover`, `Trigger`, `Anchor`, `Close`, `Content` (`showClose`), `Title`, `Description`, `Footer`. Exige `aria-label`/`aria-labelledby` solo por documentación.
- **Sidebar** (propio + `@radix-ui/react-slot`): `Sidebar`, `SidebarHeader`, `SidebarWorkspace` (botón, apto como `DropdownMenuTrigger asChild`), `SidebarContent` (`<nav>`), `SidebarGroup` (`label`), `SidebarItem` (`icon`, `active`, `badge`, `badgeTone` neutral/primary/warning/plain, `href`, `asChild`), `SidebarFooter`. Stories: Default (réplica de image1, navegación interactiva), WorkspaceSwitcher, ItemStates, AsLink.
- Verificado además con renderizado en servidor (esbuild + `renderToStaticMarkup`) que `SidebarItem` genera `<a>`, `<button>` y el caso `asChild` (con `Slottable`) correctamente.
- Dependencia nueva: `@radix-ui/react-popover`.
- No hecho en Sidebar: modo colapsado (iconos + tooltips) ni cajón móvil (se podría construir con `Dialog`).
- Mismo caveat: sin verificación visual en navegador. Sin tests automáticos en el proyecto (no hay runner configurado).

Con esto quedan cubiertas todas las piezas que aparecen en `references/`.

### Octava tanda: página de integración y limpieza (2026-11-17)
- **`examples/MaintenanceDashboard.stories.tsx`** (`Examples/Maintenance dashboard`): reproduce `image1` solo con componentes del sistema (Sidebar, SearchInput, Dialog con formulario, Tabs `chips`, DropdownMenu radio, Alert `agent`, Table con grupos + Progress + Avatar + Badge, TableEmpty, búsqueda y filtros funcionales). Verificado con renderizado en servidor (contenido y nº de columnas/barras), no visualmente.
- **`examples/WeeklyRequestsChart.tsx`**: columnas apiladas (2 series), leyenda, tooltip por columna con foco de teclado, etiqueta solo en el último valor y vista en tabla. Hecha según el skill `dataviz`. **Candidata a componente** (`BarChart`).
- **Donut sustituido por lista de barras ordenadas** (`Progress`) en "Requests by category": son 5 valores cercanos y se quieren comparar; el skill desaconseja el donut para eso. Es una desviación consciente de `image1`; si se prefiere el donut, hay que construirlo.
- **Tokens nuevos** `chart-1` `#6D4ED6` y `chart-2` `#9C85E6`, validados con `validate_palette.js` (ΔE 15.6, contraste ≥ 3:1). Primera elección `#A590EC` descartada: contraste 2.69:1.
- **`examples/AppSidebar.tsx`**: la barra lateral completa, extraída de la story de Sidebar y reutilizada por el dashboard.
- **`Input` migrado a `Field`** (ya no duplica label/ayuda/error). Mismo comportamiento y mismas props.
- **git**: `git init -b main` hecho. **Sin ningún commit** (no se ha pedido). `.gitignore` ya excluye `node_modules`, `dist`, `storybook-static`.
- **`npm audit`**: 0 vulnerabilidades en dependencias de producción; 12 moderadas, todas de herramientas de desarrollo (Storybook 9.1.21 → `@vitest/mocker`, `glob`, `minimatch`). `npm audit fix` no puede resolverlas: exige **Storybook 10** (salto mayor). No aplicado; decisión pendiente.
- **Lo que la página reveló como candidato a componente:** `BarChart`, `MeterList` (lista de `Progress`), `IconTile` (recuadro con icono de la fila), cabecera de página (`PageHeader`). El `Alert` `agent` no replica exactamente el banner de la referencia (la referencia lleva un avatar con degradado y una etiqueta superior en mayúsculas, no un icono + título).
- No hay modo oscuro; la barra lateral no tiene versión móvil (el dashboard la oculta bajo `md`).

### Organización de Storybook
El árbol de navegación tenía ~25 entradas bajo `Components/` y hacía scroll. Ahora las stories se agrupan por categoría en el `title` (Foundations, Actions, Forms, Data display, Feedback, Navigation, Overlays), con orden fijado en `.storybook/preview.ts` (`storySort`) y las categorías colapsadas al cargar en `.storybook/manager.ts` (`collapsedRoots`). Storybook expande solo la categoría de la historia abierta. Verificado en el build (índice y bundle del manager), no visualmente.

## 5. (Histórico) Nada se había ejecutado

Node y npm **no están instalados** en la máquina de la usuaria. Por eso:
- No se ha ejecutado `npm install`, ni `tsc`, ni Storybook.
- Los componentes y stories se escribieron sin verificar. Puede haber errores de tipos o incompatibilidades de versión.
- Las versiones de `package.json` son las que se creían estables: Storybook 9, Tailwind 4.1, React 19, Vite 6, `lucide-react` ^0.511. No se confirmaron contra el registro de npm.

## 6. Próximos pasos sugeridos

1. Verificar que Node ≥ 20 está disponible (o pedir a la usuaria que lo instale). Después `npm install`.
2. Ejecutar `npm run typecheck` y corregir errores.
3. Ejecutar `npm run storybook` y revisar visualmente cada historia contra `references/`. Puntos a comprobar:
   - Que las clases dinámicas de Tailwind existan, sobre todo `bg-linear-to-r` en `Alert` y `outline-primary` en `Button`.
   - Que el reset de colores no rompa nada.
   - Que los bordes de input no resulten demasiado oscuros.
4. Confirmar con la usuaria las decisiones sin revisar de la sección 3.
5. Posibles ampliaciones (no pedidas aún): `Dialog` con Radix para los modales de las referencias, `Select`, `Tabs`/segmented control de prioridad, avatar, tabla.

## 7. Notas de estilo para el siguiente agente

- Responder en español, de forma concisa.
- No incluir datos personales de la usuaria en servicios externos.
- No hacer commit ni push salvo que lo pida (el directorio no es un repo git).
