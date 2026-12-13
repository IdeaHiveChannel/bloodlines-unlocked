import { LocaleLink } from "../../components/locale-link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import portraitAsset from "../../assets/dr-mandeep-sagar.webp.asset.json";
import heroBg from "../../assets/hero-bg.jpg";
import { ArrowRight } from "lucide-react";
import { useT } from "../../lib/i18n/react";
import { useTx } from "../../lib/i18n/tx";


export function Hero() {
  const t = useT();
  const tx = useTx();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section
      ref={ref}
      data-motion-skip
      className="home-hero relative w-full overflow-hidden bg-background lg:h-[calc(100dvh-var(--ticker-h))] lg:min-h-[720px]"
    >
      {/* Layer 1: cinematic bg */}
      <motion.div style={reduced ? undefined : { scale: bgScale }} className="absolute inset-0">
        <img src={heroBg} alt="" className="h-full w-full object-cover opacity-25 grayscale-[20%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,22,0.6)_0%,rgba(5,11,22,0.92)_100%)]" />
      </motion.div>

      {/* Layer 2: particles */}
      <Particles />

      {/* Content grid */}

      <div className="home-hero-grid shell relative z-10 grid h-full min-w-0 grid-cols-1 gap-4 pb-8 pt-24 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-x-6 sm:pt-32 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-12 lg:pt-32 lg:pb-16">
        {/* Left: content */}
        <motion.div style={reduced ? undefined : { y: headlineY, opacity: headlineOpacity }} className="home-hero-copy min-w-0">
          <div className="flex items-center gap-3 html-ml:lg:gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
            <h2 className="text-label html-ml:lg:text-[0.7rem]">{tx(t.hero.eyebrow)}</h2>
          </div>
          <h1 className="mt-3 text-h1 sm:mt-5 text-balance font-bold leading-[1.1] tracking-normal text-foreground lg:text-[2.85rem] html-ml:lg:text-[2.4rem] html-ml:lg:leading-[1.3] whitespace-pre-line">
            {tx(t.hero.h1)}
          </h1>
          <div className="mt-3 text-h3 font-medium text-muted-foreground lg:text-[1.5rem] html-ml:lg:text-[1.3rem]">
            {tx(t.hero.location)}
          </div>
          <p className="mt-3 max-w-xl text-body font-medium text-primary sm:mt-5 lg:text-[1.0625rem] html-ml:lg:text-[0.95rem] html-ml:lg:leading-relaxed whitespace-pre-line">
            {tx(t.hero.supporting)}
          </p>
          <p className="mt-3 max-w-lg text-body leading-relaxed text-[var(--ink-dim)] hidden sm:block lg:text-[1rem] html-ml:lg:text-[0.9rem] html-ml:lg:leading-relaxed">
            {tx(t.hero.description)}
          </p>
        </motion.div>
          <div className="home-hero-actions flex min-w-0 flex-col gap-3 sm:col-start-1 sm:row-start-2 sm:items-start lg:flex-row lg:flex-wrap lg:items-center lg:gap-5">
            <LocaleLink to="/contact" data-cursor="link" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-8 py-3.5 text-button text-white shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)] hover:brightness-110 transition-all">
              {tx(t.hero.secondaryCTA)}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </LocaleLink>
            <LocaleLink to="/conditions" data-cursor="link" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-button text-[var(--ink)] hover:bg-white/10 transition-colors">
              {tx(t.hero.primaryCTA)}
              <ArrowRight size={16} className="opacity-0 -ml-2 transition-all group-hover:opacity-100 group-hover:ml-0" />
            </LocaleLink>
          </div>

        {/* Right: portrait */}
        <motion.div style={reduced ? undefined : { y: portraitY, scale: portraitScale }} className="home-hero-portrait relative row-start-2 flex min-w-0 justify-center sm:col-start-2 sm:row-span-2 sm:row-start-1 lg:self-center">
          <div className="home-hero-portrait-frame relative mx-auto h-[184px] w-full max-w-[240px] sm:h-[320px] sm:max-w-[300px] lg:h-[500px] lg:max-w-[380px]">
            <img src={portraitAsset.url} alt={tx("Dr. Mandeep Sagar, interventional radiologist")}
              className="absolute inset-0 h-full w-full object-contain object-bottom select-none"
              style={{
                filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))",
              }}
              draggable={false}
            />
          </div>
        </motion.div>
      </div>



      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex opacity-60">
        <span className="text-[0.625rem] uppercase tracking-[0.2em]">{t.common.scroll}</span>
        <svg viewBox="0 0 2 60" width="2" height="60">
          <line x1="1" y1="0" x2="1" y2="60" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="1" y1="0" x2="1" y2="15" stroke="var(--accent)" strokeWidth="1"
            strokeDasharray="15 45" style={{ animation: "flowDown 2.4s linear infinite" }} />
        </svg>
        <style>{`@keyframes flowDown { 0% { stroke-dashoffset: -60; } 100% { stroke-dashoffset: 0; } }`}</style>
      </div>
    </section>
  );
}

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-50">
      {Array.from({ length: 18 }).map((_, i) => {
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const dur = 18 + (i % 8) * 3;
        const size = 1 + (i % 3);
        return (
          <span key={i} className="absolute rounded-full bg-[var(--accent)]"
            style={{
              left: `${left}%`, top: `${top}%`, width: size, height: size,
              filter: `blur(${(i % 3) + 1}px)`,
              opacity: 0.35,
              animation: `floatY ${dur}s ease-in-out ${i * 0.3}s infinite alternate`,
            }} />
        );
      })}
      <style>{`@keyframes floatY { from { transform: translate3d(0,0,0); } to { transform: translate3d(20px,-40px,0); } }`}</style>
    </div>
  );
}
