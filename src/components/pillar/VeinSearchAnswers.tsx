import { LocaleLink } from "../locale-link";
import { useLocale } from "../../lib/i18n/react";
import { veinAnswers } from "../../lib/seo/vein-answers";
import { clinicalSources } from "../../lib/seo/clinical-sources";

export function VeinSearchAnswers({ guide }: { guide: "condition" | "procedure" }) {
  const locale = useLocale();
  const ml = locale === "ml";
  return (
    <section
      aria-label={
        ml ? "ചികിത്സയെക്കുറിച്ചുള്ള വ്യക്തമായ ഉത്തരങ്ങൾ" : "Clear answers about vein treatment"
      }
      className="my-12 space-y-10"
    >
      <p className="text-label text-[var(--accent)]">
        {ml ? "തീരുമാനിക്കുന്നതിനുമുമ്പ് അറിയേണ്ടത്" : "Before you decide"}
      </p>
      {veinAnswers(guide, locale).map((answer) => (
        <article
          key={answer.id}
          id={answer.id}
          className="scroll-mt-36 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8"
        >
          <h2 className="text-h2 max-w-3xl">{answer.q}</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-small leading-relaxed text-[var(--ink-dim)]">
            {answer.paragraphs.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
            {answer.checklist && (
              <ul className="list-disc space-y-2 pl-5">
                {answer.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {answer.paragraphs.slice(2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </article>
      ))}
      <aside className="max-w-3xl space-y-4 text-small leading-relaxed text-[var(--ink-dim)]">
        <p>
          {ml
            ? "സിരയിൽ നിന്നുള്ള രക്തസ്രാവത്തിന് ഉടൻ വൈദ്യപരിശോധന വേണം. ഒരു കാൽ പെട്ടെന്ന് വേദനയോടെ വീർക്കുമ്പോൾ രക്തക്കട്ടയുണ്ടോ എന്ന് അടിയന്തരമായി പരിശോധിക്കണം. കാലിലെ ലക്ഷണങ്ങളോടൊപ്പം നെഞ്ചുവേദനയോ ശ്വാസംമുട്ടലോ ഉണ്ടെങ്കിൽ സാധാരണ അപ്പോയിന്റ്മെന്റിനായി കാത്തിരിക്കരുത്; 112 വിളിക്കുകയോ അടിയന്തര ചികിത്സ തേടുകയോ ചെയ്യുക."
            : "Bleeding varicose veins require immediate medical assessment. Sudden painful swelling of one leg needs urgent assessment for a possible clot. Chest pain or breathlessness with leg symptoms is an emergency: call 112 or seek emergency care immediately, not routine booking."}
        </p>
        <p>
          {ml
            ? "ഇത് പൊതുവായ രോഗിവിവരമാണ്; വ്യക്തിഗത വൈദ്യോപദേശത്തിന് പകരമല്ല. മാർഗനിർദേശങ്ങൾ ഈ പ്രാക്ടീസിനുള്ള അംഗീകാരമോ ഡോക്ടറുടെ റാങ്കിങ്ങിന്റെ തെളിവോ അല്ല."
            : "This is general patient education, not individual medical advice. Clinical guidance is not an endorsement of this practice or evidence of a provider ranking."}
        </p>
        <ul className="space-y-2">
          {(clinicalSources["varicose-veins"] ?? []).map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                {source.name} ↗
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          <LocaleLink
            to="/contact"
            className="inline-flex min-h-12 items-center rounded-full border border-white/[0.14] px-5 py-3 underline underline-offset-4"
          >
            {ml ? "കൺസൾട്ടേഷൻ വിവരങ്ങൾ ചോദിക്കാം" : "Enquire about an assessment"}
          </LocaleLink>
          {guide === "condition" ? (
            <LocaleLink
              to="/procedures/$slug"
              params={{ slug: "varicose-vein-ablation" }}
              hash="laser-treatment-cost"
              className="inline-flex min-h-12 items-center px-2 py-3 underline underline-offset-4"
            >
              {ml
                ? "ലേസർ ചികിത്സയും ചെലവിനെക്കുറിച്ചുള്ള വിവരങ്ങളും"
                : "Laser treatment and cost guidance"}
            </LocaleLink>
          ) : (
            <LocaleLink
              to="/conditions/$slug"
              params={{ slug: "varicose-veins" }}
              className="inline-flex min-h-12 items-center px-2 py-3 underline underline-offset-4"
            >
              {ml
                ? "മംഗലാപുരത്തെയും കാസർകോട്ടെയും രോഗികൾക്കുള്ള ചികിത്സാമാർഗങ്ങൾ"
                : "Treatment choices for Mangalore and Kasaragod patients"}
            </LocaleLink>
          )}
        </div>
      </aside>
    </section>
  );
}
