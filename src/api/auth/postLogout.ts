import axiosInstance from "@/constants/baseurl";

/** 쿠키의 로그인을 끝낸다. 서버가 세션을 지우고 두 쿠키를 삭제한다. */
const postLogout = async () => {
  await axiosInstance.post("/auth/logout", undefined, { timeout: 10_000 });
};

export default postLogout;
