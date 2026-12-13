import {
  Frame,
  Vessel,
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
const left = "M70,530 C85,405 116,340 151,303 C192,280 212,310 237,332";
const right = "M70,530 C85,405 116,340 151,303 C202,227 368,225 437,295 C471,330 426,370 383,346";
const leftBranches = ["M237,332 C256,310 259,282 261,269", "M237,332 C251,358 265,382 283,382"];
const rightBranches = ["M383,346 C361,318 352,302 348,278", "M383,346 C358,354 345,372 333,386"];
export function FibroidEmbolization({ progress, beats = 7 }: P) {
  const select = useSpan(progress, 1, 1, beats),
    a = useSpan(progress, 2, 2, beats),
    second = useSpan(progress, 3, 3, beats),
    b = useSpan(progress, 4, 4, beats),
    remove = useSpan(progress, 5, 5, beats);
  const first = useTransform([select, second], ([v, w]) => Number(v) * (1 - Number(w))),
    opposite = useTransform([second, remove], ([v, w]) => Number(v) * (1 - Number(w)));
  const firstOn = useBeatWindow(progress, 1, 3, beats),
    secondOn = useBeatWindow(progress, 3, 5, beats),
    reduction = useSpan(progress, 5, 5, beats),
    later = useSpan(progress, 6, 6, beats),
    size = useRange(later, 1, 0.8),
    blush = useRange(reduction, 0.7, 0.2);
  return (
    <Frame>
      <path
        d="M199,220 C253,174 361,174 407,223 C450,279 410,380 361,417 L338,438 L334,521 L277,521 L276,438 C225,413 182,346 178,290 C175,256 183,237 199,220 Z"
        fill="var(--bg-elev)"
        stroke={soft}
        strokeWidth="2"
      />
      <path
        d="M199,220 Q162,188 129,203 M407,223 Q442,188 474,203"
        fill="none"
        stroke={soft}
        strokeWidth="3"
      />
      <Vessel d={left} width={12} />
      <Vessel d="M151,303 C202,227 368,225 437,295 C471,330 426,370 383,346" width={12} />
      {[...leftBranches, ...rightBranches].map((d) => (
        <Vessel key={d} d={d} width={6} />
      ))}
      <motion.g style={{ scale: size, transformOrigin: "304px 322px" }}>
        {[
          [261, 269, 37],
          [348, 278, 27],
          [305, 378, 39],
        ].map(([x, y, r]) => (
          <g key={x}>
            <motion.circle cx={x} cy={y} r={r} fill={blood} style={{ opacity: blush }} />
            <circle cx={x} cy={y} r={r} fill="none" stroke={blood} strokeWidth="2" />
          </g>
        ))}
      </motion.g>
      <PathDevice d={left} fraction={first} opacity={firstOn} width={2} />
      <PathDevice d={right} fraction={opposite} opacity={secondOn} width={2} />
      <EmbolicParticles paths={leftBranches} delivery={a} />
      <EmbolicParticles paths={rightBranches} delivery={b} />
    </Frame>
  );
}
