import { useTx } from "@/lib/i18n/tx";
import { LocaleLink } from "../components/locale-link";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPillar } from "../lib/i18n/data";
import { localePath } from "../lib/i18n";
import { PillarPage } from "../components/pillar/PillarPage";
import { pillarSeoFor } from "../lib/seo/pillar-seo";
import { veinMetadata, veinAnswerFaqs } from "../lib/seo/vein-answers";
import { clinicalSources } from "../lib/seo/clinical-sources";

const SITE = "https://vascularcaredr.com";

export const Route = createFileRoute("/{-$locale}/conditions/$slug")({
  head: ({ params }) => {
    const locale = params.locale === "ml" ? "ml" : "en";
    const p = getPillar(params.slug, locale);
    if (!p) {
      return { meta: [{ title: locale === "ml" ? "രോഗാവസ്ഥ കണ്ടെത്താനായില്ല" : "Condition not found" }, { name: "robots", content: "noindex" }] };
    }
    const veinMeta = p.slug === "varicose-veins" ? veinMetadata("condition", locale) : undefined;
    const title = `${p.title} — treatment | Dr. Mandeep Sagar`;
    const url = `${SITE}${localePath(`/conditions/${p.slug}`, locale)}`;
    return {
      meta: [
        { title: veinMeta?.title ?? (title.length > 60 ? `${p.title} — Dr. Mandeep Sagar`.slice(0, 60) : title) },
        { name: "description", content: veinMeta?.description ?? p.summary.slice(0, 158) },
        { property: "og:title", content: veinMeta?.title ?? `${p.title} — Dr. Mandeep Sagar` },
        { property: "og:description", content: veinMeta?.description ?? p.summary.slice(0, 158) },
        { property: "og:type", content: "article" },
        { property: "og:locale", content: locale === "ml" ? "ml_IN" : "en_IN" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: p.title,
            description: p.summary,
            url,
            inLanguage: locale,
            publisher: { "@id": `${SITE}/#practice` },
            citation: (clinicalSources[p.slug] ?? []).map((source) => source.url),
            about: {
              "@type": "MedicalCondition",
              name: p.title,
              signOrSymptom: p.symptoms.slice(0, 8).map((s) => ({ "@type": "MedicalSymptom", name: s })),
              possibleTreatment: p.treatments.slice(0, 8).map((t) => ({
                "@type": "MedicalTherapy",
                name: t.name,
              })),
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              ...p.faqs,
              ...(p.slug === "varicose-veins" ? veinAnswerFaqs("condition", locale) : []),
              ...(pillarSeoFor(params.slug)?.searchFaqs ?? []).map((f) =>
                locale === "ml" ? { q: f.qMl, a: f.aMl } : { q: f.q, a: f.a },
              ),
            ].map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}${localePath("/", locale)}` },
              { "@type": "ListItem", position: 2, name: "What I treat", item: `${SITE}${localePath("/conditions", locale)}` },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  loader: ({ params }) => {
    const p = getPillar(params.slug, params.locale === "ml" ? "ml" : "en");
    if (!p) throw notFound();
    return p;
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="text-label">Not found</p>
        <h1 className="text-h2 mt-4">This guide doesn't exist yet.</h1>
        <LocaleLink to="/conditions" className="mt-8 inline-block underline" data-cursor="link">
          All conditions
        </LocaleLink>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <button onClick={reset} className="m-10 underline">
      Try again
    </button>
  ),
  component: DiseaseRoute,
});

function DiseaseRoute() {
  const pillar = Route.useLoaderData();
  if (!pillar) return null;
  return <PillarPage pillar={pillar} />;
}
