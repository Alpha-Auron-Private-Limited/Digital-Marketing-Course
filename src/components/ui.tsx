import {
  createElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";
import { useCountdown, useInView } from "../hooks";

/** CSS custom-property helper for animation timing. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

type RevealTag = "div" | "li" | "article" | "p" | "span" | "figure";

export function Reveal({
  as = "div",
  delay = 0,
  from,
  className,
  style,
  children,
}: {
  as?: RevealTag;
  delay?: number;
  from?: "left" | "right" | "zoom";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: cn("reveal", from && `reveal-${from}`, inView && "is-in", className),
      style: { ...style, "--delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}

/** Runs looping animations only while the block is on screen. */
export function Play({ className, children }: { className?: string; children: ReactNode }) {
  const [ref, inView] = useInView({ once: false, rootMargin: "0px" });
  return (
    <div ref={ref} data-play={inView} className={className}>
      {children}
    </div>
  );
}

/** Eight-spoke studio asterisk (drawn as SVG so it never renders as an emoji). */
export function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)}>
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function SectionTag({
  index,
  children,
  tone = "light",
  className,
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex flex-wrap items-center gap-3", tone === "dark" ? "text-cream" : "text-ink", className)}>
      <span
        className={cn(
          "rounded-full border px-2.5 py-1 leading-none",
          tone === "dark" ? "border-gold text-gold" : "border-ink bg-gold",
        )}
      >
        {index}
      </span>
      <span>{children}</span>
      <span aria-hidden="true" className={cn("hidden h-px w-16 sm:block", tone === "dark" ? "bg-cream/30" : "bg-ink/30")} />
    </p>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ tone = "ink", className }: { tone?: "ink" | "cream"; className?: string }) {
  const time = useCountdown();
  if (time.expired) return null;
  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Mins", time.minutes],
    ["Secs", time.seconds],
  ] as const;
  return (
    <div
      role="timer"
      aria-label={`${time.days} days, ${time.hours} hours and ${time.minutes} minutes left to pre-book`}
      className={cn("grid max-w-md grid-cols-4 gap-1.5 sm:gap-2.5", className)}
    >
      {units.map(([label, value]) => (
        <div
          key={label}
          aria-hidden="true"
          className={cn(
            "relative overflow-hidden rounded-xl px-1 py-3 text-center",
            tone === "ink" ? "bg-ink text-gold" : "bg-cream text-ink",
          )}
        >
          <span className="absolute inset-x-0 top-1/2 h-px bg-current opacity-20" />
          <span className="display block text-4xl tabular-nums sm:text-5xl">{pad(value)}</span>
          <span className={cn("eyebrow mt-1 block text-[0.6rem]", tone === "ink" ? "text-cream/80" : "text-char")}>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function InlineCountdown({ className }: { className?: string }) {
  const time = useCountdown();
  if (time.expired) return null;
  return (
    <span aria-hidden="true" className={cn("font-mono tabular-nums", className)}>
      {time.days}d {pad(time.hours)}h {pad(time.minutes)}m {pad(time.seconds)}s
    </span>
  );
}

/** Renders a fixed-size artboard and scales it to the available width. */
export function ScaledStage({
  width,
  height,
  max = 1.15,
  className,
  children,
}: {
  width: number;
  height: number;
  max?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 1, offset: 0 });
  const measure = () => {
    const available = ref.current?.clientWidth ?? 0;
    if (!available) return;
    const scale = Math.min(available / width, max);
    setBox({ scale, offset: Math.max(0, (available - width * scale) / 2) });
  };
  useLayoutEffect(measure, [width, max]);
  useEffect(() => {
    if (!ref.current || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    return () => observer.disconnect();
  });
  return (
    <div ref={ref} className={cn("relative w-full", className)} style={{ height: height * box.scale }}>
      <div
        className="absolute top-0"
        style={{ width, height, left: box.offset, transform: `scale(${box.scale})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
}
