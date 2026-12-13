import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useRange,
  useTransform,
  motion,
  type P,
  stroke,
  soft,
  blood,
} from "./shared";
const access = "M450,540 C415,475 370,381 315,310 L300,160";
export function Evar({ progress, beats = 6 }: P) {
  const delivery = useSpan(progress, 1, 1, beats),
    remove = useSpan(progress, 4, 4, beats);
  const device = useTransform([delivery, remove], ([a, b]) => Number(a) * (1 - Number(b)));
  const deviceOn = useBeatWindow(progress, 1, 4, beats),
    main = useHoldFrom(progress, 2, beats),
    limb = useHoldFrom(progress, 3, beats),
    flow = useHoldFrom(progress, 4, beats);
  const sac = useRange(flow, 0.65, 0.2);
  const mainWidth = useRange(main, 0.2, 1),
    limbWidth = useRange(limb, 0.2, 1);
  return (
    <Frame>
      <path
        d="M265,70 L265,200 C210,230 196,322 250,367 L154,544 M335,70 L335,200 C390,230 404,322 350,367 L450,544"
        fill="none"
        stroke={soft}
        strokeWidth="2"
      />
      <path d="M300,100 L220,100 M300,100 L380,100" stroke={soft} strokeWidth="13" />
      <motion.path
        d="M265,204 C182,256 205,359 300,377 C395,359 418,256 335,204 Z"
        fill={blood}
        style={{ opacity: sac }}
      />
      <PathDevice d={access} fraction={device} opacity={deviceOn} width={6} />
      <motion.g
        style={{ opacity: main, scaleX: mainWidth, transformOrigin: "300px 260px" }}
        data-implant="main-graft"
      >
        <Vessel d="M300,150 L300,315 L440,535" width={47} />
        <path
          d="M279,155 L321,155 M279,183 L321,183 M279,210 L321,210 M279,237 L321,237 M279,264 L321,264 M279,291 L321,291"
          stroke={stroke}
          strokeWidth="2"
        />
      </motion.g>
      <motion.g
        style={{ opacity: limb, scaleX: limbWidth, transformOrigin: "300px 315px" }}
        data-implant="second-graft-limb"
      >
        <Vessel d="M300,315 L164,535" width={40} />
      </motion.g>
      <motion.g style={{ opacity: flow }}>
        <Flow d="M300,70 L300,315 L440,535" width={5} />
        <Flow d="M300,315 L164,535" width={4} />
      </motion.g>
    </Frame>
  );
}
