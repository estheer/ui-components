import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardFooter } from "../Card";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../Table";
import { Pagination } from "./Pagination";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { page: 1, pageCount: 12, variant: "full", siblingCount: 1, disabled: false, onPageChange: () => {} },
  argTypes: {
    page: { control: { type: "number", min: 1 } },
    pageCount: { control: { type: "number", min: 1 } },
    variant: { control: "inline-radio", options: ["full", "compact"] },
    siblingCount: { control: { type: "number", min: 0, max: 3 } },
    disabled: { control: "boolean" },
    onPageChange: { action: "page changed" },
  },
  // Estado local para que la story sea navegable también en el panel de controles.
  render: (args) => {
    const [page, setPage] = React.useState(args.page);
    React.useEffect(() => setPage(args.page), [args.page]);
    return (
      <Pagination
        {...args}
        page={page}
        onPageChange={(next) => {
          setPage(next);
          args.onPageChange(next);
        }}
      />
    );
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Cerca del final se invierte la elipsis; el número de huecos se mantiene. */
export const MiddlePage: Story = { args: { page: 6 } };

export const FewPages: Story = { args: { pageCount: 4 } };

export const SinglePage: Story = { args: { pageCount: 1 } };

/** Para móvil o espacios estrechos. */
export const Compact: Story = { args: { variant: "compact", page: 2 } };

export const Disabled: Story = { args: { disabled: true, page: 3 } };

/** Con una tabla: el recuento y la paginación viven en el pie de la card. */
export const WithTable: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const pageSize = 5;
    const all = Array.from({ length: 23 }, (_, i) => ({
      id: i + 1,
      title: `Work order #${1040 + i}`,
      status: ["Vendor on the way", "Waiting on owner", "Scheduled Thu", "Waiting on resident"][i % 4] as string,
    }));
    const pageCount = Math.ceil(all.length / pageSize);
    const [page, setPage] = React.useState(1);
    const rows = all.slice((page - 1) * pageSize, page * pageSize);
    const from = (page - 1) * pageSize + 1;

    return (
      <Card className="w-[34rem] overflow-hidden">
        <Table>
          <TableCaption className="sr-only">Open work orders, page {page}</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Work order</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">{row.title}</TableCell>
                <TableCell>{row.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CardFooter>
          <span aria-live="polite">
            Showing {from}–{from + rows.length - 1} of {all.length} open work orders
          </span>
          <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
        </CardFooter>
      </Card>
    );
  },
};
