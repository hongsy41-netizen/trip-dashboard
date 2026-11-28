export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Trip Dashboard · 개인 출장 정보 정리 · 날씨는 현지 공식 발표 기준이며
          변동될 수 있습니다.
        </p>
        <p className="font-mono text-slate-600">
          Next.js static export · GitHub Pages
        </p>
      </div>
    </footer>
  );
}
