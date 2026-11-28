import Link from "next/link";

const nav = [
  { href: "/", label: "대시보드" },
  { href: "/trips", label: "출장" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-mint to-sky text-base font-black text-canvas shadow-[0_0_18px_-4px_rgba(61,220,151,0.7)]">
            T
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            Trip Dashboard
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/hongsy41-netizen/trip-dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden rounded-lg border border-line px-3 py-1.5 text-sm text-slate-400 transition-colors hover:border-white/20 hover:text-white sm:block"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
