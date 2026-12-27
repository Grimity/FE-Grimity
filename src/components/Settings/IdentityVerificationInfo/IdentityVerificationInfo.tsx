import { useEffect } from "react";
import { useRouter } from "next/router";

import { useMeGetMyIdentityVerification } from "@/api/generated/me/me";

import { useIdentityVerification } from "@/hooks/useIdentityVerification";

import Loader from "@/components/Layout/Loader/Loader";
import TextButton from "@/components/common/Button/TextButton/TextButton";

import { formattedDate } from "@/utils/formatDate";

import styles from "./IdentityVerificationInfo.module.scss";

export default function IdentityVerificationInfo() {
  const { replace } = useRouter();
  const { data, isLoading } = useMeGetMyIdentityVerification();
  const { openVerification } = useIdentityVerification();

  const isVerified = data?.isVerified ?? false;

  useEffect(() => {
    if (!isLoading && !isVerified) replace("/settings/account");
  }, [isLoading, isVerified, replace]);

  if (!data?.verifiedAt) return <Loader />;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>본인인증 정보</h1>
      <dl className={styles.list}>
        <div className={styles.item}>
          <dt className={styles.label}>인증날짜</dt>
          <dd className={styles.value}>{formattedDate(data.verifiedAt)}</dd>
        </div>
        <div className={styles.item}>
          <dt className={styles.label}>휴대폰 번호</dt>
          <dd className={styles.value}>{data.phoneNumber}</dd>
        </div>
      </dl>
      <TextButton
        variant="assistive"
        size="small"
        className={styles.editButton}
        onClick={() => openVerification()}
      >
        본인인증 정보 수정하기
      </TextButton>
    </div>
  );
}
