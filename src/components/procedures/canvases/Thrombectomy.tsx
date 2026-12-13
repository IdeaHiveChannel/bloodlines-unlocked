import {
  Frame,
  Vessel,
  Flow,
  PathDevice,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useTransform,
  motion,
  type P,
  stroke,
  blood,
} from "./shared";
import { pointOnPath } from "../../../lib/procedure-geometry";
const artery = "M50,455 C150,443 235,380 305,308 C365,249 440,213 550,185";
const branch = "M305,308 C340,365 373,425 395,525";
export function Thrombectomy({ progress, beats = 6 }: P) {
  const reach = useSpan(progress, 1, 1, beats),
    deploy = useSpan(progress, 2, 2, beats),
    retrieve = useSpan(progress, 3, 3, beats);
  const catheterOn = useBeatWindow(progress, 1, 3, beats);
  const catheter = useTransform(
    [reach, deploy, retrieve],
    ([a, b, c]) => Number(a) * (0.87 - 0.19 * Number(b)) * (1 - Number(c)),
  );
  const aspiration = useHoldFrom(progress, 1, beats),
    flow = useHoldFrom(progress, 4, beats);
  const clotPosition = useTransform(retrieve, (v) => 0.77 - 0.6 * v);
  const x = useTransform(clotPosition, (v) => pointOnPath(artery, v).x),
    y = useTransform(clotPosition, (v) => pointOnPath(artery, v).y),
    rotate = useTransform(clotPosition, (v) => pointOnPath(artery, v).angle);
  const clotOn = useTransform(retrieve, (v) => (v < 0.95 ? 1 : 0));
  const retrieverOn = useBeatWindow(progress, 2, 3, beats);
  const expanded = useTransform(deploy, (v) => 0.15 + v * 0.85);
  return (
    <Frame>
      <Vessel d={artery} width={45} />
      <Vessel d={branch} width={25} />
      <motion.path
        d="M50,455 C125,446 183,417 229,379"
        fill="none"
        stroke="var(--ink-dim)"
        strokeWidth="8"
        style={{ opacity: aspiration }}
      />
      <PathDevice d={artery} fraction={catheter} opacity={catheterOn} />
      <motion.g
        style={{ opacity: clotOn, x, y, rotate, transformOrigin: "0px 0px" }}
        data-device="retrieved-clot"
      >
        <ellipse rx="33" ry="19" fill={blood} />
        <motion.g
          style={{ opacity: retrieverOn, scaleY: expanded }}
          stroke={stroke}
          strokeWidth="1.7"
          fill="none"
        >
          <ellipse rx="45" ry="20" />
          {[-25, -10, 5, 20].map((x) => (
            <path key={x} d={`M${x},-17 l15,34 M${x + 15},-17 l-15,34`} />
          ))}
        </motion.g>
      </motion.g>
      <motion.g style={{ opacity: flow }}>
        <Flow d={artery} width={5} />
        <Flow d={branch} width={3} />
      </motion.g>
    </Frame>
  );
}
