import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useRange,
  motion,
  type P,
  soft,
  stroke,
  blood,
} from "./shared";
const hepatic = "M328,65 C330,156 295,198 258,246";
const portal = "M190,535 C237,450 275,378 310,330 C350,311 381,292 410,265";
const access = "M328,65 C330,156 295,198 258,246";
const tract = "M258,246 L310,330";
export function Tips({ progress, beats = 6 }: P) {
  const catheter = useSpan(progress, 1, 1, beats),
    needle = useSpan(progress, 2, 2, beats),
    on = useBeatWindow(progress, 1, 3, beats),
    needleOn = useBeatWindow(progress, 2, 3, beats);
  const shunt = useHoldFrom(progress, 3, beats),
    flow = useHoldFrom(progress, 4, beats),
    varices = useRange(flow, 0.8, 0.3);
  return (
    <Frame>
      <path
        d="M105,219 C190,140 365,137 470,202 C540,247 514,358 419,423 C309,483 147,454 109,357 C90,301 90,261 105,219 Z"
        fill="var(--bg-elev)"
        stroke={soft}
        strokeWidth="2"
      />
      <Vessel d={hepatic} width={24} />
      <Vessel d={portal} width={30} />
      <Vessel d="M258,246 C226,272 211,300 198,330" width={17} />
      <motion.g style={{ opacity: varices }} stroke={blood} strokeWidth="6" fill="none">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${430 + i * 20},410 c-20,25 20,35 0,60 s20,35 0,60`} />
        ))}
      </motion.g>
      <PathDevice d={access} fraction={catheter} opacity={on} width={3} />
      <PathDevice d={tract} fraction={needle} opacity={needleOn} width={2} />
      <motion.g style={{ opacity: shunt }} data-implant="covered-shunt">
        <Vessel d={tract} width={25} />
        <path
          d="M247,253 L269,239 M257,270 L279,256 M268,287 L289,273 M278,304 L300,290 M288,321 L310,307"
          stroke={stroke}
          strokeWidth="2"
        />
      </motion.g>
      <motion.g style={{ opacity: flow }}>
        <Flow d="M190,535 C237,450 275,378 310,330 L258,246 C295,198 330,156 328,65" width={4} />
      </motion.g>
    </Frame>
  );
}
