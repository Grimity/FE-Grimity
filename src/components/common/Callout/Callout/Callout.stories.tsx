import type { Meta, StoryObj } from "@storybook/react";
import Callout from "./Callout";

const meta = {
  title: "Common/Callout",
  component: Callout,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "업로드한 그림은 검토 후 공개됩니다.",
  },
};

export const WithTitle: Story = {
  args: {
    title: "업로드 안내",
    children: "업로드한 그림은 검토 후 공개됩니다.",
  },
};

export const LongText: Story = {
  args: {
    title: "이용 안내",
    children:
      "다른 사람의 그림을 허락 없이 올리면 게시물이 삭제될 수 있습니다. 반복되면 계정 이용이 제한됩니다. 자세한 내용은 이용약관을 확인해 주세요.",
  },
};
