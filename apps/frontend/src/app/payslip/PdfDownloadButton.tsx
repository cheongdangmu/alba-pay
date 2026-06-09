'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Payslip } from '@albapay/shared';

export function PdfDownloadButton({ data }: { data: Payslip }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    setLoading(true);
    try {
      // 무거운 PDF 라이브러리는 클릭 시점에만 로드 (초기 번들에서 제외)
      const { downloadPayslipPdf } = await import('@/lib/payslip-pdf');
      await downloadPayslipPdf(data);
    } catch (err) {
      console.error(err);
      toast.error('PDF 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition active:scale-[0.99] disabled:opacity-70"
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Download className="h-5 w-5" />
      )}
      {loading ? 'PDF 생성 중...' : 'PDF 다운로드'}
    </button>
  );
}
