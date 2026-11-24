import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Overview",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Swatch = { name: string; token: string; hex: string; note?: string };

const colorGroups: { title: string; swatches: Swatch[] }[] = [
  {
    title: "Primary",
    swatches: [
      { name: "primary", token: "bg-primary", hex: "#6D4ED6", note: "5.7:1 con blanco" },
      { name: "primary-hover", token: "bg-primary-hover", hex: "#5B3FC4" },
      { name: "primary-active", token: "bg-primary-active", hex: "#4A2FA0" },
      { name: "primary-subtle", token: "bg-primary-subtle", hex: "#EDE9FB" },
      { name: "primary-subtle-hover", token: "bg-primary-subtle-hover", hex: "#E4DEFA" },
      { name: "ink", token: "bg-ink", hex: "#14102E", note: "selección activa" },
      { name: "indigo-deep", token: "bg-indigo-deep", hex: "#2E1F6B", note: "sidebar / agente" },
    ],
  },
  {
    title: "Surfaces & borders",
    swatches: [
      { name: "background", token: "bg-background", hex: "#F4F2FC" },
      { name: "surface", token: "bg-surface", hex: "#FFFFFF" },
      { name: "surface-muted", token: "bg-surface-muted", hex: "#F8F7FD" },
      { name: "border", token: "bg-border", hex: "#E6E2F3" },
      { name: "input-border", token: "bg-input-border", hex: "#8C87A8", note: "3.4:1" },
    ],
  },
  {
    title: "Text",
    swatches: [
      { name: "foreground", token: "bg-foreground", hex: "#1B1535", note: "16.9:1" },
      { name: "muted-foreground", token: "bg-muted-foreground", hex: "#6B6788", note: "5.4:1" },
      { name: "placeholder", token: "bg-placeholder", hex: "#8A86A6", note: "solo placeholders" },
    ],
  },
  {
    title: "Status",
    swatches: [
      { name: "success", token: "bg-success", hex: "#16A34A" },
      { name: "success-subtle", token: "bg-success-subtle", hex: "#DCFCE7" },
      { name: "success-foreground", token: "bg-success-foreground", hex: "#15803D" },
      { name: "warning", token: "bg-warning", hex: "#E8A317" },
      { name: "warning-subtle", token: "bg-warning-subtle", hex: "#FEF3C7" },
      { name: "warning-foreground", token: "bg-warning-foreground", hex: "#8A5000" },
      { name: "error", token: "bg-error", hex: "#DC2626" },
      { name: "error-subtle", token: "bg-error-subtle", hex: "#FDE8E8" },
      { name: "error-foreground", token: "bg-error-foreground", hex: "#B91C1C" },
    ],
  },
];

const typeScale = [
  { token: "text-xl", spec: "26 / 32 · medium · tracking-tight", sample: "Maintenance", cls: "text-xl font-medium tracking-tight" },
  { token: "text-lg", spec: "18 / 24 · medium", sample: "New work order", cls: "text-lg font-medium" },
  { token: "text-base", spec: "13 / 20 · normal (cuerpo, celdas)", sample: "Leak under kitchen sink", cls: "text-base" },
  { token: "text-base font-medium", spec: "13 / 20 · medium (títulos de card)", sample: "Requests by category", cls: "text-base font-medium" },
  { token: "text-sm", spec: "12 / 18 · medium (labels)", sample: "Property and unit", cls: "text-sm font-medium" },
  { token: "text-xs", spec: "11 / 16 · normal (meta)", sample: "214 Elm St · 2 · 8 min ago", cls: "text-xs text-muted-foreground" },
  { token: "text-2xs eyebrow", spec: "10 / 14 · medium · MAYÚSCULAS · tracking-eyebrow", sample: "MAINTENANCE AGENT · THIS WEEK", cls: "text-2xs font-medium uppercase tracking-eyebrow text-muted-foreground" },
];

const radii = [
  ["rounded-sm", "8"],
  ["rounded-md", "12"],
  ["rounded-lg", "16"],
  ["rounded-xl", "24"],
  ["rounded-full", "pill"],
] as const;

const shadows = ["shadow-xs", "shadow-raised", "shadow-card", "shadow-pop"] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-medium">{title}</h2>
      {children}
    </section>
  );
}

function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex max-w-5xl flex-col gap-10 p-8">{children}</div>;
}

export const Colors: Story = {
  render: () => (
    <Page>
      {colorGroups.map((g) => (
        <Section key={g.title} title={g.title}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {g.swatches.map((s) => (
              <div key={s.name} className="overflow-hidden rounded-lg bg-surface shadow-card">
                <div className={`h-16 ${s.token} border-b border-border`} />
                <div className="p-3">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="tabular text-xs text-muted-foreground">{s.hex}</p>
                  {s.note && <p className="text-xs text-muted-foreground">{s.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </Page>
  ),
};

export const Typography: Story = {
  render: () => (
    <Page>
      <Section title="Escala tipográfica · Inter Variable">
        <div className="divide-y divide-border rounded-lg bg-surface shadow-card">
          {typeScale.map((t) => (
            <div key={t.token} className="grid gap-1 p-4 sm:grid-cols-[14rem_1fr] sm:items-baseline">
              <div>
                <p className="font-mono text-xs">{t.token}</p>
                <p className="text-xs text-muted-foreground">{t.spec}</p>
              </div>
              <p className={t.cls}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};

export const ShapeAndDepth: Story = {
  name: "Radii, shadows & spacing",
  render: () => (
    <Page>
      <Section title="Radios">
        <div className="flex flex-wrap gap-4">
          {radii.map(([cls, label]) => (
            <div key={cls} className="flex flex-col items-center gap-2">
              <div className={`h-16 w-24 border border-input-border bg-primary-subtle ${cls}`} />
              <p className="font-mono text-xs">{cls}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Sombras">
        <div className="flex flex-wrap gap-6 rounded-lg bg-background p-6">
          {shadows.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className={`h-20 w-32 rounded-lg bg-surface ${s}`} />
              <p className="font-mono text-xs">{s}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Espaciado (base 4px)">
        <div className="flex flex-col gap-2">
          {[1, 2, 3, 4, 5, 6, 8, 12].map((n) => (
            <div key={n} className="flex items-center gap-3">
              <p className="w-16 font-mono text-xs">{`p-${n}`}</p>
              <div className="h-3 rounded-full bg-primary" style={{ width: `calc(var(--spacing) * ${n})` }} />
              <p className="text-xs text-muted-foreground">{n * 4}px</p>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
