/** Public clinical guidance relevant to selected patient guides; not a substitute for clinician review. */
export const clinicalSources: Record<string, { name: string; url: string }[]> = {
  stroke: [
    {
      name: "NICE — Stroke and transient ischaemic attack in over 16s (NG128)",
      url: "https://www.nice.org.uk/guidance/ng128",
    },
  ],
  "deep-vein-thrombosis": [
    {
      name: "NICE — Venous thromboembolic diseases (NG158)",
      url: "https://www.nice.org.uk/guidance/ng158",
    },
  ],
  "varicose-veins": [
    {
      name: "NICE — Varicose veins: diagnosis and management (CG168)",
      url: "https://www.nice.org.uk/guidance/cg168",
    },
    {
      name: "ACR/RSNA — Varicose vein treatment (endovenous ablation)",
      url: "https://www.radiologyinfo.org/en/info/varicoseabl",
    },
  ],
  "peripheral-arterial-disease": [
    {
      name: "NICE — Peripheral arterial disease: diagnosis and management (CG147)",
      url: "https://www.nice.org.uk/guidance/cg147",
    },
  ],
  "poor-blood-circulation": [
    {
      name: "NICE — Peripheral arterial disease: diagnosis and management (CG147)",
      url: "https://www.nice.org.uk/guidance/cg147",
    },
  ],
  "diabetic-foot": [
    {
      name: "NICE — Diabetic foot problems: prevention and management (NG19)",
      url: "https://www.nice.org.uk/guidance/ng19",
    },
  ],
  gangrene: [
    {
      name: "NICE — Peripheral arterial disease: diagnosis and management (CG147)",
      url: "https://www.nice.org.uk/guidance/cg147",
    },
  ],
  "thyroid-nodules": [
    {
      name: "NICE — Thyroid disease: assessment and management (NG145)",
      url: "https://www.nice.org.uk/guidance/ng145",
    },
  ],
  "knee-osteoarthritis": [
    {
      name: "NICE — Osteoarthritis in over 16s: diagnosis and management (NG226)",
      url: "https://www.nice.org.uk/guidance/ng226",
    },
  ],
  "enlarged-prostate": [
    {
      name: "NICE — Lower urinary tract symptoms in men: management (CG97)",
      url: "https://www.nice.org.uk/guidance/cg97",
    },
  ],
  "uterine-fibroids": [
    {
      name: "NICE — Uterine artery embolisation for fibroids (HTG240)",
      url: "https://www.nice.org.uk/guidance/htg240",
    },
  ],
  "liver-tumours": [
    {
      name: "ACR/RSNA — Management of liver cancer",
      url: "https://www.radiologyinfo.org/en/info/acs-mgt-liver-cancer",
    },
  ],
  "brain-aneurysm": [
    {
      name: "ACR/RSNA — Cerebrovascular diseases: imaging guidance",
      url: "https://www.radiologyinfo.org/en/info/acs-cerebrovascular-diseases",
    },
  ],
  "brain-avm-avf": [
    {
      name: "ACR/RSNA — Vascular malformations",
      url: "https://www.radiologyinfo.org/en/info/vascular-malformations",
    },
  ],
};

/** Procedure illustration references; public guidance does not establish clinician sign-off. */
export const procedureAnimationSources: Record<string, { name: string; url: string }> = {
  angioplasty: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/angioplasty" },
  thrombectomy: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/intracranialvasc" },
  evar: {
    name: "ACR/RSNA",
    url: "https://www.radiologyinfo.org/en/info/acs-aaa-ir-planning-followup",
  },
  laser: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/varicoseabl" },
  tace: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/chemoembol" },
  "microwave-ablation": {
    name: "ACR/RSNA",
    url: "https://www.radiologyinfo.org/en/info/thermal-ablation-therapy",
  },
  coiling: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/intracranialvasc" },
  tips: { name: "ACR/RSNA", url: "https://www.radiologyinfo.org/en/info/tips" },
  fibroid: {
    name: "ACR/RSNA",
    url: "https://www.radiologyinfo.org/en/info/uterine-fibroid-treatment",
  },
  "thyroid-ablation": {
    name: "American Thyroid Association",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10611977/",
  },
  genicular: {
    name: "UCLA Health",
    url: "https://www.uclahealth.org/medical-services/radiology/interventional-radiology/treatments-procedures/genicular-artery-embolization-gae",
  },
  fistuloplasty: {
    name: "ACR/RSNA",
    url: "https://www.radiologyinfo.org/en/info/dialysisfistulagraft",
  },
  prostate: {
    name: "Johns Hopkins Medicine",
    url: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/prostatic-artery-embolization",
  },
};
