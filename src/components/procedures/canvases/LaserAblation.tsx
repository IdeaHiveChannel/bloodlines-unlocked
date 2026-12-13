import {
  Frame,
  UltrasoundSector,
  Vessel,
  Flow,
  PathDevice,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useTransform,
  useRange,
  motion,
  type P,
  stroke,
} from "./shared";
const vein = "M225,520 C215,400 225,250 230,125";
const deep = "M410,520 C414,370 412,240 410,125";
export function LaserAblation({ progress, beats = 6 }: P) {
  const advance = useSpan(progress, 1, 1, beats),
    withdraw = useSpan(progress, 3, 3, beats);
  const position = useTransform([advance, withdraw], ([a, b]) => Number(a) * (1 - Number(b)));
  const on = useBeatWindow(progress, 1, 3, beats),
    energy = useBeatWindow(progress, 3, 3, beats),
    closed = useHoldFrom(progress, 4, beats),
    protection = useHoldFrom(progress, 2, beats);
  const width = useRange(withdraw, 40, 5);
  const reflux = useTransform(withdraw, (v) => 1 - v);
  return (
    <Frame>
      <UltrasoundSector />
      <motion.path
        d={vein}
        fill="none"
        stroke="var(--ink-dim)"
        strokeWidth="68"
        style={{ opacity: useTransform(protection, (v) => v * 0.18) }}
      />
      <motion.g>
        <motion.path d={vein} fill="none" stroke="var(--bg-elev-2)" strokeWidth={width} />
        <path d={vein} fill="none" stroke={stroke} strokeWidth="1.5" />
      </motion.g>
      <Vessel d={deep} width={30} />
      <motion.g style={{ opacity: reflux }}>
        <Flow d="M230,125 C225,250 215,400 225,520" width={2} />
      </motion.g>
      <PathDevice d={vein} fraction={position} opacity={on} width={2} />
      <FibreEnergy d={vein} fraction={position} opacity={energy} />
      <motion.path
        d="M230,125 C225,250 215,400 225,520"
        fill="none"
        stroke={stroke}
        strokeWidth="7"
        style={{ pathLength: withdraw }}
      />
      <motion.g style={{ opacity: closed }}>
        <Flow d={deep} width={4} />
      </motion.g>
    </Frame>
  );
}
import { pointOnPath } from "../../../lib/procedure-geometry";
import type { MotionValue } from "framer-motion";
function FibreEnergy({
  d,
  fraction,
  opacity,
}: {
  d: string;
  fraction: MotionValue<number>;
  opacity: MotionValue<number>;
}) {
  const x = useTransform(fraction, (v) => pointOnPath(d, v).x),
    y = useTransform(fraction, (v) => pointOnPath(d, v).y);
  return (
    <motion.circle
      cx={x}
      cy={y}
      r="12"
      fill={stroke}
      style={{ opacity }}
      data-energy-tip="connected"
    />
  );
}
