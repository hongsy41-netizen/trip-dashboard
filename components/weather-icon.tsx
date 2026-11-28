import type { WeatherIconKind } from "@/lib/trips";

const common = {
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function WeatherIcon({
  kind,
  className = "h-7 w-7",
}: {
  kind: WeatherIconKind;
  className?: string;
}) {
  if (kind === "sun") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <g stroke="currentColor" {...common}>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
        </g>
      </svg>
    );
  }

  if (kind === "cloud-sun") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <g stroke="currentColor" {...common}>
          <circle cx="8.2" cy="7.8" r="3" />
          <path d="M8.2 2.4v1.5M2.9 7.8h1.5M4.5 4.1l1 1M12 4.1l-1 1" />
          <path d="M9.4 17.6h8.1a3.1 3.1 0 0 0 .3-6.2 4.4 4.4 0 0 0-8.4 1.1 2.6 2.6 0 0 0 0 5.1Z" />
        </g>
      </svg>
    );
  }

  if (kind === "cloud") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <g stroke="currentColor" {...common}>
          <path d="M7.3 18.2h9.5a3.6 3.6 0 0 0 .4-7.2 5.1 5.1 0 0 0-9.8 1.3 3 3 0 0 0-.1 5.9Z" />
        </g>
      </svg>
    );
  }

  if (kind === "rain") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <g stroke="currentColor" {...common}>
          <path d="M7.3 14.8h9.5a3.6 3.6 0 0 0 .4-7.2 5.1 5.1 0 0 0-9.8 1.3 3 3 0 0 0-.1 5.9Z" />
          <path d="M8.6 18l-.9 2.2M12 18l-.9 2.2M15.4 18l-.9 2.2" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke="currentColor" {...common}>
        <path d="M3.4 9.2h12.4M5.6 13.4h11M3.9 17.6h8.4" />
        <path d="M17.8 9.2h2.8M18.6 13.4h1.8M13.9 17.6h3.4" opacity="0.55" />
      </g>
    </svg>
  );
}
