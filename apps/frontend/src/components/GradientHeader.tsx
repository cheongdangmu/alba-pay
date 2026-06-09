/** 페이지 상단 그라데이션 헤더 (제목 + 선택적 부제). */
export function GradientHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="rounded-b-3xl bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
      <h1 className="text-xl font-bold">{title}</h1>
      {subtitle && <p className="text-sm opacity-80">{subtitle}</p>}
    </header>
  );
}
