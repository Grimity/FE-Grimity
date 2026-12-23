# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
pnpm dev             # Start development server
pnpm build           # Production build
pnpm start           # Start production server
pnpm lint            # Run ESLint
pnpm storybook       # Start Storybook on port 6006
pnpm build-storybook  # Build Storybook
```

## Architecture Overview

This is a **Next.js 15 Pages Router** application for Grimity (그리미티), an art/creative community platform.

### Tech Stack
- **Framework**: Next.js 15 with Pages Router (not App Router)
- **Language**: TypeScript 5 (strict mode)
- **State**: Zustand 5 for client state
- **Data Fetching**: TanStack React Query 5
- **HTTP**: Axios with interceptors
- **Styling**: SCSS Modules
- **Real-time**: Socket.io-client

### Directory Structure

```
src/
├── api/          # API functions organized by resource (feeds/, posts/, users/, chats/)
├── components/   # React components with co-located .module.scss and .types.ts
├── constants/    # App constants including axios instance (baseurl.tsx)
├── hooks/        # Custom React hooks (~26 hooks)
├── pages/        # Next.js pages (Pages Router)
├── queries/      # React Query mutation hooks
├── states/       # Zustand stores (auth, chat, device, modal, toast)
├── styles/       # Global and page-specific SCSS
├── types/        # TypeScript type definitions
└── utils/        # Utility functions
```

### Key Patterns

**API Layer** (`src/api/`): Each resource has dedicated files following naming convention:
- `get{Resource}.ts` - GET requests with React Query hooks
- `post{Resource}.ts` - POST requests
- `put{Resource}.ts` - PUT requests
- `delete{Resource}.ts` - DELETE requests

**Zustand State** (`src/states/`): Access state outside React with `useAuthStore.getState()`

**Axios Instance** (`src/constants/baseurl.tsx`):
- Login is kept only in HttpOnly cookies set by the API server (`grimity_access`, `grimity_refresh`). No tokens in localStorage, no `Authorization` header
- Sends cookies (`withCredentials`) only on hosts the API allows (`canUseCookieAuth`: https://www.grimity.com, https://grimity.com, http://localhost:3000, http://localhost:3001). On any other host (e.g. Vercel previews) the site is browse-only
- The server reissues the access cookie by itself, so there is no client refresh call. A 401 while logged in means the session ended: the auth store is cleared and the browser is sent to `/login?redirect=<current page>`
- Session helpers live in `src/utils/authSession.ts` (`restoreSession`, `startSession`, `endSession`, `verifySession`)
- The cookies are shared with other tabs and Grimity Board. When a logged-in tab becomes visible or focused again, or its socket reconnects, `verifySession` calls `GET /me` and reloads the page if the cookie now belongs to a different account
- `endSession(queryClient)` (logout, account deletion) also clears the React Query cache so the next account never sees the previous account's data
- Local development must point `NEXT_PUBLIC_BASE_URL` at the dev API (`https://api-dev.grimity.com`), which allows `http://localhost:3000` / `:3001`

**React Query Mutations** (`src/queries/`): Use optimistic updates pattern:
```typescript
onMutate: async () => { /* optimistic update */ },
onError: () => { /* rollback */ },
onSettled: () => { /* invalidate queries */ }
```

**Component Structure**: Each component folder contains:
- `Component.tsx` - Component logic
- `Component.module.scss` - Scoped styles
- `Component.types.ts` - TypeScript interfaces

**SCSS Token Usage**: Always import design tokens via `@use`, never use raw CSS variables directly:
```scss
// ✅ Correct
@use "@/styles/tokens/colors/semantic" as colors;
@use "@/styles/tokens/typography/semantic" as typo;
@use "@/styles/tokens/spacing" as spacing;
@use "@/styles/tokens/radius" as radius;

.element {
  background-color: colors.$surface-primary-normal;
  color: colors.$text-white;
  @include typo.label-5;
  padding: 0 spacing.$spacing-12;
}

// ❌ Wrong
.element {
  background-color: var(--surface-primary-normal);
}
```

### Shared Types

Types from backend are imported from `@grimity/dto` and `@grimity/shared-types` packages.

### Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_BASE_URL` - API base URL
- `NEXT_PUBLIC_IMAGE_URL` - Image CDN URL
- `NEXT_PUBLIC_SERVICE_URL` - Frontend service URL
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID` - Google OAuth client ID
- `NEXT_PUBLIC_PORTONE_STORE_ID` - PortOne store ID (identity verification)
- `NEXT_PUBLIC_PORTONE_CHANNEL_KEY` - PortOne identity verification channel key

### Path Alias

Use `@/*` to import from `src/`:
```typescript
import { useAuthStore } from "@/states/authStore";
```

## Figma 구현 규칙

Figma 링크와 함께 구현 요청이 오면 `src/components/common` 디자인 시스템 컴포넌트를 우선 사용해야 한다.

→ 상세 규칙 및 컴포넌트 목록: [docs/design-system.md](docs/design-system.md)
