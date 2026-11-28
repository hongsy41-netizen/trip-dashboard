"use client";

import { useState } from "react";
import { Card, SectionTitle } from "@/components/ui";
import { RunCourseMap } from "@/components/run-course-map";
import { ElevationProfile } from "@/components/elevation-profile";
import type { RunCourse, RunningPlan } from "@/lib/trips";

function CourseCard({
  course,
  active,
  onSelect,
}: {
  course: RunCourse;
  active: boolean;
  onSelect: (course: RunCourse) => void;
}) {
  return (
    <button type="button" onClick={() => onSelect(course)} className="text-left">
      <Card
        className={`h-full p-5 transition-colors ${
          active ? "border-mint/50 ring-1 ring-inset ring-mint/20" : "hover:border-slate-300"
        }`}
      >
        <div className="flex items-start gap-2.5">
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
            style={{ backgroundColor: course.color }}
          >
            {course.label}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">{course.name}</h3>
            {course.nameLocal ? (
              <p className="mt-0.5 text-[11px] text-slate-500">{course.nameLocal}</p>
            ) : null}
          </div>
        </div>
        <p className="mt-2.5 font-mono text-xs text-mint">{course.distance}</p>
        <p className="mt-0.5 text-[11px] text-slate-500">{course.access}</p>
        <p className="mt-2 border-t border-line pt-2 text-[11px] leading-relaxed text-slate-600">
          {course.note}
        </p>
        <p className="mt-2 flex gap-3 font-mono text-[10px] text-slate-400">
          <span>상승 {course.elevationGain}m</span>
          <span>
            {course.elevationMin}~{course.elevationMax}m
          </span>
        </p>
      </Card>
    </button>
  );
}

export function RunningSection({ plan }: { plan: RunningPlan }) {
  const [mapActive, setMapActive] = useState<string | null>(null);
  const [courseId, setCourseId] = useState<string | null>(
    plan.courses[0]?.id ?? null,
  );
  const active =
    plan.courses.find((course) => course.id === courseId) ?? plan.courses[0];

  function select(course: RunCourse, scroll = false) {
    setCourseId(course.id);
    setMapActive(course.id);
    if (scroll) {
      document
        .getElementById("run-map")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr]">
        <Card className="overflow-hidden" >
          <div id="run-map">
            <RunCourseMap
              plan={plan}
              active={mapActive}
              onSelect={(id) => {
                setMapActive(id);
                if (id) setCourseId(id);
              }}
            />
          </div>
          <p className="border-t border-line px-3.5 py-2 text-[11px] leading-relaxed text-slate-500">
            다섯 코스 모두 풀만 우시 뉴 레이크(🏨)에서 출발해 호텔로 돌아오는
            선입니다. 경로는 OpenStreetMap 보행 라우팅(Valhalla pedestrian)으로
            실제 보도·공원 길을 따라 그렸고, 마커나 경로를 누르면 중국어
            명칭·거리·특징이 열립니다. 번호를 고르면 해당 코스가 확대되며
            출발·복귀, 반환점과 진행 방향 화살표가 표시됩니다.
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <span className="text-base">🏃</span>
            <h3 className="text-sm font-semibold text-slate-900">러닝 플랜</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {plan.summary}
          </p>
          <div className="mt-3 rounded-lg border border-line bg-panel-2 px-3 py-2">
            <p className="text-[11px] text-slate-500">출발점</p>
            <p className="mt-0.5 text-xs font-medium text-slate-800">
              {plan.hotel.name} <span className="text-slate-500">31.4905, 120.3635</span>
            </p>
          </div>
          <ul className="mt-3 space-y-1.5">
            {plan.tips.map((tip) => (
              <li
                key={tip}
                className="flex gap-2 text-xs leading-relaxed text-slate-600"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.7fr_1fr]">
        <Card className="p-5">
          <SectionTitle
            eyebrow="Elevation"
            title={`고저도 · 코스 ${active?.label ?? ""}`}
            right={
              <div className="flex gap-3 text-right font-mono text-[10px] text-slate-500">
                <span>
                  상승 <span className="text-slate-800">{active?.elevationGain}m</span>
                </span>
                <span>
                  최고 <span className="text-slate-800">{active?.elevationMax}m</span>
                </span>
                <span>
                  최저 <span className="text-slate-800">{active?.elevationMin}m</span>
                </span>
              </div>
            }
          />
          <p className="mt-1.5 text-[11px] text-slate-500">
            {active?.name}
            {active?.nameLocal ? ` · ${active.nameLocal}` : ""} · 0~10km
          </p>
          {active ? (
            <div className="mt-2">
              <ElevationProfile course={active} />
            </div>
          ) : null}
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">
            ※ 경로는 실측 보행 라우팅, 고도는 Open-Meteo 30m DEM 표고를 100m
            간격으로 표본화한 참고 프로필입니다. 우시 신우구·타이후 호수변은 해발
            2~8m의 평지로, 수변 다리·육교에서만 1~3m 기복이 있습니다.
          </p>
        </Card>

        <Card className="p-5">
          <SectionTitle eyebrow="Route" title="코스 동선" />
          {active ? (
            <>
              <p className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-500">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active.color }}
                />
                {active.access} · {active.distance}
              </p>
              <ol className="mt-3 space-y-2.5">
                {active.legs.map((leg) => (
                  <li key={`${leg.km}-${leg.title}`} className="flex gap-2.5">
                    <span className="mt-0.5 w-11 shrink-0 text-right font-mono text-[11px] text-slate-500">
                      {leg.km.toFixed(1)}km
                    </span>
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: active.color }} />
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-slate-800">
                        {leg.title}
                      </span>
                      {leg.detail ? (
                        <span className="block text-[11px] leading-relaxed text-slate-500">
                          {leg.detail}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </Card>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {plan.courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            active={course.id === courseId}
            onSelect={(selected) => select(selected, true)}
          />
        ))}
      </div>
    </div>
  );
}
