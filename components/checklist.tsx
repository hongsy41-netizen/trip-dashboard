"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChecklistCategory, ChecklistItem } from "@/lib/trips";

const CATEGORIES: ChecklistCategory[] = [
  "서류",
  "운전",
  "골프",
  "장비",
  "건강",
  "결제",
  "업무",
];

const CATEGORY_HINT: Record<ChecklistCategory, string> = {
  서류: "여권·입국카드·예약",
  운전: "면허·카드·보험",
  골프: "그린피·로커·적재",
  장비: "어댑터·충전·수하물",
  건강: "겉옷·상비약",
  결제: "현장 결제·카드·현금",
  업무: "업무·자료",
};

function useChecklist(slug: string) {
  const key = `trip:${slug}:checklist`;
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setChecked(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // localStorage 접근 불가(프라이빗 모드 등) — 체크 상태는 세션 내에서만 유지
    }
    setReady(true);
  }, [key]);

  function persist(next: Record<string, boolean>) {
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // 저장 실패는 무시 — UI 상태는 유지
    }
  }

  function toggle(id: string) {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      persist(next);
      return next;
    });
  }

  function reset() {
    setChecked({});
    persist({});
  }

  return { checked, toggle, reset, ready };
}

export function Checklist({
  slug,
  items,
}: {
  slug: string;
  items: ChecklistItem[];
}) {
  const { checked, toggle, reset, ready } = useChecklist(slug);

  const doneCount = useMemo(
    () => items.filter((item) => checked[item.id]).length,
    [items, checked],
  );
  const percent = items.length
    ? Math.round((doneCount / items.length) * 100)
    : 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-2xl font-semibold text-slate-900">
            {doneCount}
          </span>
          <span className="text-sm text-slate-500">/ {items.length}</span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-line bg-white px-2.5 py-1 text-[11px] text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
        >
          초기화
        </button>
      </div>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-mint to-sky transition-all duration-300"
          style={{ width: `${ready ? percent : 0}%` }}
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {CATEGORIES.map((category) => {
          const groupItems = items.filter((item) => item.category === category);
          if (!groupItems.length) return null;

          return (
            <div key={category}>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-900">{category}</h3>
                <span className="text-[11px] text-slate-500">
                  {CATEGORY_HINT[category]}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {groupItems.map((item) => {
                  const isChecked = Boolean(checked[item.id]);
                  return (
                    <li key={item.id}>
                      <label className="group flex cursor-pointer items-start gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-slate-900/4">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggle(item.id)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                            isChecked
                              ? "border-mint bg-mint text-white"
                              : "border-slate-300 bg-white group-hover:border-slate-400"
                          }`}
                        >
                          {isChecked ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-3 w-3"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={3.5}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M4 12.5 9 17.5 20 6.5" />
                            </svg>
                          ) : null}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-sm transition-colors ${
                              isChecked
                                ? "text-slate-400 line-through"
                                : "text-slate-700"
                            }`}
                          >
                            {item.label}
                          </span>
                          {item.detail ? (
                            <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
                              {item.detail}
                            </span>
                          ) : null}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ChecklistProgress({
  slug,
  items,
  className = "",
}: {
  slug: string;
  items: ChecklistItem[];
  className?: string;
}) {
  const { checked, ready } = useChecklist(slug);
  const doneCount = items.filter((item) => checked[item.id]).length;
  const percent = items.length
    ? Math.round((doneCount / items.length) * 100)
    : 0;

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-slate-600">
          준비물{" "}
          <span className="font-mono font-semibold text-slate-900">
            {ready ? doneCount : 0}
          </span>
          <span className="text-slate-400"> / {items.length}</span>
        </p>
        <span className="font-mono text-xs text-mint">
          {ready ? percent : 0}%
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-mint to-sky transition-all duration-300"
          style={{ width: `${ready ? percent : 0}%` }}
        />
      </div>
    </div>
  );
}
