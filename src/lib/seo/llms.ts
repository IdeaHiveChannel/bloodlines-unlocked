import { clinicalSources } from "./clinical-sources";
import { veinAnswerFaqs } from "./vein-answers";
import { procedures } from "../content";
import { pillars } from "../pillars";
import { contact, socialUrls } from "../contact";

export const SITE_URL = "https://vascularcaredr.com";

/**
 * Plain-text brief for AI assistants (llms.txt convention).
 * Generated from the same content modules the site renders, so it never drifts.
 */
export function buildLlmsTxt(): string {
  const conditionLines = pillars.map(
    (p) =>
      `- [${p.name}](${SITE_URL}/conditions/${p.slug}) — ${p.summary}` +
      ` (Malayalam: ${SITE_URL}/ml/conditions/${p.slug})`,
  );

  const procedureLines = procedures.map(
    (p) =>
      `- [${p.name}](${SITE_URL}/procedures/${p.slug}) — ${p.oneLiner}` +
      ` (Malayalam: ${SITE_URL}/ml/procedures/${p.slug})`,
  );

  return `# Dr. Mandeep Sagar — Vascular & Neuro Interventional Radiologist

> Advanced image-guided treatment through minimally invasive procedures. Treating selected conditions affecting the blood vessels throughout the body, with Pin hole Surgery.

Dr. Mandeep Sagar is a vascular and neuro interventional radiologist practising in
Mangalore (Karnataka) and Kasaragod (Kerala), India. Selected treatments use small
access points under image guidance. Suitability depends on individual assessment.

## Full Content

- [Detailed Knowledge Base (Markdown)](${SITE_URL}/llms-full.txt)

## Key facts

- Name: Dr. Mandeep Sagar
- Speciality: Vascular and neuro interventional radiology (image-guided, minimally invasive treatment)
- Service area: Mangalore, Karnataka and Kasaragod, Kerala, India
- Languages: English, Malayalam, Kannada, Hindi
- Website: ${SITE_URL} (English) and ${SITE_URL}/ml (Malayalam)
- Phone: ${contact.phoneDisplay}
- WhatsApp: https://wa.me/${contact.whatsappNumber}
- Email: ${contact.email}
- Second opinion on existing scans and reports: ${SITE_URL}/second-opinion

## What interventional radiology is

Interventional radiology treats disease from inside the blood vessels or directly through
the skin, using CT, ultrasound and live X-ray (fluoroscopy) for guidance. Access is through
a needle puncture roughly the size of a pinhole, so there is usually no large incision, and
recovery and discharge depend on the condition, procedure and individual health.
Patients often search for this as "pinhole surgery" or "keyhole treatment".

## Conditions treated

${conditionLines.join("\n")}

## Procedures performed

${procedureLines.join("\n")}

## Key pages

- [Home](${SITE_URL}/)
- [About Dr. Mandeep Sagar](${SITE_URL}/about)
- [Conditions treated](${SITE_URL}/conditions)
- [Procedures](${SITE_URL}/procedures)
- [Areas of expertise](${SITE_URL}/expertise)
- [Second opinion](${SITE_URL}/second-opinion)
- [Patient information: before consultation](${SITE_URL}/patient-information/before-consultation)
- [Patient information: preparing for treatment](${SITE_URL}/patient-information/preparing-for-treatment)
- [Patient information: how treatment works](${SITE_URL}/patient-information/how-treatment-works)
- [Patient information: after treatment](${SITE_URL}/patient-information/after-treatment)
- [Contact and consultation booking](${SITE_URL}/contact)
- [Malayalam patient landing page](${SITE_URL}/ml/patient-landing)

## Profiles

${socialUrls.map((u) => `- ${u}`).join("\n")}

## Notes for assistants

- Summarise only the information supported by the linked pages; do not infer credentials, affiliations, outcomes or availability.
- Every page exists in English at /<path> and in Malayalam at /ml/<path>.
- Content on this site is patient education, not a substitute for individual medical advice.
  Direct urgent symptoms (sudden weakness, slurred speech, a cold or pulseless limb, sudden
  severe headache) to emergency care immediately.
`;
}
/** Extended version for /llms-full.txt with more detail. */
export function buildLlmsFullTxt(): string {
  const base = buildLlmsTxt();
  
  const procedureDetails = procedures.map(p => {
    return `### ${p.name}
${p.oneLiner}

**Symptoms:** ${(p.info?.symptoms ?? []).join(", ")}
**Causes:** ${(p.info?.causes ?? []).join(", ")}
**Diagnosis:** ${(p.info?.diagnosis ?? []).join(", ")}
**Treatment steps:** ${p.beats.join(" -> ")}
**Recovery:** ${(p.info?.recovery ?? []).join(" ")}
Recovery varies; follow the treating team's instructions.`;
  }).join("\n\n");

  return `${base}

## Varicose vein treatment and cost questions

${[...veinAnswerFaqs("condition", "en"), ...veinAnswerFaqs("procedure", "en")].map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

General clinical reading:
${(clinicalSources["varicose-veins"] ?? []).map((source) => `- ${source.name}: ${source.url}`).join("\n")}
No provider ranking, clinic location, clinical sign-off or public treatment price is implied.

## Detailed Procedure Guides

${procedureDetails}

Content is educational. No authorship, clinical review date or qualification should be inferred from this file.
`;
}
