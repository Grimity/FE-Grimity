import * as React from "react";
import { Gnb, IconButton, Icon } from "@grimity/gds-web";

const PC = { width: "100%", height: 60 };
const MOBILE = { width: 320, height: 52 };

function Bar({ size, children }: { size: { width: number | string; height: number }; children: React.ReactNode }) {
  return <div style={{ position: "relative", transform: "translateZ(0)", ...size }}>{children}</div>;
}

const threeButtonActions = () => [
  <IconButton key="0" icon={<Icon name="gallery" size={24} color="gray-bold" />} />,
  <IconButton key="1" icon={<Icon name="pen" size={24} color="gray-bold" />} />,
  <IconButton key="2" icon={<Icon name="trash-bin-trash" size={24} color="gray-bold" />} />,
];

const VARIANTS: Array<[string, typeof PC | typeof MOBILE, Record<string, unknown>]> = [
  ["PcMain", PC, { variant: "pc-main", hasNotification: true }],
  ["PcGuest", PC, { variant: "pc-guest" }],
  ["GuestMobile", MOBILE, { variant: "guest" }],
  ["GuestMenuMobile", MOBILE, { variant: "guest-menu" }],
  ["MainMobile", MOBILE, { variant: "main", hasNotification: true }],
  ["TwoDepMobile", MOBILE, { variant: "depth-2", title: "Title", hasNotification: false }],
  ["ThreeButtonMobile", MOBILE, { variant: "three-button", title: "three-button" }],
  ["Search", MOBILE, { variant: "search", searchValue: "Input filled", searchPlaceholder: "Input filled" }],
  ["TextButton", MOBILE, { variant: "text-button", title: "Title", rightLabel: "Label" }],
  ["Editor", MOBILE, { variant: "editor", title: "Title", rightLabel: "Label" }],
  ["DM", MOBILE, { variant: "dm", dmName: "호두마루", dmUsername: "@hodooo" }],
  ["ImageViewer", MOBILE, { variant: "image-viewer" }],
];

const render = (name: string) => {
  const [, size, props] = VARIANTS.find(([key]) => key === name)!;
  const extra = name === "ThreeButtonMobile" ? { rightActions: threeButtonActions() } : {};
  return () => (
    <Bar size={size}>
      <Gnb {...(props as any)} {...extra} />
    </Bar>
  );
};

export const PcMain = render("PcMain");
export const PcGuest = render("PcGuest");
export const GuestMobile = render("GuestMobile");
export const GuestMenuMobile = render("GuestMenuMobile");
export const MainMobile = render("MainMobile");
export const TwoDepMobile = render("TwoDepMobile");
export const ThreeButtonMobile = render("ThreeButtonMobile");
export const Search = render("Search");
export const TextButton = render("TextButton");
export const Editor = render("Editor");
export const DM = render("DM");
export const ImageViewer = render("ImageViewer");

export const AllVariants = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    {VARIANTS.map(([name]) => {
      const Story = render(name);
      return <Story key={name} />;
    })}
  </div>
);
