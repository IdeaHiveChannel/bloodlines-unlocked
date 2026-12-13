import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  useSpan,
  useHoldFrom,
  useBeatWindow,
  useTransform,
  useRange,
  motion,
  type P,
  soft,
  stroke,
  blood,
} from "./shared";
const parent = "M50,440 C185,410 245,328 320,300 C400,270 478,288 550,265";
const access = "M50,440 C185,410 245,328 320,300 C338,293 359,280 360,250 C360,222 383,205 400,205";
export function Coiling({ progress, beats = 6 }: P) {
  const enter = useSpan(progress, 1, 1, beats),
    remove = useSpan(progress, 3, 3, beats),
    pack = useSpan(progress, 2, 2, beats);
  const catheter = useTransform([enter, remove], ([a, b]) => Number(a) * (1 - Number(b))),
    on = useBeatWindow(progress, 1, 3, beats),
    flow = useHoldFrom(progress, 4, beats),
    fill = useRange(pack, 0.6, 0.1);
  return (
    <Frame>
      <Vessel d={parent} width={32} />
      <path
        d="M342,288 L343,251 C302,215 327,140 389,139 C451,138 483,211 434,252 L379,280"
        fill="var(--bg-elev)"
        stroke={soft}
        strokeWidth="2"
      />
      <motion.ellipse cx="389" cy="198" rx="56" ry="51" fill={blood} style={{ opacity: fill }} />
      <PathDevice d={access} fraction={catheter} opacity={on} width={2.5} />
      <g data-implant="coil-mass">
        {Array.from({ length: 8 }, (_, i) => (
          <Coil key={i} index={i} progress={pack} />
        ))}
      </g>
      <motion.g style={{ opacity: flow }}>
        <Flow d={parent} width={4} />
      </motion.g>
    </Frame>
  );
}
import type { MotionValue } from "framer-motion";
function Coil({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const drawn = useTransform(progress, (v) => Math.max(0, Math.min(1, (v - index * 0.09) / 0.3)));
  return (
    <motion.ellipse
      cx="389"
      cy="198"
      rx={16 + index * 4}
      ry={12 + index * 3}
      transform={`rotate(${index * 28} 389 198)`}
      fill="none"
      stroke={stroke}
      strokeWidth="2"
      style={{ pathLength: drawn, opacity: drawn }}
    />
  );
}
