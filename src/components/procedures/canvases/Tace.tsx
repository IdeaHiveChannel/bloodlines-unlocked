import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  EmbolicParticles,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useRange,
  useTransform,
  motion,
  type P,
  soft,
  blood,
} from "./shared";
const feeder = "M60,480 C155,459 226,370 290,325 C332,295 352,282 370,270";
const branches = [
  "M370,270 C390,247 400,229 427,226",
  "M370,270 C400,264 430,265 459,264",
  "M370,270 C392,288 411,303 438,309",
];
export function Tace({ progress, beats = 6 }: P) {
  const select = useSpan(progress, 1, 1, beats),
    delivery = useSpan(progress, 2, 2, beats),
    withdrawal = useSpan(progress, 4, 4, beats);
  const catheter = useTransform([select, withdrawal], ([a, b]) => Number(a) * (1 - Number(b))),
    on = useBeatWindow(progress, 1, 4, beats);
  const reduction = useSpan(progress, 3, 3, beats),
    blush = useRange(reduction, 0.8, 0.2),
    early = useTransform(reduction, (v) => 1 - v);
  return (
    <Frame>
      <path
        d="M90,220 C160,140 330,130 445,165 C530,187 549,275 510,360 C475,432 360,474 235,455 C145,445 80,364 90,220 Z"
        fill="var(--bg-elev)"
        stroke={soft}
        strokeWidth="2"
      />
      <Vessel d={feeder} width={18} />
      {branches.map((d) => (
        <Vessel key={d} d={d} width={8} />
      ))}
      <motion.circle cx="426" cy="265" r="58" fill={blood} style={{ opacity: blush }} />
      <circle cx="426" cy="265" r="58" fill="none" stroke={blood} strokeWidth="2" />
      <motion.g style={{ opacity: early }}>
        <Flow d={feeder} />
        {branches.map((d) => (
          <Flow key={d} d={d} width={2} />
        ))}
      </motion.g>
      <PathDevice d={feeder} fraction={catheter} opacity={on} />
      <EmbolicParticles paths={branches} delivery={delivery} />
    </Frame>
  );
}
