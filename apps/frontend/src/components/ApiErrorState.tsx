import { AlertCircle } from 'lucide-react';

export function ApiErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 pt-32 text-center">
      <AlertCircle className="h-10 w-10 text-red-400" />
      <p className="mt-3 font-semibold text-slate-900">{message}</p>
      <p className="mt-1 text-sm text-slate-400">백엔드 서버 연결을 확인해 주세요.</p>
    </div>
  );
}
