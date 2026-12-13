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
const main = "M190,85 C175,236 168,355 187,525";
const access = "M190,85 C175,236 168,355 175,380 C209,370 242,343 265,325";
const branches = [
  "M265,325 C285,290 308,272 341,276",
  "M265,325 C285,330 315,325 340,320",
  "M265,325 C285,356 306,366 335,361",
];
export function Genicular({ progress, beats = 6 }: P) {
  const select = useSpan(progress, 1, 1, beats),
    delivery = useSpan(progress, 2, 2, beats),
    withdraw = useSpan(progress, 4, 4, beats),
    reduction = useSpan(progress, 3, 3, beats);
  const catheter = useTransform([select, withdraw], ([a, b]) => Number(a) * (1 - Number(b))),
    on = useBeatWindow(progress, 1, 4, beats),
    blush = useRange(reduction, 0.6, 0.12);
  return (
    <Frame>
      <path
        d="M280,70 L276,258 Q247,301 290,312 L371,312 Q410,300 380,256 L377,70 M290,335 Q268,349 284,390 L282,535 M369,335 Q393,347 375,390 L378,535"
        fill="none"
        stroke={soft}
        strokeWidth="7"
      />
      <Vessel d={main} width={23} />
      <Vessel d="M175,380 C209,370 242,343 265,325" width={12} />
      {branches.map((d) => (
        <Vessel key={d} d={d} width={7} />
      ))}
      <motion.ellipse cx="317" cy="320" rx="67" ry="57" fill={blood} style={{ opacity: blush }} />
      <PathDevice d={access} fraction={catheter} opacity={on} width={2.5} />
      <EmbolicParticles paths={branches} delivery={delivery} />
      <Flow d={main} width={2} />
    </Frame>
  );
}
