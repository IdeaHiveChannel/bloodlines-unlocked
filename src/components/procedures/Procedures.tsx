import { useLocale, useT } from "@/lib/i18n/react";
import { LocaleLink } from "../../components/locale-link";
import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { procedures, type Storyboard } from "../../lib/content";
import { procedureStages, stageIndex } from "../../lib/procedure-stages";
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
  const [current, setCurrent] = useState(0);
  const progress = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stages = procedureStages[storyboard];
  const stage = stages[current] ?? stages[0];
  const scrollMode = !reduced;
  useEffect(() => {
    const value = reduced ? 1 : scrollYProgress.get();
    progress.set(value);
    setCurrent(stageIndex(value, stages.length));
  }, [reduced, progress, scrollYProgress, stages.length]);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!reduced) progress.set(value);
  });
  useMotionValueEvent(progress, "change", (value) => setCurrent(stageIndex(value, stages.length)));
  const source = procedureAnimationSources[storyboard];
  if (!stage) return null;
  return (
    <div
      ref={ref}
      data-procedure-story={slug}
      data-testid={`procedure-story-${slug}`}
      data-current-stage={current}
      data-stage-count={stages.length}
      className={`procedure-chapter border-t border-border ${scrollMode ? "procedure-scroll-mode" : "procedure-reading-mode"}`}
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
              className={`procedure-explanation ${reduced ? "hidden" : ""}`}
              id={`procedure-stage-${slug}`}
              aria-live="off"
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
            {scrollMode ? (
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                {stages.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1 flex-1 rounded-full ${i <= current ? "bg-primary" : "bg-border"}`}
                  />
                ))}
              </div>
            ) : (
              <ol className="mt-6 space-y-5">
                {stages.map((s, i) => (
                  <li key={s.title}>
                    <h4 className="text-sm font-semibold">
                      {i + 1}. {ml ? s.titleMl : s.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {ml ? s.textMl : s.text}
                    </p>
                  </li>
                ))}
              </ol>
            )}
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
