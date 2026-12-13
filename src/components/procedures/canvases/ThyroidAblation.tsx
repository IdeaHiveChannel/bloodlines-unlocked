import {
  Frame,
  UltrasoundSector,
  useSpan,
  useHoldFrom,
  useBeatWindow,
  useTransform,
  useRange,
  motion,
  type P,
  contrast,
  stroke,
} from "./shared";
export function ThyroidAblation({ progress, beats = 6 }: P) {
  const insert = useSpan(progress, 1, 1, beats),
    energy = useSpan(progress, 2, 2, beats),
    withdraw = useSpan(progress, 3, 3, beats),
    shrink = useSpan(progress, 4, 4, beats);
  const reach = useTransform([insert, withdraw], ([a, b]) => Number(a) * (1 - Number(b)));
  const targetY = useTransform(energy, (v) => 377 - 22 * v);
  const tipX = useTransform(reach, (v) => 140 + (390 - 140) * v);
  const tipY = useTransform([reach, targetY], ([r, y]) => 353 + (Number(y) - 353) * Number(r));
  const on = useBeatWindow(progress, 1, 3, beats),
    energyOn = useBeatWindow(progress, 2, 2, beats),
    treated = useHoldFrom(progress, 2, beats),
    size = useRange(shrink, 1, 0.75);
  return (
    <Frame>
      <UltrasoundSector />
      <circle cx="300" cy="420" r="32" fill="var(--bg)" stroke="var(--ink-muted)" />
      <path
        d="M253,319 C200,283 168,322 172,374 C175,425 230,450 253,408 L270,366 L330,366 L347,408 C370,450 425,425 428,374 C432,322 400,283 347,319 L326,333 L274,333 Z"
        fill="var(--bg-elev-2)"
        stroke="var(--ink-dim)"
        strokeWidth="2"
      />
      <motion.g style={{ scale: size, transformOrigin: "390px 372px" }}>
        <ellipse
          cx="390"
          cy="372"
          rx="32"
          ry="41"
          fill="var(--ink-muted)"
          stroke="var(--ink-dim)"
        />
        <motion.ellipse
          cx="390"
          cy="372"
          rx="25"
          ry="32"
          fill={stroke}
          fillOpacity="0.2"
          style={{ opacity: treated }}
        />
      </motion.g>
      <motion.g style={{ opacity: on }} data-device="moving-shot-electrode">
        <motion.line x1="140" y1="353" x2={tipX} y2={tipY} stroke={contrast} strokeWidth="3" />
        <motion.circle cx={tipX} cy={tipY} r="4" fill={contrast} data-device-tip="connected" />
        <motion.circle
          cx={tipX}
          cy={tipY}
          r="10"
          fill={stroke}
          style={{ opacity: energyOn }}
          data-energy-tip="connected"
        />
      </motion.g>
    </Frame>
  );
}
