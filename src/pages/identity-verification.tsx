import { useEffect, useRef } from "react";
import { useRouter } from "next/router";

import { useIdentityVerification } from "@/hooks/useIdentityVerification";

import AuthLayout from "@/components/Layout/AuthLayout/AuthLayout";
import Loader from "@/components/Layout/Loader/Loader";
import { InitialPageMeta } from "@/components/MetaData/MetaData";

import { serviceUrl } from "@/constants/serviceurl";

import {
  IDENTITY_VERIFICATION_CALLBACK_PATH,
  takePendingVerification,
} from "@/utils/identityVerification";

function IdentityVerificationCallback() {
  const router = useRouter();
  const { completeVerification, showVerificationError } = useIdentityVerification();
  const isHandledRef = useRef(false);

  useEffect(() => {
    if (!router.isReady || isHandledRef.current) return;
    isHandledRef.current = true;

    const handleResult = async () => {
      const pending = takePendingVerification();
      const { identityVerificationId, code } = router.query;
      const returnTo = pending?.returnTo ?? "/settings/account";

      try {
        if (!pending || code || pending.identityVerificationId !== identityVerificationId) {
          throw new Error("IDENTITY_VERIFICATION_FAILED");
        }
        await completeVerification(pending.identityVerificationId);
        await router.replace(returnTo);
      } catch (error) {
        await router.replace(returnTo);
        showVerificationError(error);
      }
    };

    void handleResult();
  }, [router, completeVerification, showVerificationError]);

  return <Loader />;
}

export default function IdentityVerificationPage() {
  return (
    <AuthLayout>
      <InitialPageMeta
        title="본인 인증 - 그리미티"
        url={`${serviceUrl}${IDENTITY_VERIFICATION_CALLBACK_PATH}`}
      />
      <IdentityVerificationCallback />
    </AuthLayout>
  );
}
