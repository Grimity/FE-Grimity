interface AppleIDSignInOnSuccess {
  authorization: {
    code: string;
    id_token: string;
    state?: string;
  };
  user?: {
    email: string;
    name: {
      firstName: string;
      lastName: string;
    };
  };
}

interface AppleIDSignInOnFailure {
  error: string;
}

interface AppleIDAuth {
  init: (config: {
    clientId: string;
    scope: string;
    redirectURI: string;
    usePopup?: boolean;
  }) => void;
  signIn: () => Promise<AppleIDSignInOnSuccess>;
}

interface NavigateEvent extends Event {
  readonly destination: { readonly sameDocument: boolean };
}

interface Navigation extends EventTarget {
  addEventListener(
    type: "navigate",
    listener: (event: NavigateEvent) => void,
    options?: AddEventListenerOptions,
  ): void;
  addEventListener(
    type: "navigateerror",
    listener: (event: ErrorEvent) => void,
    options?: AddEventListenerOptions,
  ): void;
}

declare global {
  interface Window {
    navigation?: Navigation;
    Kakao: any;
    google: any;
    gtag: (type: string, action: string, params?: Record<string, any>) => void;
    adsbygoogle?: Record<string, unknown>[];
    AppleID: {
      auth: AppleIDAuth;
    };
  }
}

export {};
