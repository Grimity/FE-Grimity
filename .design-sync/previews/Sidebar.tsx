import * as React from "react";
import { Sidebar } from "@grimity/gds-web";

const FRAME_CLASS = "ds-sidebar-frame";
const SIDEBAR_CLASS = "ds-sidebar-preview";
const MOBILE_HEADER_HEIGHT = 52;
const FRAME_CSS = `
.${FRAME_CLASS} .${SIDEBAR_CLASS} { height: 100%; }
@media (max-width: 767px) {
  .${FRAME_CLASS} .${SIDEBAR_CLASS} { height: calc(100% - ${MOBILE_HEADER_HEIGHT}px); }
}`;

const user = { username: "체리마루", avatarSrc: undefined };

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={FRAME_CLASS}
      style={{ position: "relative", transform: "translateZ(0)", height: 640, overflow: "hidden", display: "flex", background: "#fff" }}
    >
      <style>{FRAME_CSS}</style>
      {children}
    </div>
  );
}

function InteractiveSidebar(
  props: Pick<React.ComponentProps<typeof Sidebar>, "isLoggedIn" | "user" | "hasUnreadMessages">,
) {
  const [activeRoute, setActiveRoute] = React.useState("/");
  const [profileActiveItem, setProfileActiveItem] = React.useState<"liked" | "saved" | undefined>();
  return (
    <Frame>
      <Sidebar
        isOpen
        onClose={() => {}}
        onLoginClick={() => {}}
        onLogoutClick={() => {}}
        {...props}
        className={SIDEBAR_CLASS}
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        profileActiveItem={profileActiveItem}
        onProfileLikedClick={() => setProfileActiveItem((p) => (p === "liked" ? undefined : "liked"))}
        onProfileSavedClick={() => setProfileActiveItem((p) => (p === "saved" ? undefined : "saved"))}
      />
    </Frame>
  );
}

const guest = () => <InteractiveSidebar />;
const loggedIn = () => <InteractiveSidebar isLoggedIn user={user} />;

export const Desktop = guest;
export const DesktopLoggedIn = loggedIn;
export const DesktopUnreadDm = () => <InteractiveSidebar isLoggedIn user={user} hasUnreadMessages />;
export const Tablet = guest;
export const TabletLoggedIn = loggedIn;
export const MobileGuest = guest;
export const MobileLoggedIn = loggedIn;
