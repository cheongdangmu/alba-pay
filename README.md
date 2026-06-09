# albapay

알바 급여 관리 서비스 모노레포. **pnpm workspaces + Turborepo** 기반.

## 구조

```
albapay/
├── apps/
│   ├── backend/    # Express + TypeScript + Prisma + Swagger (Supabase/PostgreSQL)
│   └── frontend/   # Next.js(App Router) + TypeScript + TailwindCSS + Zustand
├── packages/
│   └── shared/     # BE/FE 공용 타입 (@albapay/shared)
├── turbo.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

## 기술 스택

| 영역 | 스택 |
| --- | --- |
| Backend | TypeScript, Express, Prisma, Supabase(PostgreSQL), Swagger, Zod |
| Frontend | TypeScript, Next.js(App Router), React, TailwindCSS, Zustand |
| 공통 | pnpm, Turborepo, ESLint, Prettier |

## 시작하기

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 환경 변수 설정

```bash
# 백엔드
cp apps/backend/.env.example apps/backend/.env
#  -> .env 의 DATABASE_URL 을 Supabase 연결 문자열로 채운다.

# 프론트엔드 (선택)
cp apps/frontend/.env.example apps/frontend/.env
```

### 3. Prisma 클라이언트 생성 / 마이그레이션

```bash
pnpm --filter @albapay/backend prisma:generate   # 타입/클라이언트 생성
pnpm --filter @albapay/backend prisma:migrate     # DB 스키마 반영 (DATABASE_URL 필요)
```

### 4. 개발 서버 실행

```bash
pnpm dev            # backend(4000) + frontend(5173) 동시 실행 (Turborepo)
```

개별 실행:

```bash
pnpm --filter @albapay/backend dev
pnpm --filter @albapay/frontend dev
```

- 프론트엔드: http://localhost:5173
- 백엔드 API: http://localhost:4000/api/health
- Swagger 문서: http://localhost:4000/api-docs

> 프론트엔드의 `/api` 요청은 Next.js `rewrites`(next.config.mjs)를 통해 백엔드(4000)로 전달됩니다.

## 주요 스크립트 (루트)

| 명령 | 설명 |
| --- | --- |
| `pnpm dev` | 전체 앱 개발 서버 실행 |
| `pnpm build` | 전체 빌드 |
| `pnpm lint` | 전체 ESLint 검사 |
| `pnpm typecheck` | 전체 타입 체크 |
| `pnpm format` | Prettier 포맷팅 |

## 배포

- **Frontend → Vercel**: Root Directory 를 `apps/frontend` 로 지정, Framework `Next.js` (Build/Output 자동 감지).
- **Database → Supabase**: PostgreSQL. `DATABASE_URL` 을 백엔드 환경 변수로 주입.
- **Backend**: Express 서버를 원하는 호스팅(Render/Railway/Fly 등)에 배포하거나 서버리스로 래핑.
