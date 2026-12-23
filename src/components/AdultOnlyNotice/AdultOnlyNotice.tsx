import { useRouter } from "next/router";

import { useMyData } from "@/api/users/getMe";

import { useAuthStore } from "@/states/authStore";

import { useIdentityVerification } from "@/hooks/useIdentityVerification";

import Empty from "@/components/common/Empty/Empty";

import styles from "./AdultOnlyNotice.module.scss";

export default function AdultOnlyNotice() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const { data: myData } = useMyData();
  const { openVerification } = useIdentityVerification();

  const getGuide = () => {
    if (!isLoggedIn) {
      return {
        content: "로그인하고 본인 인증을 하면 볼 수 있어요",
        buttonLabel: "로그인하기",
        onButtonClick: () => router.push(`/login?redirect=${encodeURIComponent(router.asPath)}`),
      };
    }
    if (myData?.isVerified) {
      return { content: "본인 인증한 생년월일 기준으로 아직 볼 수 없어요" };
    }
    return {
      content: "본인 인증을 하면 볼 수 있어요",
      buttonLabel: "본인 인증하기",
      onButtonClick: () => openVerification(),
    };
  };

  return (
    <div className={styles.notice}>
      <Empty
        iconName="illust-warning"
        title="19세 이상만 볼 수 있는 그림이에요"
        {...getGuide()}
      />
    </div>
  );
}
