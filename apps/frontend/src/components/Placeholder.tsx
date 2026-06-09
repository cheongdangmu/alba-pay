export function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pt-32 text-center">
      <h1 className="text-lg font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">준비 중인 화면입니다.</p>
    </div>
  );
}
