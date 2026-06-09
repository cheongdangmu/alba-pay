'use client';

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ApiResponse, Payslip } from '@albapay/shared';
import { Skeleton } from '@/components/ui/skeleton';
import { PdfDownloadButton } from './PdfDownloadButton';

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return `${y}년 ${m}월`;
}

export function PayslipView({
  initialMonth,
  currentMonth,
}: {
  initialMonth: string;
  currentMonth: string;
}) {
  const [month, setMonth] = useState(initialMonth);
  const [data, setData] = useState<Payslip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback((target: string) => {
    setLoading(true);
    setError(null);
    fetch(`/api/payslips?month=${target}`)
      .then((r) => r.json() as Promise<ApiResponse<Payslip>>)
      .then((res) => {
        if (res.success && res.data) setData(res.data);
        else throw new Error(res.error ?? '명세서를 불러오지 못했습니다.');
      })
      .catch((e: unknown) => {
        setData(null);
        setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load(month);
  }, [month, load]);

  const isFuture = month >= currentMonth; // 다음 달(미래) 이동 제한

  return (
    <>
      <header className="rounded-b-3xl bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
        <h1 className="text-xl font-bold">급여 명세서</h1>
        <p className="text-sm opacity-80">{data?.label ?? monthLabel(month)}</p>
      </header>

      <main className="p-4">
        {/* 월 선택 */}
        <div className="mb-4 flex items-center justify-center gap-6 rounded-2xl bg-white px-4 py-3 shadow-sm">
          <button
            type="button"
            aria-label="이전 달"
            onClick={() => setMonth((prev) => shiftMonth(prev, -1))}
            className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[110px] text-center font-semibold text-slate-900">
            {monthLabel(month)}
          </span>
          <button
            type="button"
            aria-label="다음 달"
            disabled={isFuture}
            onClick={() => setMonth((prev) => shiftMonth(prev, 1))}
            className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {loading && <PayslipSkeleton />}

        {!loading && error && (
          <div className="rounded-3xl bg-white p-5 text-center shadow-sm">
            <p className="text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => load(month)}
              className="mt-3 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
            >
              다시 시도
            </button>
          </div>
        )}

        {!loading && data && (
          <>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <div className="mb-5">
                <p className="text-sm text-gray-500">실지급액</p>
                <h2 className="text-4xl font-bold text-blue-600">{won(data.netPay)}</h2>
              </div>

              <div className="space-y-4 text-slate-900">
                {data.items.map((item) => (
                  <div
                    key={item.label}
                    className={`flex justify-between ${
                      item.amount < 0 ? 'text-red-500' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <span>{won(item.amount)}</span>
                  </div>
                ))}

                <hr className="border-slate-100" />

                <div className="flex justify-between text-lg font-bold">
                  <span>실지급액</span>
                  <span className="text-blue-600">{won(data.netPay)}</span>
                </div>
              </div>
            </div>

            <PdfDownloadButton data={data} />
          </>
        )}
      </main>
    </>
  );
}

function PayslipSkeleton() {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="mt-2 h-9 w-40" />
      <div className="mt-6 space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex justify-between">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}
