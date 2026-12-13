/**
 * 그리미티 보드(board.grimity.com)와 로그인을 공유하는 쿠키(grimity_session)를 주고받을지 정한다.
 *
 * 서버는 허용한 주소(AUTH_ALLOWED_ORIGINS, 기본 www·board·grimity.com)에만 쿠키 응답을 허락하고,
 * 다른 주소에는 `Access-Control-Allow-Origin: *`로 답한다. 그런 주소(로컬 개발, Vercel 미리보기)에서
 * withCredentials로 요청하면 브라우저가 응답을 막아 로그인 자체가 실패하므로 운영 주소에서만 켠다.
 * 로컬 서버의 AUTH_ALLOWED_ORIGINS에 로컬 주소를 넣고 확인할 때는 NEXT_PUBLIC_WEB_SESSION=true로 켠다.
 */
const WEB_SESSION_HOSTS = ["www.grimity.com", "grimity.com"];

export function isWebSessionEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NEXT_PUBLIC_WEB_SESSION === "true") return true;
  return WEB_SESSION_HOSTS.includes(window.location.hostname);
}

/**
 * 로그아웃 요청이 실패해(네트워크 오류, 5xx) 공유 로그인 쿠키가 남았을 수 있다는 표시.
 * 쿠키는 HttpOnly라 직접 지울 수 없어서, 표시가 있으면 다음 진입 때 쿠키로 로그인을 복원하지 않고
 * 로그아웃을 다시 보낸다(Layout). 로그인·회원가입에 성공하면 지운다.
 */
const LOGOUT_PENDING_KEY = "web_session_logout_pending";

export function isLogoutPending(): boolean {
  try {
    return localStorage.getItem(LOGOUT_PENDING_KEY) === "true";
  } catch {
    return false;
  }
}

export function setLogoutPending(pending: boolean): void {
  try {
    if (pending) localStorage.setItem(LOGOUT_PENDING_KEY, "true");
    else localStorage.removeItem(LOGOUT_PENDING_KEY);
  } catch {
    // 저장소를 쓸 수 없으면 표시 없이 진행한다.
  }
}
