import { ReactNode } from "react";
import { useRouter } from "next/router";
import { v4 as uuidv4 } from "uuid";
import { useQueryClient } from "@tanstack/react-query";

import { useMyData } from "@/api/users/getMe";
import { deleteMe } from "@/api/users/deleteMe";

import { useNewModalStore } from "@/states/modalStore";

import { useLogout } from "@/hooks/useLogout";
import { useToast } from "@/hooks/useToast";
import { useIdentityVerification } from "@/hooks/useIdentityVerification";

import { endSession } from "@/utils/authSession";

import ListItem from "@/components/common/Cell/ListItem/ListItem";
import TextButton from "@/components/common/Button/TextButton/TextButton";
import NicknameEditModal from "@/components/Settings/NicknameEditModal/NicknameEditModal";
import ProfileUrlEditModal from "@/components/Settings/ProfileUrlEditModal/ProfileUrlEditModal";
import ConfirmDialog from "@/components/common/PopUp/ConfirmDialog/ConfirmDialog";

import styles from "./AccountSettings.module.scss";

export default function AccountSettings() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: myData } = useMyData();
  const openNewModal = useNewModalStore((s) => s.openModal);
  const logout = useLogout();
  const { showToast } = useToast();
  const { openVerification } = useIdentityVerification();

  const openBareModal = (render: (close: () => void) => ReactNode) => {
    openNewModal(uuidv4(), render, undefined, false, undefined, true);
  };

  const openNicknameEdit = () => openBareModal((close) => <NicknameEditModal onClose={close} />);
  const openUrlEdit = () => openBareModal((close) => <ProfileUrlEditModal onClose={close} />);

  const handleIdentityVerification = () => {
    if (myData?.isVerified) {
      router.push("/settings/identity-verification");
      return;
    }
    openVerification();
  };

  const handleWithdrawal = () => {
    openBareModal((close) => (
      <ConfirmDialog
        title="정말 탈퇴하시겠어요?"
        description="계정 복구는 어려워요."
        confirmLabel="탈퇴하기"
        onConfirm={async () => {
          try {
            await deleteMe();
            endSession(queryClient);
            showToast("회원 탈퇴 되었습니다.", "success");
            router.push("/");
          } catch (err) {
            showToast("탈퇴 중 오류가 발생했습니다.", "error");
            throw err;
          }
        }}
        onClose={close}
      />
    ));
  };

  return (
    <div className={styles.panel}>
      <div className={styles.list}>
        <ListItem
          type="rightIcon"
          text="닉네임"
          subText={myData?.name}
          onClick={openNicknameEdit}
        />
        <ListItem
          type="rightIcon"
          text="프로필 URL"
          subText={myData?.url}
          onClick={openUrlEdit}
        />
        <ListItem
          type="rightIcon"
          text="본인 인증"
          subText={myData?.isVerified ? "인증이 완료되었어요" : undefined}
          onClick={handleIdentityVerification}
        />
        <ListItem type="textLg" text="로그아웃" onClick={logout} />
      </div>

      <div className={styles.withdrawal}>
        <TextButton variant="assistive" size="small" onClick={handleWithdrawal}>
          탈퇴하기
        </TextButton>
      </div>
    </div>
  );
}
