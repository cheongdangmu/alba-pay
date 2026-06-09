'use client';

import { useEffect, useState } from 'react';
import type { ApiResponse, Workplace } from '@albapay/shared';
import { useAppStore } from '@/store/useAppStore';

export default function WorkplacesPage() {
  const apiBase = useAppStore((s) => s.apiBase);
  const [items, setItems] = useState<Workplace[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${apiBase}/workplaces`)
      .then((r) => r.json() as Promise<ApiResponse<Workplace[]>>)
      .then((res) => {
        if (res.success && res.data) setItems(res.data);
        else setError(res.error ?? '알 수 없는 오류');
      })
      .catch((e: unknown) => setError(String(e)));
  }, [apiBase]);

  return (
    <div className="space-y-4 px-5 pt-6">
      <h1 className="text-2xl font-bold">근무지 목록</h1>

      {error && (
        <p className="rounded bg-red-50 p-3 text-sm text-red-600">
          에러: {error} — 백엔드 서버와 Supabase 연결을 확인하세요.
        </p>
      )}

      <ul className="space-y-2">
        {items.map((w) => (
          <li key={w.id} className="rounded-lg border bg-white p-4">
            <span className="font-medium">{w.name}</span> — 시급{' '}
            {w.hourlyWage.toLocaleString()}원
          </li>
        ))}
      </ul>

      {items.length === 0 && !error && (
        <p className="text-slate-500">등록된 근무지가 없습니다.</p>
      )}
    </div>
  );
}
