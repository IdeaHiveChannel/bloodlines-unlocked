import type { Locale } from "../i18n";

export type VeinAnswer = { id: string; q: string; paragraphs: string[]; checklist?: string[] };
type Guide = "condition" | "procedure";

const answers: Record<Locale, Record<Guide, VeinAnswer[]>> = {
  en: {
    condition: [
      {
        id: "mangalore-treatment",
        q: "What is the best varicose veins treatment in Mangalore?",
        paragraphs: [
          "There is no single treatment that is best for every patient. The first step is clinical assessment and venous duplex ultrasound to confirm whether the leg veins have reflux and to map which veins need treatment.",
          "For confirmed varicose veins with truncal reflux, NICE recommends endothermal ablation, which includes laser and radiofrequency treatment, when suitable. If this is unsuitable, ultrasound-guided foam sclerotherapy is an alternative; surgery may be considered if foam treatment is unsuitable.",
          "The choice should reflect your symptoms, ultrasound findings, vein anatomy, skin changes or ulcers, medical history and preferences. Ask why a particular option fits your scan, what alternatives are available, what risks apply and what follow-up is needed. ‘Best’ should mean an appropriate treatment plan for you, not an unsupported ranking of a doctor.",
          "For questions about assessment with Dr. Mandeep Sagar, use the consultation enquiry option and confirm where your assessment and any proposed treatment would take place before visiting.",
        ],
      },
      {
        id: "kasaragod-treatment",
        q: "What is the best varicose veins treatment for someone in Kasaragod?",
        paragraphs: [
          "The best option depends on clinical and ultrasound assessment, not on the city name. Patients in Kasaragod should look for a service that can confirm venous reflux with duplex ultrasound, explain laser, radiofrequency, foam and surgical alternatives, and provide a clear follow-up plan.",
          "Before arranging travel or treatment, confirm where the consultation, scan and procedure take place, whether more than one visit is likely and who to contact afterwards. Bring previous Doppler reports and a medication list. Do not stop prescribed medicines unless the treating team instructs you to.",
          "Patients researching Dr. Mandeep Sagar from Kasaragod can use the consultation enquiry option to clarify assessment and follow-up arrangements. This guide does not confirm a clinic or treatment facility in Kasaragod.",
        ],
      },
    ],
    procedure: [
      {
        id: "laser-treatment-cost",
        q: "How much does laser varicose veins treatment cost?",
        paragraphs: [
          "There is no public treatment price listed by this practice. A meaningful estimate depends on your assessment and duplex scan, whether one or both legs need treatment, the veins involved, the treatment method and whether additional treatment of surface veins is needed.",
          "Ask for a written, itemised estimate before deciding. Clarify whether the quoted amount includes each of the following; these are items to check, not promised package inclusions.",
          "Ask which items could cost extra and whether a second session may be needed. Insurance coverage and cashless approval depend on the policy, insurer and treatment facility; obtain confirmation rather than assuming coverage. Do not compare quotes solely by the headline amount when their inclusions differ.",
        ],
        checklist: [
          "Consultation and venous duplex ultrasound",
          "Laser fibre or other treatment device",
          "Day-care or facility charges and anaesthesia",
          "Additional foam sclerotherapy or phlebectomy, if needed",
          "Medicines and stockings, if prescribed",
          "Follow-up scans and appointments",
        ],
      },
      {
        id: "laser-or-other-treatment",
        q: "Is laser better than radiofrequency or foam treatment?",
        paragraphs: [
          "Laser and radiofrequency are both endothermal treatments. NICE recommends endothermal ablation for suitable patients with confirmed truncal reflux; it does not name laser as universally better. If endothermal treatment is unsuitable, ultrasound-guided foam sclerotherapy may be offered. Surgery remains an option if foam is unsuitable.",
          "Your clinician should explain how your vein anatomy, scan findings and health affect the choice, and whether visible tributaries need a separate or combined treatment. Availability of an option should be confirmed with the treating team.",
        ],
      },
      {
        id: "laser-recovery-recurrence",
        q: "What should I know about recovery and recurrence after laser treatment?",
        paragraphs: [
          "Endovenous treatment is often performed as a day-care procedure, but discharge, walking advice and return to work depend on the treatment and individual health. Ask for instructions suited to your work, activity level and travel plans. Next-day recovery or a fixed ulcer-healing date cannot be promised.",
          "Varicose veins can recur and more than one treatment session may be required. Treatment does not guarantee a permanent cure. Follow-up should assess symptoms and, when indicated, the treated veins. Discuss bruising, discomfort, nerve symptoms and clot-related risks with your clinician before treatment.",
        ],
      },
    ],
  },
  ml: {
    condition: [
      {
        id: "mangalore-treatment",
        q: "മംഗലാപുരത്ത് വെരിക്കോസ് വെയിനിന് ഏറ്റവും അനുയോജ്യമായ ചികിത്സ ഏതാണ്?",
        paragraphs: [
          "എല്ലാവർക്കും ഒരുപോലെ ഏറ്റവും നല്ലതായ ഒരു ചികിത്സയില്ല. ആദ്യം ഡോക്ടറുടെ പരിശോധനയും വെനസ് ഡൂപ്ലക്സ് അൾട്രാസൗണ്ടും വേണം. കാലിലെ സിരകളിൽ രക്തം തിരികെ ഒഴുകുന്നുണ്ടോ എന്നും ഏത് സിരകളിലാണ് ചികിത്സ വേണ്ടതെന്നും ഇതിലൂടെ കണ്ടെത്തുന്നു.",
          "പ്രധാന ഉപരിതല സിരകളിൽ രക്തത്തിന്റെ തിരിച്ചൊഴുക്ക് സ്ഥിരീകരിച്ചാൽ, അനുയോജ്യരായ രോഗികൾക്ക് ചൂട് ഉപയോഗിച്ച് സിര അടയ്ക്കുന്ന എൻഡോതെർമൽ അബ്ലേഷൻ NICE നിർദേശിക്കുന്നു. ലേസറും റേഡിയോഫ്രീക്വൻസിയും ഇതിൽ ഉൾപ്പെടുന്നു. ഇത് അനുയോജ്യമല്ലെങ്കിൽ അൾട്രാസൗണ്ട് സഹായത്തോടെയുള്ള ഫോം സ്ക്ലിറോതെറാപ്പി പരിഗണിക്കാം; ഫോമും അനുയോജ്യമല്ലെങ്കിൽ ശസ്ത്രക്രിയ പരിഗണിക്കാം.",
          "ലക്ഷണങ്ങൾ, സ്കാൻ ഫലം, സിരയുടെ ഘടന, ചർമ്മത്തിലെ മാറ്റങ്ങൾ അല്ലെങ്കിൽ വ്രണങ്ങൾ, ആരോഗ്യചരിത്രം, നിങ്ങളുടെ മുൻഗണനകൾ എന്നിവയെ ആശ്രയിച്ചാണ് ചികിത്സ തിരഞ്ഞെടുക്കുന്നത്. നിർദേശിച്ച ചികിത്സ എന്തുകൊണ്ട് അനുയോജ്യമാണെന്നും മറ്റ് മാർഗങ്ങൾ, അപകടസാധ്യതകൾ, തുടർപരിശോധന എന്നിവയെക്കുറിച്ചും ചോദിക്കുക. ‘ഏറ്റവും നല്ലത്’ എന്നത് നിങ്ങൾക്ക് യോജിച്ച ചികിത്സാപദ്ധതിയാണ്; ഒരു ഡോക്ടറുടെ തെളിവില്ലാത്ത റാങ്കിങ് അല്ല.",
          "ഡോ. മന്ദീപ് സാഗറിന്റെ പരിശോധനയെക്കുറിച്ച് അറിയാൻ കൺസൾട്ടേഷൻ വിവരങ്ങൾ ചോദിക്കാനുള്ള സൗകര്യം ഉപയോഗിക്കുക. വരുന്നതിനുമുമ്പ് പരിശോധനയും നിർദേശിക്കാവുന്ന ചികിത്സയും എവിടെയാണ് നടക്കുന്നതെന്ന് ഉറപ്പാക്കുക.",
        ],
      },
      {
        id: "kasaragod-treatment",
        q: "കാസർകോട്ടുള്ള ഒരാൾക്ക് വെരിക്കോസ് വെയിനിന് ഏറ്റവും അനുയോജ്യമായ ചികിത്സ ഏതാണ്?",
        paragraphs: [
          "നഗരത്തിന്റെ പേരല്ല, ഡോക്ടറുടെ പരിശോധനയും അൾട്രാസൗണ്ട് ഫലവുമാണ് അനുയോജ്യമായ ചികിത്സ തീരുമാനിക്കുന്നത്. ഡൂപ്ലക്സ് അൾട്രാസൗണ്ടിലൂടെ സിരകളിലെ തിരിച്ചൊഴുക്ക് പരിശോധിക്കാനും ലേസർ, റേഡിയോഫ്രീക്വൻസി, ഫോം, ശസ്ത്രക്രിയ എന്നീ മാർഗങ്ങൾ വിശദീകരിക്കാനും വ്യക്തമായ തുടർപരിശോധന നൽകാനും കഴിയുന്ന സേവനമാണ് കാസർകോട്ടുള്ള രോഗികൾ അന്വേഷിക്കേണ്ടത്.",
          "യാത്രയോ ചികിത്സയോ ക്രമീകരിക്കുന്നതിനുമുമ്പ് കൺസൾട്ടേഷൻ, സ്കാൻ, ചികിത്സ എന്നിവ എവിടെയാണ് നടക്കുന്നതെന്നും ഒന്നിലധികം സന്ദർശനങ്ങൾ വേണ്ടിവരുമോ എന്നും പിന്നീട് ആരെ ബന്ധപ്പെടണമെന്നുമുള്ള വിവരങ്ങൾ ഉറപ്പാക്കുക. പഴയ ഡോപ്ലർ റിപ്പോർട്ടുകളും മരുന്നുകളുടെ പട്ടികയും കൊണ്ടുവരുക. ചികിത്സിക്കുന്ന ഡോക്ടർ നിർദേശിക്കാതെ മരുന്നുകൾ നിർത്തരുത്.",
          "കാസർകോട്ടുനിന്ന് ഡോ. മന്ദീപ് സാഗറിനെക്കുറിച്ച് അന്വേഷിക്കുന്നവർക്ക് കൺസൾട്ടേഷൻ വിവരങ്ങൾ ചോദിച്ച് പരിശോധനയും തുടർപരിചരണവും എങ്ങനെ ക്രമീകരിക്കാമെന്ന് മനസ്സിലാക്കാം. കാസർകോട്ട് ഒരു ക്ലിനിക്കോ ചികിത്സാസൗകര്യമോ ഉണ്ടെന്ന് ഈ ഗൈഡ് സ്ഥിരീകരിക്കുന്നില്ല.",
        ],
      },
    ],
    procedure: [
      {
        id: "laser-treatment-cost",
        q: "വെരിക്കോസ് വെയിൻ ലേസർ ചികിത്സയ്ക്ക് എത്ര ചെലവാകും?",
        paragraphs: [
          "ഈ പ്രാക്ടീസ് ചികിത്സയുടെ നിരക്ക് പൊതുവായി പ്രസിദ്ധീകരിച്ചിട്ടില്ല. നിങ്ങളുടെ പരിശോധനയും ഡൂപ്ലക്സ് സ്കാനും, ഒരു കാലിലോ രണ്ട് കാലുകളിലോ ചികിത്സ വേണമോ, ഏത് സിരകളെയാണ് ബാധിച്ചിരിക്കുന്നത്, ചികിത്സാരീതി, ഉപരിതല സിരകൾക്ക് അധിക ചികിത്സ ആവശ്യമുണ്ടോ എന്നിവയെ ആശ്രയിച്ചാണ് ചെലവ് കണക്കാക്കുന്നത്.",
          "തീരുമാനിക്കുന്നതിനുമുമ്പ് ഓരോ ഇനത്തിന്റെയും ചെലവ് വ്യക്തമാക്കുന്ന എഴുത്തിലുള്ള എസ്റ്റിമേറ്റ് ചോദിക്കുക. താഴെപ്പറയുന്നവ നിരക്കിൽ ഉൾപ്പെടുന്നുണ്ടോ എന്ന് ഉറപ്പാക്കുക; ഇവ പരിശോധിക്കേണ്ട ഇനങ്ങളാണ്, പാക്കേജിൽ ഉൾപ്പെടുമെന്ന ഉറപ്പല്ല.",
          "ഏതൊക്കെ ഇനങ്ങൾക്ക് അധിക ചെലവ് വരാമെന്നും രണ്ടാമത്തെ ചികിത്സാസെഷൻ വേണ്ടിവരുമോ എന്നും ചോദിക്കുക. ഇൻഷുറൻസും കാഷ്‌ലെസ് അനുമതിയും പോളിസി, ഇൻഷുറൻസ് കമ്പനി, ചികിത്സാസ്ഥാപനം എന്നിവയെ ആശ്രയിച്ചിരിക്കും; ഉറപ്പാക്കാതെ ലഭിക്കുമെന്ന് കരുതരുത്. ഉൾപ്പെടുത്തിയ സേവനങ്ങൾ വ്യത്യസ്തമാണെങ്കിൽ ആകെ തുക മാത്രം നോക്കി എസ്റ്റിമേറ്റുകൾ താരതമ്യം ചെയ്യരുത്.",
        ],
        checklist: [
          "കൺസൾട്ടേഷനും വെനസ് ഡൂപ്ലക്സ് അൾട്രാസൗണ്ടും",
          "ലേസർ ഫൈബർ അല്ലെങ്കിൽ മറ്റ് ചികിത്സാ ഉപകരണങ്ങൾ",
          "ഡേ-കെയർ അല്ലെങ്കിൽ സ്ഥാപനച്ചെലവും അനസ്തേഷ്യയും",
          "ആവശ്യമെങ്കിൽ അധിക ഫോം സ്ക്ലിറോതെറാപ്പി അല്ലെങ്കിൽ ഫ്ലെബെക്ടമി",
          "മരുന്നുകളും നിർദേശിച്ചാൽ സ്റ്റോക്കിംഗ്സും",
          "തുടർ സ്കാനുകളും കൺസൾട്ടേഷനുകളും",
        ],
      },
      {
        id: "laser-or-other-treatment",
        q: "റേഡിയോഫ്രീക്വൻസിയേക്കാളും ഫോം ചികിത്സയേക്കാളും ലേസർ നല്ലതാണോ?",
        paragraphs: [
          "ലേസറും റേഡിയോഫ്രീക്വൻസിയും ചൂട് ഉപയോഗിച്ച് സിര അടയ്ക്കുന്ന ചികിത്സകളാണ്. പ്രധാന സിരകളിൽ തിരിച്ചൊഴുക്ക് സ്ഥിരീകരിച്ച അനുയോജ്യരായ രോഗികൾക്ക് NICE എൻഡോതെർമൽ അബ്ലേഷൻ നിർദേശിക്കുന്നു; ലേസർ എല്ലാവർക്കും മികച്ചതാണെന്ന് പറയുന്നില്ല. ചൂട് ഉപയോഗിച്ചുള്ള ചികിത്സ അനുയോജ്യമല്ലെങ്കിൽ അൾട്രാസൗണ്ട് സഹായത്തോടെയുള്ള ഫോം സ്ക്ലിറോതെറാപ്പി പരിഗണിക്കാം. ഫോമും അനുയോജ്യമല്ലെങ്കിൽ ശസ്ത്രക്രിയ പരിഗണിക്കാം.",
          "സിരയുടെ ഘടന, സ്കാൻ ഫലം, ആരോഗ്യം എന്നിവ ചികിത്സ തിരഞ്ഞെടുക്കുന്നതിനെ എങ്ങനെ ബാധിക്കുന്നുവെന്നും പുറത്തേക്ക് കാണുന്ന സിരകൾക്ക് വേറിട്ടോ ഒപ്പമോ ചികിത്സ വേണമോയെന്നും ഡോക്ടറോട് ചോദിക്കുക. ഏത് ചികിത്സ ലഭ്യമാണെന്ന് ചികിത്സിക്കുന്ന സംഘത്തോട് ഉറപ്പാക്കുക.",
        ],
      },
      {
        id: "laser-recovery-recurrence",
        q: "ലേസർ ചികിത്സയ്ക്കുശേഷമുള്ള സുഖപ്രാപ്തിയെയും രോഗം വീണ്ടും വരാനുള്ള സാധ്യതയെയും കുറിച്ച് എന്തറിയണം?",
        paragraphs: [
          "സിരയ്ക്കുള്ളിലൂടെയുള്ള ചികിത്സ പലപ്പോഴും ഡേ-കെയർ രീതിയിലാണ് ചെയ്യുന്നത്. എന്നാൽ ഡിസ്ചാർജ്, നടക്കാനുള്ള നിർദേശം, ജോലിയിൽ മടങ്ങേണ്ട സമയം എന്നിവ ചികിത്സയെയും വ്യക്തിയുടെ ആരോഗ്യത്തെയും ആശ്രയിച്ചിരിക്കും. നിങ്ങളുടെ ജോലി, ശാരീരികപ്രവർത്തനം, യാത്ര എന്നിവയ്ക്ക് യോജിച്ച നിർദേശങ്ങൾ ചോദിക്കുക. അടുത്ത ദിവസം പൂർണമായി സുഖപ്പെടുമെന്നോ വ്രണം നിശ്ചിത ദിവസത്തിൽ ഉണങ്ങുമെന്നോ ഉറപ്പുനൽകാനാവില്ല.",
          "വെരിക്കോസ് വെയിനുകൾ വീണ്ടും വരാം; ഒന്നിലധികം ചികിത്സാസെഷനുകൾ വേണ്ടിവരാം. രോഗം സ്ഥിരമായി മാറുമെന്ന ഉറപ്പില്ല. തുടർപരിശോധനയിൽ ലക്ഷണങ്ങളും ആവശ്യമെങ്കിൽ ചികിത്സിച്ച സിരകളും പരിശോധിക്കണം. നീലനിറത്തിലുള്ള പാടുകൾ, അസ്വസ്ഥത, നാഡീസംബന്ധമായ ലക്ഷണങ്ങൾ, രക്തക്കട്ടയുമായി ബന്ധപ്പെട്ട അപകടസാധ്യതകൾ എന്നിവ ചികിത്സയ്ക്കുമുമ്പ് ഡോക്ടറുമായി ചർച്ച ചെയ്യുക.",
        ],
      },
    ],
  },
};

export function veinAnswers(guide: Guide, locale: Locale): VeinAnswer[] {
  return answers[locale][guide];
}

/** Same answer text for visible sections, existing FAQ schema and public AI summaries. */
export function veinAnswerFaqs(guide: Guide, locale: Locale) {
  return veinAnswers(guide, locale).map(({ q, paragraphs, checklist }) => ({
    q,
    a: [...paragraphs.slice(0, 2), ...(checklist ?? []), ...paragraphs.slice(2)].join(" "),
  }));
}

export function veinMetadata(guide: Guide, locale: Locale) {
  const en = locale === "en";
  return guide === "condition"
    ? {
        title: en
          ? "Varicose Vein Treatment: Mangalore & Kasaragod | Dr. Sagar"
          : "വെരിക്കോസ് വെയിൻ ചികിത്സ: മംഗലാപുരം, കാസർകോട് | ഡോ. സാഗർ",
        description: en
          ? "Compare varicose vein treatment options, ultrasound assessment and follow-up. Patient guidance for Mangalore and Kasaragod from Dr. Mandeep Sagar's practice."
          : "വെരിക്കോസ് വെയിൻ ചികിത്സാമാർഗങ്ങൾ, അൾട്രാസൗണ്ട്, തുടർപരിചരണം: മംഗലാപുരത്തെയും കാസർകോട്ടെയും രോഗികൾക്ക് ഡോ. മന്ദീപ് സാഗറിന്റെ പ്രാക്ടീസിൽ നിന്നുള്ള വിവരങ്ങൾ.",
      }
    : {
        title: en
          ? "Laser Varicose Vein Treatment & Cost Guide | Dr. Sagar"
          : "വെരിക്കോസ് വെയിൻ ലേസർ ചികിത്സയും ചെലവും | ഡോ. സാഗർ",
        description: en
          ? "Understand laser varicose vein treatment, cost factors, itemised estimates, alternatives and recovery. No public price; individual assessment is needed."
          : "വെരിക്കോസ് വെയിൻ ലേസർ ചികിത്സ, ചെലവിനെ ബാധിക്കുന്ന ഘടകങ്ങൾ, എസ്റ്റിമേറ്റ്, മറ്റ് മാർഗങ്ങൾ, സുഖപ്രാപ്തി എന്നിവ അറിയാം. പൊതുനിരക്കില്ല; വ്യക്തിഗത പരിശോധന വേണം.",
      };
}
