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
