import { createContext, useContext, useId, useMemo } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useTx } from "../../../lib/i18n/tx";
import { pointOnPath, clampUnit } from "../../../lib/procedure-geometry";

export type P = { progress: MotionValue<number>; beats?: number };
export const SceneContext = createContext({ active: false, title: "", description: "" });
export const stroke = "var(--accent)";
export const soft = "var(--accent-soft)";
export const contrast = "var(--ink)";
export const blood = "var(--blood)";
export const tissue = "var(--bg-elev)";
export const edge = "var(--line-strong)";

export function Frame({ children }: { children: React.ReactNode }) {
  const { title, description } = useContext(SceneContext);
  const id = useId();
  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      className="absolute inset-0 h-full w-full"
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{description}</desc>
      {children}
    </svg>
  );
}
export function useSpan(progress: MotionValue<number>, i: number, j: number, n: number) {
  return useTransform(progress, [(i + 0.08) / n, (j + 0.82) / n], [0, 1], { clamp: true });
}
export function useHoldFrom(progress: MotionValue<number>, i: number, n: number) {
  return useTransform(progress, [i / n, (i + 0.3) / n], [0, 1], { clamp: true });
}
export function useFadeOut(progress: MotionValue<number>, i: number, n: number) {
  return useTransform(progress, [i / n, (i + 0.8) / n], [1, 0], { clamp: true });
}
export function useBeatWindow(progress: MotionValue<number>, i: number, j: number, n: number) {
  return useTransform(
    progress,
    [i / n, (i + 0.15) / n, (j + 0.8) / n, (j + 0.98) / n],
    [0, 1, 1, 0],
    { clamp: true },
  );
}
export function useRange(value: MotionValue<number>, a: number, b: number) {
  return useTransform(value, [0, 1], [a, b], { clamp: true });
}
export function Vessel({ d, width = 36 }: { d: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={soft} strokeWidth={width + 2} opacity="0.7" />
      <path d={d} stroke={tissue} strokeWidth={width} />
    </g>
  );
}
export function Flow({
  d,
  width = 3,
  dur = 2.5,
  color = stroke,
  dash = "10 26",
}: {
  d: string;
  width?: number;
  dur?: number;
  color?: string;
  dash?: string;
}) {
  const reduced = useReducedMotion();
  const { active } = useContext(SceneContext);
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dash}
      style={{
        animation: reduced ? "none" : `flow ${dur}s linear infinite`,
        animationPlayState: active ? "running" : "paused",
      }}
    />
  );
}
export function Caption({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
}) {
  const tx = useTx();
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="var(--ink-dim)"
      fontSize="24"
      fontFamily="var(--font-sans)"
    >
      {tx(children)}
    </text>
  );
}
/** Path length and tip are derived from exactly the same fraction, including on withdrawal. */
export function PathDevice({
  d,
  fraction,
  opacity,
  width = 3,
  tip = true,
}: {
  d: string;
  fraction: MotionValue<number>;
  opacity?: MotionValue<number>;
  width?: number;
  tip?: boolean;
}) {
  const x = useTransform(fraction, (f) => pointOnPath(d, f).x);
  const y = useTransform(fraction, (f) => pointOnPath(d, f).y);
  return (
    <motion.g style={{ opacity }} data-device="path">
      <motion.path
        d={d}
        fill="none"
        stroke={contrast}
        strokeWidth={width}
        strokeLinecap="round"
        style={{ pathLength: fraction }}
      />
      {tip && <motion.circle cx={x} cy={y} r="4" fill={contrast} data-device-tip="connected" />}
    </motion.g>
  );
}
export function PathBalloon({
  d,
  fraction,
  radius,
  opacity,
  length = 48,
}: {
  d: string;
  fraction: MotionValue<number>;
  radius: MotionValue<number>;
  opacity: MotionValue<number>;
  length?: number;
}) {
  const x = useTransform(fraction, (f) => pointOnPath(d, f).x);
  const y = useTransform(fraction, (f) => pointOnPath(d, f).y);
  const rotate = useTransform(fraction, (f) => pointOnPath(d, f).angle);
  return (
    <motion.g style={{ opacity }} data-device="balloon">
      <PathDevice d={d} fraction={fraction} width={3} />
      <motion.g style={{ x, y, rotate, transformOrigin: "0px 0px" }}>
        <motion.ellipse
          cx="0"
          cy="0"
          rx={length}
          ry={radius}
          fill="var(--bg-elev-2)"
          stroke={stroke}
          strokeWidth="2"
        />
        <line x1={-length} x2={length} y1="0" y2="0" stroke={contrast} strokeWidth="2" />
      </motion.g>
    </motion.g>
  );
}
/** Embolic agents move through distal feeding branches, not freely across organ tissue. */
export function EmbolicParticles({
  paths,
  delivery,
}: {
  paths: string[];
  delivery: MotionValue<number>;
}) {
  return (
    <g data-device="embolic-particles">
      {Array.from({ length: 12 }, (_, i) => (
        <Particle
          key={i}
          d={paths[i % paths.length] ?? "M0,0 L0,0"}
          delivery={delivery}
          index={i}
        />
      ))}
    </g>
  );
}
function Particle({
  d,
  delivery,
  index,
}: {
  d: string;
  delivery: MotionValue<number>;
  index: number;
}) {
  const start = index * 0.04;
  const travel = useTransform(delivery, (v) => clampUnit((v - start) / 0.5));
  const x = useTransform(travel, (v) => pointOnPath(d, v).x);
  const y = useTransform(travel, (v) => pointOnPath(d, v).y);
  const opacity = useTransform(delivery, (v) => (v > start ? 0.9 : 0));
  return (
    <motion.circle
      cx={x}
      cy={y}
      r="3.8"
      fill={stroke}
      style={{ opacity }}
      data-particle-path={index}
    />
  );
}
export function UltrasoundSector({ opacity = 1 }: { opacity?: number }) {
  const id = useId();
  const speckle = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => {
        const angle = -0.48 + ((i * 0.618) % 1) * 0.96;
        const radius = 60 + ((i * 97) % 450);
        return {
          x: 300 + Math.sin(angle) * radius,
          y: 45 + Math.cos(angle) * radius,
          opacity: 0.04 + (i % 7) / 60,
        };
      }),
    [],
  );
  return (
    <g opacity={opacity}>
      <defs>
        <clipPath id={id}>
          <path d="M300,45 L55,555 Q300,605 545,555 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path d="M300,45 L55,555 Q300,605 545,555 Z" fill="var(--bg-elev)" />
        {speckle.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="1.6" fill={contrast} opacity={s.opacity} />
        ))}
      </g>
      <path d="M300,45 L55,555 Q300,605 545,555 Z" fill="none" stroke={edge} strokeWidth="1" />
    </g>
  );
}
export { motion, useTransform };
