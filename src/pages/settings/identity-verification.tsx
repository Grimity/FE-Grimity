import SettingsShell from "@/components/Settings/SettingsShell/SettingsShell";
import IdentityVerificationInfo from "@/components/Settings/IdentityVerificationInfo/IdentityVerificationInfo";

export default function IdentityVerificationSettingsPage() {
  return (
    <SettingsShell section="account" metaTitle="설정 · 본인 인증 - 그리미티">
      <IdentityVerificationInfo />
    </SettingsShell>
  );
}
