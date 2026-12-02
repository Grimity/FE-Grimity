import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import MonthCalendar from "./MonthCalendar";

const meta = {
  title: "Common/DatePicker/MonthCalendar",
  component: MonthCalendar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    selectedDate: new Date(2025, 5, 1),
    onSelect: fn(),
    onClose: fn(),
  },
  argTypes: {
    variant: { options: ["popover", "sheet"], control: { type: "radio" } },
  },
} satisfies Meta<typeof MonthCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Popover: Story = {
  args: { variant: "popover" },
};

export const Sheet: Story = {
  args: { variant: "sheet" },
  decorators: [
    (Story) => (
      <div style={{ width: 375 }}>
        <Story />
      </div>
    ),
  ],
};

export const FirstSelectableYear: Story = {
  args: { variant: "popover", selectedDate: new Date(2025, 2, 1) },
};
