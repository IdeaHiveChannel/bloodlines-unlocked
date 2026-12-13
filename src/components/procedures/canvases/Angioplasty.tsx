import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  PathBalloon,
  useSpan,
  useHoldFrom,
  useBeatWindow,
  useRange,
  useTransform,
  motion,
  type P,
  stroke,
  blood,
} from "./shared";
const artery = "M50,310 C180,310 260,310 550,310";
export function Angioplasty({ progress, beats = 7 }: P) {
  const wireIn = useSpan(progress, 1, 1, beats);
  const removal = useSpan(progress, 5, 5, beats);
  const wire = useTransform([wireIn, removal], ([a, b]) => Number(a) * (1 - Number(b)));
  const balloonIn = useSpan(progress, 2, 2, beats);
  const balloon = useTransform(
    [balloonIn, removal],
    ([a, b]) => Number(a) * 0.53 * (1 - Number(b)),
  );
  const inflate = useSpan(progress, 3, 3, beats);
  const deflate = useSpan(progress, 4, 4, beats);
  const radius = useTransform([inflate, deflate], ([a, b]) => 5 + 35 * Number(a) * (1 - Number(b)));
  const plaque = useRange(inflate, 1, 0.22);
  const wireOn = useBeatWindow(progress, 1, 5, beats);
  const balloonOn = useBeatWindow(progress, 2, 5, beats);
  const stent = useHoldFrom(progress, 4, beats);
  const stentOpen = useRange(stent, 0.3, 1);
  const flow = useHoldFrom(progress, 6, beats);
  return (
    <Frame>
      <Vessel d={artery} width={94} />
      <motion.g style={{ scaleY: plaque, transformOrigin: "315px 263px" }}>
        <path d="M240,263 Q315,321 390,263 Z" fill={blood} />
      </motion.g>
      <motion.g style={{ scaleY: plaque, transformOrigin: "315px 357px" }}>
        <path d="M240,357 Q315,300 390,357 Z" fill={blood} />
      </motion.g>
      <PathDevice d={artery} fraction={wire} opacity={wireOn} width={1.6} />
      <PathBalloon d={artery} fraction={balloon} radius={radius} opacity={balloonOn} length={68} />
      <motion.g
        style={{ opacity: stent, scaleY: stentOpen, transformOrigin: "315px 310px" }}
        stroke={stroke}
        strokeWidth="1.6"
        fill="none"
        data-implant="stent"
      >
        <rect x="240" y="267" width="150" height="86" rx="6" />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={`M${240 + i * 21},267 l21,43 l-21,43 M${261 + i * 21},267 l-21,43 l21,43`}
          />
        ))}
      </motion.g>
      <motion.g style={{ opacity: flow }}>
        <Flow d={artery} width={5} />
      </motion.g>
    </Frame>
  );
}
