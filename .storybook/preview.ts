import type { Preview } from "@storybook/react-vite";
import "../src/design-system/styles/tokens.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    options: {
      storySort: {
        order: ["Foundations", "Actions", "Forms", "Data display", "Feedback", "Navigation", "Overlays", "Examples"],
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      options: {
        app: { name: "App", value: "#F4F2FC" },
        surface: { name: "Surface", value: "#FFFFFF" },
        sidebar: { name: "Sidebar", value: "#2E1F6B" },
        canvas: { name: "Canvas", value: "#F8F7FD" },
        code: { name: "Code", value: "#171233" },
      },
    },
  },
  initialGlobals: { backgrounds: { value: "app" } },
};

export default preview;
