import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  PathBalloon,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useTransform,
  useRange,
  motion,
  type P,
  blood,
} from "./shared";
const artery = "M50,500 C150,488 229,440 286,388";
const vein = "M286,388 C344,347 424,326 550,312";
const access = "M302,378 C344,347 424,326 550,312";
export function Fistuloplasty({ progress, beats = 6 }: P) {
  const advance = useSpan(progress, 1, 1, beats),
    withdraw = useSpan(progress, 3, 3, beats),
    inflate = useSpan(progress, 2, 2, beats);
  const wire = useTransform([advance, withdraw], ([a, b]) => Number(a) * (1 - Number(b))),
    wireOn = useBeatWindow(progress, 1, 3, beats);
  const balloonIn = useTransform(inflate, (v) => Math.min(1, v * 3) * 0.47),
    balloon = useTransform([balloonIn, withdraw], ([a, b]) => Number(a) * (1 - Number(b)));
  const radius = useTransform(
    [inflate, withdraw],
    ([a, b]) => 4 + 19 * Math.max(0, (Number(a) - 0.33) / 0.67) * (1 - Number(b)),
  );
  const on = useBeatWindow(progress, 2, 3, beats),
    plaque = useRange(inflate, 1, 0.2),
    flow = useHoldFrom(progress, 4, beats);
  return (
    <Frame>
      <Vessel d={artery} width={29} />
      <Vessel d={vein} width={54} />
      <motion.g style={{ scaleY: plaque, transformOrigin: "413px 338px" }}>
        <path d="M376,310 Q413,350 448,306 L448,318 Q413,329 376,322 Z" fill={blood} />
        <path d="M376,364 Q413,325 448,359 L448,348 Q413,341 376,351 Z" fill={blood} />
      </motion.g>
      <circle cx="302" cy="378" r="5" fill="var(--ink-dim)" />
      <PathDevice d={access} fraction={wire} opacity={wireOn} width={1.7} />
      <PathBalloon d={access} fraction={balloon} radius={radius} opacity={on} length={34} />
      <motion.g style={{ opacity: flow }}>
        <Flow d={artery} width={3} />
        <Flow d={vein} width={5} />
      </motion.g>
    </Frame>
  );
}
