module.exports = {
  extends: ["next/core-web-vitals", "next/typescript"],
  overrides: [
    {
      files: ["src/components/common/**/*.{ts,tsx}"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: [
                  "@/api/*",
                  "@/queries/*",
                  "@/states/*",
                  "!@/states/deviceStore",
                  "@/hooks/*",
                  "!@/hooks/useCardInteraction",
                  "!@/hooks/usePreventScroll",
                  "!@/hooks/useDateNavigation",
                ],
                message:
                  "디자인 시스템 컴포넌트는 앱 상태·서버 데이터에 의존하지 않는다. 값은 props로 받고, 연결은 common 밖 컴포넌트에서 한다.",
              },
            ],
          },
        ],
      },
    },
  ],
};
