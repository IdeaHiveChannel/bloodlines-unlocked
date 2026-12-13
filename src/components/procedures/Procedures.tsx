import { useLocale, useT } from "@/lib/i18n/react";
import { LocaleLink } from "../../components/locale-link";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import { procedures, type Storyboard } from "../../lib/content";
import { procedureStages, stageIndex, stageProgress } from "../../lib/procedure-stages";
import { StoryboardCanvas } from "./canvases";
import { procedureAnimationSources } from "../../lib/seo/clinical-sources";

const storyboardBySlug = new Map(procedures.map((p) => [p.slug, p.storyboard]));
export function Procedures() {
  const t = useT();
  const ml = useLocale() === "ml";
  return (
    <section data-motion-skip className="relative bg-background">
      <div className="shell pb-8 pt-16 sm:pb-10 sm:pt-24">
        <p className="text-label">{t.proceduresPage.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl text-h1">{t.proceduresPage.h2}</h2>
        <p className="mt-4 max-w-xl text-body text-muted-foreground">
          {t.proceduresPage.description}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {ml
            ? "ലളിതമായ പഠന ചിത്രങ്ങൾ — രോഗികളുടെ സ്കാനുകളല്ല. ശരീരഘടനയും ചികിത്സയും ഫലവും വ്യക്തികളിൽ വ്യത്യാസപ്പെടാം."
            : "Simplified educational illustrations — not patient scans. Anatomy, treatment and outcomes vary."}
        </p>
      </div>
      {t.proceduresPage.list.map((p, index) => {
        const storyboard = storyboardBySlug.get(p.slug);
        return storyboard ? (
          <ProcedureStory
            key={p.slug}
            index={index}
            slug={p.slug}
            name={p.name}
            oneLiner={p.oneLiner}
            storyboard={storyboard}
          />
        ) : null;
      })}
      <div className="shell pb-16">
        <LocaleLink to="/procedures" className="text-label underline underline-offset-4">
          {t.proceduresPage.seeEvery}
        </LocaleLink>
      </div>
    </section>
  );
}
function ProcedureStory({
  index,
  slug,
  name,
  oneLiner,
  storyboard,
}: {
  index: number;
  slug: string;
  name: string;
  oneLiner: string;
  storyboard: Storyboard;
}) {
  const t = useT(),
    ml = useLocale() === "ml",
    reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount: "some", margin: "0px" });
  const [desktop, setDesktop] = useState(false);
  const [manual, setManual] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const progress = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stages = procedureStages[storyboard];
  const stage = stages[current] ?? stages[0];
  const scrollMode = desktop && !reduced;
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (manual !== null) return;
    progress.set(scrollMode ? scrollYProgress.get() : stageProgress(0, stages.length));
  }, [scrollMode, manual, progress, scrollYProgress, stages.length]);
  useEffect(() => () => animation.current?.stop(), []);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (scrollMode && manual === null) progress.set(value);
  });
  useMotionValueEvent(progress, "change", (value) => setCurrent(stageIndex(value, stages.length)));
  const select = (value: number) => {
    const next = Math.max(0, Math.min(stages.length - 1, value));
    animation.current?.stop();
    setManual(next);
    // Text switches only when the matching visual stage boundary is reached.
    const target = stageProgress(next, stages.length);
    if (reduced) progress.set(target);
    else animation.current = animate(progress, target, { duration: 0.6, ease: "easeInOut" });
  };
  const resume = () => {
    animation.current?.stop();
    setManual(null);
    progress.set(scrollYProgress.get());
  };
  const source = procedureAnimationSources[storyboard];
  if (!stage) return null;
  const previousLabel = ml ? "മുൻ ഘട്ടം" : "Previous stage";
  const nextLabel = ml ? "അടുത്ത ഘട്ടം" : "Next stage";
  return (
    <div
      ref={ref}
      data-procedure-story={slug}
      data-current-stage={current}
      data-stage-count={stages.length}
      className={`procedure-chapter border-t border-border ${scrollMode ? "procedure-scroll-mode" : "procedure-step-mode"}`}
    >
      <div className="procedure-sticky">
        <div className="procedure-layout shell grid min-w-0 items-center gap-6 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <p className="text-label">
              {t.proceduresPage.procedure} {String(index + 1).padStart(2, "0")}
            </p>
            <LocaleLink to="/procedures/$slug" params={{ slug }} className="group">
              <h3 className="mt-3 text-h2 text-foreground transition-colors group-hover:text-primary">
                {name}
              </h3>
            </LocaleLink>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {oneLiner}
            </p>
          </div>
          <div className="procedure-scene relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-lg border border-border bg-card lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[480px]">
            <StoryboardCanvas
              storyboard={storyboard}
              progress={progress}
              beats={stages.length}
              active={active}
              title={`${name} — ${ml ? stage.titleMl : stage.title}`}
              description={ml ? stage.textMl : stage.text}
            />
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <div
              className="procedure-explanation"
              id={`procedure-stage-${slug}`}
              aria-live={manual === null ? "off" : "polite"}
              aria-atomic="true"
            >
              <p className="text-xs font-medium text-primary">
                {ml ? "ഘട്ടം" : "Step"} {current + 1} / {stages.length}
              </p>
              <h4 className="mt-3 text-lg font-semibold leading-snug tracking-normal">
                {ml ? stage.titleMl : stage.title}
              </h4>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {ml ? stage.textMl : stage.text}
              </p>
            </div>
            <div
              className="procedure-stage-controls mt-4 flex min-w-0 items-center gap-2"
              role="group"
              aria-label={name}
            >
              <Button
                variant="outline"
                size="icon"
                className="size-11 shrink-0"
                aria-label={previousLabel}
                title={previousLabel}
                aria-controls={`procedure-stage-${slug}`}
                disabled={current === 0}
                onClick={() => select(current - 1)}
              >
                <ArrowLeft />
              </Button>
              <div className="flex min-w-0 flex-1 justify-center gap-1.5">
                {stages.map((s, i) => (
                  <Button
                    key={s.title}
                    variant="ghost"
                    size="icon"
                    className="h-11 min-w-0 flex-1 rounded-sm px-0 hover:bg-muted"
                    aria-label={`${ml ? "ഘട്ടം" : "Step"} ${i + 1}: ${ml ? s.titleMl : s.title}`}
                    title={ml ? s.titleMl : s.title}
                    aria-current={i === current ? "step" : undefined}
                    aria-controls={`procedure-stage-${slug}`}
                    onClick={() => select(i)}
                  >
                    <span
                      className={`block h-1.5 w-full rounded-full ${i <= current ? "bg-primary" : "bg-border"}`}
                    />
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                className="size-11 shrink-0"
                aria-label={nextLabel}
                title={nextLabel}
                aria-controls={`procedure-stage-${slug}`}
                disabled={current === stages.length - 1}
                onClick={() => select(current + 1)}
              >
                <ArrowRight />
              </Button>
              {scrollMode && manual !== null && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 shrink-0"
                  aria-label={ml ? "സ്ക്രോളിനൊപ്പം തുടരുക" : "Resume scroll animation"}
                  title={ml ? "സ്ക്രോളിനൊപ്പം തുടരുക" : "Resume scroll animation"}
                  onClick={resume}
                >
                  <RotateCcw />
                </Button>
              )}
            </div>
            {source && (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-xs leading-relaxed text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {ml ? "ചികിത്സയെക്കുറിച്ചുള്ള വിവരങ്ങൾ" : "Procedure reference"} · {source.name}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
