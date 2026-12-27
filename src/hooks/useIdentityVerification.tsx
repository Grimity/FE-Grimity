import { useState } from "react";
import { useRouter } from "next/router";
import { useQueryClient } from "@tanstack/react-query";

import { meVerifyIdentity } from "@/api/generated/me/me";
import { MY_INFO_QUERY_KEY } from "@/api/users/getMe";

import { useModal } from "@/hooks/useModal";
import { useToast } from "@/hooks/useToast";

import Alert from "@/components/common/PopUp/Alert/Alert";
import Backdrop from "@/components/common/PopUp/Backdrop/Backdrop";
import ConfirmDialog from "@/components/common/PopUp/ConfirmDialog/ConfirmDialog";

import {
  getVerificationErrorDescription,
  KAKAO_UNSUPPORTED_DESCRIPTION,
  requestIdentityVerification,
} from "@/utils/identityVerification";

interface OpenVerificationOptions {
  description?: string;
  onVerified?: () => void | Promise<void>;
}

export function useIdentityVerification() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { openModal } = useModal();
  const { showToast } = useToast();
  const [isVerifying, setIsVerifying] = useState(false);

  const showVerificationError = (error: unknown) => {
    openModal(
      (close) => (
        <Backdrop>
          <Alert
            variant="content"
            title="인증 오류"
            contentText={getVerificationErrorDescription(error)}
            primaryLabel="확인"
            onPrimary={close}
          />
        </Backdrop>
      ),
      undefined,
      { bare: true },
    );
  };

  const completeVerification = async (identityVerificationId: string) => {
    await meVerifyIdentity({ identityVerificationId });
    queryClient.removeQueries({ type: "inactive" });
    void queryClient.invalidateQueries();
    await queryClient.refetchQueries({ queryKey: MY_INFO_QUERY_KEY }, { cancelRefetch: false });
    showToast("본인 인증이 완료되었어요.", "success");
  };

  const startVerification = async (onVerified?: () => void | Promise<void>) => {
    setIsVerifying(true);
    try {
      const identityVerificationId = await requestIdentityVerification(router.asPath, () =>
        setIsVerifying(false),
      );
      if (!identityVerificationId) return;
      setIsVerifying(true);
      await completeVerification(identityVerificationId);
      await onVerified?.();
    } catch (error) {
      showVerificationError(error);
    } finally {
      setIsVerifying(false);
    }
  };

  const openVerification = ({
    description = "정보가 변경될 경우 다시 인증할 수 있어요.",
    onVerified,
  }: OpenVerificationOptions = {}) => {
    openModal(
      (close) => (
        <ConfirmDialog
          title="본인 인증을 진행하시겠어요?"
          description={`${description}\n${KAKAO_UNSUPPORTED_DESCRIPTION}`}
          showFullDescription
          confirmLabel="인증하기"
          cancelLabel="아니요"
          onConfirm={() => {
            void startVerification(onVerified);
          }}
          onClose={close}
        />
      ),
      undefined,
      { bare: true },
    );
  };

  return { openVerification, completeVerification, showVerificationError, isVerifying };
}
