import Link from 'next/link';
import { won } from '@/lib/format';

export function RecentPayCard({ netPay }: { netPay: number }) {
  return (
    <section className="mt-5">
      <div className="rounded-[28px] bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white">
        <p className="text-white/80">최근 정산 급여</p>
        <h1 className="mt-2 text-2xl font-bold">{won(netPay)}</h1>
        <Link
          href="/payslip"
          className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-white font-semibold text-blue-600 transition active:scale-[0.99]"
        >
          급여명세서 보기
        </Link>
      </div>
    </section>
  );
}
