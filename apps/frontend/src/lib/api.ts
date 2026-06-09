import type { ApiResponse } from '@albapay/shared';

/** 서버 컴포넌트에서 백엔드(Express)를 직접 호출하는 헬퍼. */
const BASE = process.env.BACKEND_URL ?? 'http://localhost:4000';

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: 'no-store' });
  const json = (await res.json()) as ApiResponse<T>;
  if (!res.ok || !json.success || json.data === undefined) {
    throw new Error(json.error ?? `API 요청 실패 (${res.status})`);
  }
  return json.data;
}
