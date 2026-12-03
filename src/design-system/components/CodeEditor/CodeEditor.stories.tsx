import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeEditor } from "./CodeEditor";
import { tokenizeC } from "../CodeBlock";

const C_SOURCE = `#include <stdio.h>

/* Suma los n primeros
   elementos del array. */
int suma(int a[], int n) {
  int total = 0;
  for (int i = 0; i < n; i++) total += a[i];
  return total;  // acumulado
}

int main(void) {
  int a[] = {5, 2, 9};
  printf("%d\\n", suma(a, 3));
  return 0;
}
`;

const meta = {
  title: "Forms/CodeEditor",
  component: CodeEditor,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: { value: "app" },
    docs: {
      description: {
        component:
          "Editor de código con resaltado: un textarea transparente sobre una capa coloreada. El textarea sigue siendo el control real, así que cursor, selección, deshacer y lectores de pantalla funcionan como siempre. El tabulador sangra, y Escape libera el foco para no atrapar el teclado.",
      },
    },
  },
  args: { value: C_SOURCE, tokenizeAll: tokenizeC, className: "h-80" },
} satisfies Meta<typeof CodeEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

function Controlled(args: React.ComponentProps<typeof CodeEditor>) {
  const [value, setValue] = React.useState(args.value);
  return <CodeEditor {...args} value={value} onChange={setValue} />;
}

export const Default: Story = { render: (args) => <Controlled {...args} /> };

export const WithLabel: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "main.c", helperText: "El tabulador sangra. Escape y luego tabulador sale del editor." },
};

/** Para revisar el código de otra persona sin poder tocarlo. */
export const ReadOnly: Story = {
  args: { readOnly: true, label: "Código del alumno" },
};

export const WithError: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "main.c", error: "No compila: falta un punto y coma en la línea 8." },
};

export const WithoutLineNumbers: Story = {
  render: (args) => <Controlled {...args} />,
  args: { hideLineNumbers: true },
};

/** Línea larga: las dos capas scrollean juntas porque no se ajusta el texto. */
export const LongLines: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    value:
      'int main(void) { printf("una linea deliberadamente larguisima para comprobar que la capa de color y el textarea scrollean a la vez\\n"); return 0; }\n',
  },
};
