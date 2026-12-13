import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  EmbolicParticles,
  useSpan,
  useBeatWindow,
  useRange,
  useTransform,
  motion,
  type P,
  soft,
  blood,
} from "./shared";
const left = "M70,520 C90,414 115,318 150,300 C192,291 210,322 238,341";
const right = "M70,520 C90,414 115,318 150,300 C202,236 352,231 438,284 C475,308 441,350 377,343";
const leftBranches = ["M238,341 C261,325 280,321 289,339", "M238,341 C260,366 275,399 290,402"];
const rightBranches = ["M377,343 C353,323 332,326 325,341", "M377,343 C357,370 345,390 326,402"];
export function ProstateEmbolization({ progress, beats = 7 }: P) {
  const first = useSpan(progress, 1, 1, beats),
    deliveryA = useSpan(progress, 2, 2, beats),
    second = useSpan(progress, 3, 3, beats),
    deliveryB = useSpan(progress, 4, 4, beats);
  const firstOut = useTransform(second, (v) => 1 - v),
    firstFraction = useTransform([first, firstOut], ([a, b]) => Number(a) * Number(b));
  const removal = useSpan(progress, 5, 5, beats),
    secondFraction = useTransform([second, removal], ([a, b]) => Number(a) * (1 - Number(b)));
  const firstOn = useBeatWindow(progress, 1, 3, beats),
    secondOn = useBeatWindow(progress, 3, 5, beats),
    late = useSpan(progress, 6, 6, beats),
    size = useRange(late, 1, 0.87),
    channel = useRange(late, 4, 7);
  const reduction = useSpan(progress, 5, 5, beats),
    blush = useRange(reduction, 0.5, 0.1);
  return (
    <Frame>
      <path
        d="M210,160 C250,108 359,100 397,156 C440,222 383,263 301,264 C229,264 175,222 210,160 Z"
        fill="var(--bg-elev)"
        stroke={soft}
        strokeWidth="2"
      />
      <motion.g style={{ scale: size, transformOrigin: "308px 366px" }}>
        <ellipse
          cx="308"
          cy="366"
          rx="88"
          ry="66"
          fill="var(--bg-elev-2)"
          stroke={soft}
          strokeWidth="2"
        />
        <motion.ellipse cx="308" cy="366" rx="86" ry="64" fill={blood} style={{ opacity: blush }} />
      </motion.g>
      <motion.path
        d="M308,264 L308,530"
        stroke="var(--ink-dim)"
        fill="none"
        strokeWidth={channel}
      />
      <Vessel d={left} width={12} />
      <Vessel d="M150,300 C202,236 352,231 438,284 C475,308 441,350 377,343" width={12} />
      {[...leftBranches, ...rightBranches].map((d) => (
        <Vessel key={d} d={d} width={6} />
      ))}
      <PathDevice d={left} fraction={firstFraction} opacity={firstOn} width={2} />
      <PathDevice d={right} fraction={secondFraction} opacity={secondOn} width={2} />
      <EmbolicParticles paths={leftBranches} delivery={deliveryA} />
      <EmbolicParticles paths={rightBranches} delivery={deliveryB} />
    </Frame>
  );
}
