import type { RunCourse } from "@/lib/trips";

export function ElevationProfile({
  course,
  className = "",
}: {
  course: RunCourse;
  className?: string;
}) {
  const values = course.elevation;
  if (!values.length) return null;

  const W = 720;
  const H = 190;
  const padL = 34;
  const padR = 12;
  const padT = 16;
  const padB = 24;

  const lo = Math.min(course.elevationMin, ...values) - 1.5;
  const hi = Math.max(course.elevationMax, ...values) + 1.5;
  const span = hi - lo || 1;

  const x = (index: number) =>
    padL + (index / Math.max(values.length - 1, 1)) * (W - padL - padR);
  const y = (value: number) =>
    padT + (1 - (value - lo) / span) * (H - padT - padB);

  const line = values
    .map((value, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)},${y(value).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(values.length - 1).toFixed(1)},${(H - padB).toFixed(
    1,
  )} L${x(0).toFixed(1)},${(H - padB).toFixed(1)} Z`;

  const yTicks: number[] = [];
  for (let v = Math.ceil(lo); v <= hi; v += 2) yTicks.push(v);

  const kmTicks = [0, 2, 4, 6, 8, 10];

  const maxIndex = values.indexOf(Math.max(...values));
  const gradientId = `elev-${course.id}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full ${className}`}
      role="img"
      aria-label={`${course.name} 고저도 — 총 상승 ${course.elevationGain}m, 최고 ${course.elevationMax}m, 최저 ${course.elevationMin}m`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={course.color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={course.color} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {yTicks.map((tick) => (
        <g key={`y-${tick}`}>
          <line
            x1={padL}
            x2={W - padR}
            y1={y(tick)}
            y2={y(tick)}
            stroke="#e6edf6"
            strokeWidth="1"
          />
          <text
            x={padL - 6}
            y={y(tick) + 3}
            textAnchor="end"
            fontSize="9"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {tick}m
          </text>
        </g>
      ))}

      {kmTicks.map((km) => {
        const index = Math.round((km / 10) * (values.length - 1));
        return (
          <g key={`x-${km}`}>
            <line
              x1={x(index)}
              x2={x(index)}
              y1={padT}
              y2={H - padB}
              stroke="#eef3f9"
              strokeWidth="1"
            />
            <text
              x={x(index)}
              y={H - padB + 13}
              textAnchor={km === 0 ? "start" : km === 10 ? "end" : "middle"}
              fontSize="9"
              fill="#94a3b8"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {km}km
            </text>
          </g>
        );
      })}

      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke={course.color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx={x(maxIndex)}
        cy={y(values[maxIndex])}
        r="3.2"
        fill="#ffffff"
        stroke={course.color}
        strokeWidth="2"
      />
      <text
        x={x(maxIndex)}
        y={y(values[maxIndex]) - 8}
        textAnchor={maxIndex > values.length * 0.8 ? "end" : "middle"}
        fontSize="9.5"
        fontWeight="600"
        fill={course.color}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {values[maxIndex]}m
      </text>
    </svg>
  );
}
