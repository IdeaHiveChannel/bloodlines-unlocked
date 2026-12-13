import {
  Frame,
  UltrasoundSector,
  PathDevice,
  useSpan,
  useBeatWindow,
  useHoldFrom,
  useRange,
  useTransform,
  motion,
  type P,
  contrast,
  stroke,
} from "./shared";
const access = "M120,170 L335,325";
export function MicrowaveAblation({ progress, beats = 6 }: P) {
  const insert = useSpan(progress, 1, 1, beats),
    withdraw = useSpan(progress, 3, 3, beats),
    heat = useSpan(progress, 2, 2, beats);
  const device = useTransform([insert, withdraw], ([a, b]) => Number(a) * (1 - Number(b))),
    on = useBeatWindow(progress, 1, 3, beats),
    zone = useRange(heat, 40, 82),
    opacity = useHoldFrom(progress, 2, beats);
  return (
    <Frame>
      <UltrasoundSector />
      <path
        d="M115,280 C175,199 376,180 465,246 C526,300 490,420 394,450 C260,480 127,419 115,280 Z"
        fill="var(--bg-elev-2)"
        stroke="var(--ink-dim)"
        strokeWidth="1.6"
      />
      <circle cx="335" cy="325" r="43" fill="var(--ink-muted)" opacity="0.5" />
      <circle cx="335" cy="325" r="43" stroke={contrast} fill="none" strokeDasharray="5 6" />
      <motion.circle
        cx="335"
        cy="325"
        r={zone}
        fill="var(--accent-soft)"
        fillOpacity="0.15"
        stroke={stroke}
        style={{ opacity }}
        data-treatment-zone="intended"
      />
      <PathDevice d={access} fraction={device} opacity={on} width={4} />
    </Frame>
  );
}
