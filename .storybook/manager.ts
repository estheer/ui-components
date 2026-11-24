import { addons } from "storybook/manager-api";

/**
 * El árbol de navegación arranca con las categorías colapsadas para que no haga scroll.
 * Storybook expande solo la categoría de la historia abierta.
 * Los ids son los títulos en minúsculas y con guiones (p. ej. "Data display" → "data-display").
 */
addons.setConfig({
  sidebar: {
    showRoots: true,
    collapsedRoots: ["actions", "forms", "data-display", "feedback", "navigation", "overlays", "examples"],
  },
});
