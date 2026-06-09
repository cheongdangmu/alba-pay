import { PenLine } from 'lucide-react';

export function SignatureBox() {
  return (
    <div className="mt-5 rounded-3xl bg-blue-50 p-5">
      <p className="font-semibold text-slate-900">계약서에 서명해 주세요</p>
      <button
        type="button"
        className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition active:scale-[0.99]"
      >
        <PenLine className="h-5 w-5" />
        전자 서명하기
      </button>
    </div>
  );
}
