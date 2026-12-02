import { action } from "@storybook/addon-actions";
import type { Meta, StoryObj } from "@storybook/react";
import ConfirmDialog from "./ConfirmDialog";

const meta = {
  title: "Common/PopUp/ConfirmDialog",
  component: ConfirmDialog,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  args: {
    onConfirm: action("confirm"),
    onClose: action("close"),
  },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithDescription: Story = {
  args: {
    title: "정말 탈퇴하시겠어요?",
    description: "계정 복구는 어려워요.",
    confirmLabel: "탈퇴하기",
  },
};

export const TitleOnly: Story = {
  args: {
    title: "글을 정말 삭제하시겠어요?",
    confirmLabel: "삭제하기",
  },
};

export const CustomCancelLabel: Story = {
  args: {
    title: "수정을 취소하고 나가시겠어요?",
    description: "변경사항이 저장되지 않습니다",
    confirmLabel: "나가기",
    cancelLabel: "계속 수정",
  },
};
