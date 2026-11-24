import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./Stepper";

const steps = [
  { label: "Account details" },
  { label: "Shipping address" },
  { label: "Payment" },
  { label: "Review" },
  { label: "Confirmation" },
];

const meta = {
  title: "Navigation/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { steps, current: 2, onStepChange: () => {} },
  argTypes: {
    current: { control: { type: "number", min: 1 } },
    onStepChange: { action: "step changed" },
  },
  // Estado local para que las bolas sean navegables en el panel de controles.
  render: (args) => {
    const [current, setCurrent] = React.useState(args.current);
    React.useEffect(() => setCurrent(args.current), [args.current]);
    return (
      <div className="w-[26rem]">
        <Stepper
          {...args}
          current={current}
          onStepChange={(n) => {
            setCurrent(n);
            args.onStepChange?.(n);
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const FirstStep: Story = { args: { current: 1 } };

export const LastStep: Story = { args: { current: 5 } };

/** Sin `onStepChange` las bolas son solo indicador (no clicables). */
export const ReadOnly: Story = { args: { current: 3, onStepChange: undefined } };

/** Pocos pasos: la línea reparte el ancho disponible. */
export const ThreeSteps: Story = {
  args: {
    current: 2,
    steps: [{ label: "Draft" }, { label: "In review" }, { label: "Published" }],
  },
};

/** Con una fila de contexto debajo (patrón del curso EDA). */
export const WithContext: Story = {
  render: () => {
    const items = [
      { label: "Contar pasos, no segundos", badge: "CONCEPTO" },
      { label: "El coste crece con n", badge: "CONCEPTO" },
      { label: "El ritmo manda", badge: "EJEMPLO" },
      { label: "Lo que importa es el ritmo", badge: "RESUMEN" },
    ];
    const [current, setCurrent] = React.useState(3);
    const cur = items[current - 1]!;
    return (
      <div className="flex w-[26rem] flex-col gap-3">
        <Stepper steps={items} current={current} onStepChange={setCurrent} />
        <div className="flex items-baseline gap-2">
          <span className="text-2xs font-medium tracking-eyebrow text-primary uppercase">{cur.badge}</span>
          <span className="truncate text-sm text-muted-foreground">{cur.label}</span>
          <span className="tabular ml-auto shrink-0 text-2xs text-muted-foreground">
            {current} / {items.length}
          </span>
        </div>
      </div>
    );
  },
};
