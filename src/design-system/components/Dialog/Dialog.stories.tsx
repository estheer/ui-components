import type { Meta, StoryObj } from "@storybook/react-vite";
import { Wrench } from "lucide-react";
import { Button } from "../Button";
import { Input } from "../Input";
import { Select } from "../Select";
import { Textarea } from "../Textarea";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

const meta = {
  title: "Overlays/Dialog",
  component: DialogContent,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    hideClose: { control: "boolean" },
  },
} satisfies Meta<typeof DialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/** El formulario "New work order" de las referencias. */
export const Form: Story = {
  args: { size: "md" },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>New work order</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader icon={<Wrench />}>
          <DialogTitle>New work order</DialogTitle>
          <DialogDescription>Describe the problem, the maintenance agent handles the rest.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Select
            label="Property and unit"
            placeholder="Choose a property"
            options={[
              { value: "riverside", label: "Riverside Commons · Unit 12C" },
              { value: "willow", label: "Willow Park · Unit 4A" },
            ]}
          />
          <ToggleGroup type="single" label="Priority" defaultValue="routine" fullWidth>
            <ToggleGroupItem value="emergency" icon={<span className="size-1.5 rounded-full bg-error" />}>
              Emergency
            </ToggleGroupItem>
            <ToggleGroupItem value="urgent" icon={<span className="size-1.5 rounded-full bg-warning" />}>
              Urgent
            </ToggleGroupItem>
            <ToggleGroupItem value="routine" icon={<span className="size-1.5 rounded-full bg-success" />}>
              Routine
            </ToggleGroupItem>
          </ToggleGroup>
          <Textarea
            label="What is happening?"
            placeholder="Describe the problem in plain words"
            showCount
            maxLength={500}
          />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Save as draft</Button>
          </DialogClose>
          <Button>Create work order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** Confirmación destructiva: tamaño `sm`, nombra lo que se elimina. */
export const Confirm: Story = {
  args: { size: "sm" },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Delete draft</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Delete this draft?</DialogTitle>
          <DialogDescription>
            “Leak under kitchen sink” will be removed. The agent has not contacted anyone yet.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Keep draft</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Delete draft</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** Con mucho contenido, solo el cuerpo hace scroll: título y acciones siguen a la vista. */
export const Scrollable: Story = {
  args: { size: "md" },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Message resident</Button>
      </DialogTrigger>
      <DialogContent {...args} className="h-[32rem]">
        <DialogHeader>
          <DialogTitle>Message Jordan Lee</DialogTitle>
          <DialogDescription>Jordan replies by text, usually within 10 minutes.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 12 }, (_, i) => (
            <p key={i} className="text-base">
              {i % 2 === 0
                ? "Agent: The vendor can come Thursday between 9 and 11 AM. Does that work?"
                : "Jordan: Thursday works. I will be home."}
            </p>
          ))}
        </DialogBody>
        <DialogFooter className="justify-stretch">
          <Input aria-label="Message" placeholder="Write a message" className="flex-1" />
          <Button>Send message</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
