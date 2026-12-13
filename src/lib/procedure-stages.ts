import type { Storyboard } from "./content";

export type ProcedureStage = { title: string; text: string; titleMl: string; textMl: string };
/** Explicit clinical stages; scene timing and both languages use this same order. */
export const procedureStages: Record<Storyboard, readonly ProcedureStage[]> = {
  angioplasty: [
    {
      title: "Narrowed artery",
      text: "Plaque narrows the channel inside the artery.",
      titleMl: "ചുരുങ്ങിയ ധമനി",
      textMl: "ധമനിയുടെ ഭിത്തിയിൽ അടിഞ്ഞുകൂടിയ കൊഴുപ്പ് രക്തയോട്ടത്തിനുള്ള വഴി ചുരുക്കുന്നു.",
    },
    {
      title: "Cross the narrowing",
      text: "A guidewire is passed across the narrowed segment under imaging.",
      titleMl: "ഗൈഡ്‌വയർ കടത്തുന്നു",
      textMl: "ഇമേജിന്റെ സഹായത്തോടെ ചുരുങ്ങിയ ഭാഗത്തുകൂടി ഗൈഡ്‌വയർ കടത്തുന്നു.",
    },
    {
      title: "Position the balloon",
      text: "The deflated balloon follows the wire and is centred across the narrowing.",
      titleMl: "ബലൂൺ സ്ഥാപിക്കുന്നു",
      textMl: "വികസിപ്പിക്കാത്ത ബലൂൺ വയറിലൂടെ കടത്തി ചുരുങ്ങിയ ഭാഗത്ത് സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Inflate the balloon",
      text: "Inflation presses the plaque toward the wall and widens the channel.",
      titleMl: "ബലൂൺ വികസിപ്പിക്കുന്നു",
      textMl:
        "ബലൂൺ വികസിക്കുമ്പോൾ കൊഴുപ്പ് ഭിത്തിയിലേക്ക് അമരുകയും രക്തയോട്ടത്തിനുള്ള വഴി വീതിയാകുകയും ചെയ്യുന്നു.",
    },
    {
      title: "Stent support",
      text: "In this stenting example, a mesh stent supports the treated segment. Not every angioplasty needs a stent.",
      titleMl: "സ്റ്റെന്റ് പിന്തുണ",
      textMl:
        "ഈ ഉദാഹരണത്തിൽ സ്റ്റെന്റ് ധമനിയെ തുറന്ന നിലയിൽ നിലനിർത്തുന്നു. എല്ലാ ആൻജിയോപ്ലാസ്റ്റിക്കും സ്റ്റെന്റ് ആവശ്യമില്ല.",
    },
    {
      title: "Remove the devices",
      text: "The balloon is deflated and removed with the wire; the stent stays inside the artery.",
      titleMl: "ഉപകരണങ്ങൾ നീക്കുന്നു",
      textMl: "ബലൂൺ ചുരുക്കി വയറിനൊപ്പം പുറത്തെടുക്കുന്നു. സ്റ്റെന്റ് ധമനിയിൽ തുടരുന്നു.",
    },
    {
      title: "Check the result",
      text: "Angiography checks flow through the treated segment. Medication and follow-up remain important.",
      titleMl: "ഫലം പരിശോധിക്കുന്നു",
      textMl:
        "ചികിത്സിച്ച ഭാഗത്തെ രക്തയോട്ടം ആൻജിയോഗ്രാം വഴി പരിശോധിക്കുന്നു. മരുന്നുകളും തുടർപരിശോധനയും പ്രധാനമാണ്.",
    },
  ],
  thrombectomy: [
    {
      title: "Blocked brain vessel",
      text: "A clot blocks a brain artery. This illustration shows one stent-retriever technique.",
      titleMl: "തലച്ചോറിലെ ധമനിയിൽ തടസ്സം",
      textMl:
        "രക്തക്കട്ട തലച്ചോറിലെ ധമനിയെ തടയുന്നു. സ്റ്റെന്റ് റിട്രീവർ ഉപയോഗിക്കുന്ന ഒരു രീതിയാണ് ഇവിടെ കാണിക്കുന്നത്.",
    },
    {
      title: "Cross with a microcatheter",
      text: "A microcatheter and wire pass through the clot under imaging guidance.",
      titleMl: "മൈക്രോകത്തീറ്റർ കടത്തുന്നു",
      textMl: "ഇമേജിന്റെ സഹായത്തോടെ മൈക്രോകത്തീറ്ററും വയറും രക്തക്കട്ടയിലൂടെ കടത്തുന്നു.",
    },
    {
      title: "Open the retriever",
      text: "The microcatheter is pulled back to open the retriever across the clot.",
      titleMl: "റിട്രീവർ തുറക്കുന്നു",
      textMl: "മൈക്രോകത്തീറ്റർ പിൻവലിച്ച് രക്തക്കട്ടയ്ക്കുള്ളിൽ റിട്രീവർ തുറക്കുന്നു.",
    },
    {
      title: "Retrieve the clot",
      text: "The clot and retriever move back together along the artery toward the aspiration catheter.",
      titleMl: "രക്തക്കട്ട പുറത്തെടുക്കുന്നു",
      textMl:
        "രക്തക്കട്ടയും റിട്രീവറും ഒരുമിച്ച് ധമനിയിലൂടെ സക്ഷൻ കത്തീറ്ററിലേക്കു പിൻവലിക്കുന്നു.",
    },
    {
      title: "Assess reperfusion",
      text: "Angiography checks whether blood flow has improved; further treatment may be needed.",
      titleMl: "രക്തയോട്ടം പരിശോധിക്കുന്നു",
      textMl:
        "രക്തയോട്ടം മെച്ചപ്പെട്ടോ എന്ന് ആൻജിയോഗ്രാം പരിശോധിക്കുന്നു. കൂടുതൽ ചികിത്സ ആവശ്യമായേക്കാം.",
    },
    {
      title: "Continue stroke care",
      text: "Restoring flow does not guarantee recovery. Stroke monitoring and rehabilitation continue.",
      titleMl: "സ്ട്രോക്ക് പരിചരണം തുടരുന്നു",
      textMl:
        "രക്തയോട്ടം മെച്ചപ്പെടുന്നത് പൂർണ്ണ സുഖം ഉറപ്പാക്കുന്നില്ല. നിരീക്ഷണവും പുനരധിവാസവും തുടരുന്നു.",
    },
  ],
  evar: [
    {
      title: "Aortic aneurysm",
      text: "A widened aortic segment is shown with the arteries supplying both legs.",
      titleMl: "അയോർട്ടയിലെ വീക്കം",
      textMl: "വീർത്ത അയോർട്ടയും രണ്ട് കാലുകളിലേക്കുള്ള ധമനികളും കാണിക്കുന്നു.",
    },
    {
      title: "Deliver the graft",
      text: "A compressed graft is guided through an iliac artery from groin access.",
      titleMl: "ഗ്രാഫ്റ്റ് എത്തിക്കുന്നു",
      textMl: "തുടയിലെ പ്രവേശനത്തിലൂടെ ചുരുക്കിയ ഗ്രാഫ്റ്റ് ഇലിയാക് ധമനി വഴി എത്തിക്കുന്നു.",
    },
    {
      title: "Deploy the main body",
      text: "The graft opens below the renal arteries and seals against a suitable aortic neck.",
      titleMl: "പ്രധാന ഗ്രാഫ്റ്റ് തുറക്കുന്നു",
      textMl:
        "വൃക്കയിലേക്കുള്ള ധമനികൾക്ക് താഴെ ഗ്രാഫ്റ്റ് തുറന്ന് അനുയോജ്യമായ അയോർട്ട ഭാഗത്ത് ഉറപ്പിക്കുന്നു.",
    },
    {
      title: "Complete both limbs",
      text: "The second limb connects the main graft to the opposite iliac artery.",
      titleMl: "രണ്ട് ശാഖകളും പൂർത്തിയാക്കുന്നു",
      textMl: "രണ്ടാമത്തെ ശാഖ പ്രധാന ഗ്രാഫ്റ്റിനെ മറുവശത്തെ ഇലിയാക് ധമനിയുമായി ബന്ധിപ്പിക്കുന്നു.",
    },
    {
      title: "Check sealing and flow",
      text: "Imaging checks flow inside the graft and looks for leakage into the aneurysm sac.",
      titleMl: "രക്തയോട്ടവും ചോർച്ചയും പരിശോധിക്കുന്നു",
      textMl:
        "ഗ്രാഫ്റ്റിനുള്ളിലെ രക്തയോട്ടവും വീർത്ത ഭാഗത്തേക്കുള്ള ചോർച്ചയും ഇമേജിലൂടെ പരിശോധിക്കുന്നു.",
    },
    {
      title: "Long-term surveillance",
      text: "The aneurysm remains outside the graft. Follow-up imaging is needed to monitor the repair.",
      titleMl: "തുടർനിരീക്ഷണം",
      textMl:
        "വീർത്ത ഭാഗം ഗ്രാഫ്റ്റിന് പുറത്തു തുടരുന്നു. ചികിത്സയുടെ നില അറിയാൻ തുടർ സ്കാനുകൾ ആവശ്യമാണ്.",
    },
  ],
  laser: [
    {
      title: "Vein reflux",
      text: "Faulty valves allow reflux in a superficial vein; the deep vein is shown separately.",
      titleMl: "ഞരമ്പിലെ തിരിച്ചൊഴുക്ക്",
      textMl:
        "വാൽവുകൾ തകരുമ്പോൾ ഉപരിതല ഞരമ്പിൽ രക്തം തിരികെ ഒഴുകുന്നു. ആഴത്തിലുള്ള ഞരമ്പ് വേറെയായി കാണിക്കുന്നു.",
    },
    {
      title: "Position the fibre",
      text: "Under ultrasound, the fibre advances from lower access toward the top of the treatment segment.",
      titleMl: "ഫൈബർ സ്ഥാപിക്കുന്നു",
      textMl:
        "അൾട്രാസൗണ്ട് സഹായത്തോടെ താഴെയുള്ള പ്രവേശനത്തിൽ നിന്ന് ചികിത്സിക്കേണ്ട ഭാഗത്തിന്റെ മുകളിലേക്ക് ഫൈബർ കടത്തുന്നു.",
    },
    {
      title: "Protect surrounding tissue",
      text: "Local tumescent anaesthetic is placed around the vein before thermal treatment.",
      titleMl: "ചുറ്റുമുള്ള കോശങ്ങളെ സംരക്ഷിക്കുന്നു",
      textMl: "ചൂട് നൽകുന്നതിന് മുമ്പ് ഞരമ്പിന് ചുറ്റും ലോക്കൽ അനസ്‌തേഷ്യ നൽകുന്നു.",
    },
    {
      title: "Withdraw with energy",
      text: "The fibre is withdrawn toward the access point while energy closes the vein behind its tip.",
      titleMl: "ഊർജ്ജം നൽകി പിൻവലിക്കുന്നു",
      textMl:
        "ഫൈബർ പ്രവേശനത്തിലേക്ക് പിൻവലിക്കുമ്പോൾ നൽകുന്ന ഊർജ്ജം അതിന്റെ അഗ്രത്തിന് പിന്നിലെ ഞരമ്പ് അടയ്ക്കുന്നു.",
    },
    {
      title: "Check vein closure",
      text: "Ultrasound checks the treated vein and the deep venous system.",
      titleMl: "ഞരമ്പ് പരിശോധിക്കുന്നു",
      textMl: "ചികിത്സിച്ച ഞരമ്പും ആഴത്തിലുള്ള ഞരമ്പുകളും അൾട്രാസൗണ്ട് വഴി പരിശോധിക്കുന്നു.",
    },
    {
      title: "Recovery over time",
      text: "Symptoms and any ulcer healing are assessed over time; improvement is not immediate or guaranteed.",
      titleMl: "ക്രമേണ സുഖം പ്രാപിക്കുന്നു",
      textMl:
        "ലക്ഷണങ്ങളും വ്രണത്തിന്റെ മാറ്റവും തുടർപരിശോധനയിൽ വിലയിരുത്തുന്നു. ഉടൻ മെച്ചപ്പെടുമെന്ന് ഉറപ്പില്ല.",
    },
  ],
  tace: [
    {
      title: "Tumour feeding artery",
      text: "Angiography maps the liver tumour and its arterial supply.",
      titleMl: "ട്യൂമറിലേക്കുള്ള ധമനി",
      textMl: "കരൾ ട്യൂമറും അതിലേക്കുള്ള ധമനിയും ആൻജിയോഗ്രാം വഴി കണ്ടെത്തുന്നു.",
    },
    {
      title: "Select the feeder",
      text: "A microcatheter follows the hepatic artery into the selected tumour-feeding branch.",
      titleMl: "ധമനി തിരഞ്ഞെടുക്കുന്നു",
      textMl: "മൈക്രോകത്തീറ്റർ കരളിലെ ധമനിയിലൂടെ ട്യൂമറിലേക്കുള്ള ശാഖയിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Deliver treatment",
      text: "This drug-eluting bead example shows chemotherapy-carrying particles entering the tumour vessels.",
      titleMl: "ചികിത്സ നൽകുന്നു",
      textMl:
        "ഈ ഉദാഹരണത്തിൽ കീമോ മരുന്ന് അടങ്ങിയ കണങ്ങൾ ട്യൂമറിന്റെ രക്തക്കുഴലുകളിലേക്ക് നൽകുന്നു.",
    },
    {
      title: "Reduce tumour perfusion",
      text: "Embolic material reduces flow in the targeted tumour vessels. The tumour does not disappear immediately.",
      titleMl: "ട്യൂമറിലെ രക്തയോട്ടം കുറയ്ക്കുന്നു",
      textMl: "കണങ്ങൾ ട്യൂമറിലേക്കുള്ള രക്തയോട്ടം കുറയ്ക്കുന്നു. ട്യൂമർ ഉടൻ അപ്രത്യക്ഷമാകുന്നില്ല.",
    },
    {
      title: "Check the treated branch",
      text: "The operator checks the embolization endpoint and removes the catheter.",
      titleMl: "ചികിത്സിച്ച ശാഖ പരിശോധിക്കുന്നു",
      textMl: "രക്തയോട്ടത്തിലെ മാറ്റം പരിശോധിച്ച് കത്തീറ്റർ പുറത്തെടുക്കുന്നു.",
    },
    {
      title: "Assess response later",
      text: "Follow-up imaging assesses response and whether additional treatment is needed.",
      titleMl: "പിന്നീട് ഫലം വിലയിരുത്തുന്നു",
      textMl: "തുടർ സ്കാനിലൂടെ ഫലവും കൂടുതൽ ചികിത്സ ആവശ്യമുണ്ടോ എന്നും വിലയിരുത്തുന്നു.",
    },
  ],
  "microwave-ablation": [
    {
      title: "Locate the lesion",
      text: "Imaging maps the target lesion and a suitable needle route.",
      titleMl: "മുഴ കണ്ടെത്തുന്നു",
      textMl: "ഇമേജിലൂടെ മുഴയും സൂചി കടത്താനുള്ള അനുയോജ്യമായ വഴിയും കണ്ടെത്തുന്നു.",
    },
    {
      title: "Place the antenna",
      text: "The antenna enters through the skin; its active portion is positioned inside the target.",
      titleMl: "ആന്റിന സ്ഥാപിക്കുന്നു",
      textMl: "ചർമ്മത്തിലൂടെ ആന്റിന കടത്തി അതിന്റെ സജീവ ഭാഗം മുഴയ്ക്കുള്ളിൽ സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Apply microwave energy",
      text: "An intended ablation zone forms around the active antenna, including a planned margin.",
      titleMl: "മൈക്രോവേവ് ഊർജ്ജം നൽകുന്നു",
      textMl:
        "ആന്റിനയ്ക്ക് ചുറ്റും ചികിത്സിക്കേണ്ട മേഖലയിലും നിശ്ചയിച്ച അരികുകളിലും ചൂട് നൽകുന്നു.",
    },
    {
      title: "Withdraw the antenna",
      text: "Energy stops and the antenna is removed along the access route.",
      titleMl: "ആന്റിന നീക്കുന്നു",
      textMl: "ഊർജ്ജം നിർത്തി പ്രവേശനവഴിയിലൂടെ ആന്റിന പുറത്തെടുക്കുന്നു.",
    },
    {
      title: "Check the ablation zone",
      text: "Imaging assesses the treated region; the illustration is not proof of complete tumour destruction.",
      titleMl: "ചികിത്സിച്ച മേഖല പരിശോധിക്കുന്നു",
      textMl:
        "ഇമേജിലൂടെ ചികിത്സിച്ച മേഖല പരിശോധിക്കുന്നു. ഈ ചിത്രം മുഴ പൂർണ്ണമായി നശിച്ചതിന്റെ തെളിവല്ല.",
    },
    {
      title: "Follow-up imaging",
      text: "Later scans assess residual tumour and whether further treatment is needed.",
      titleMl: "തുടർ സ്കാനുകൾ",
      textMl:
        "പിന്നീടുള്ള സ്കാനുകൾ ശേഷിക്കുന്ന ട്യൂമറും കൂടുതൽ ചികിത്സയുടെ ആവശ്യവും വിലയിരുത്തുന്നു.",
    },
  ],
  coiling: [
    {
      title: "Aneurysm and parent artery",
      text: "The aneurysm sac communicates with the parent artery through its neck.",
      titleMl: "അന്യൂറിസവും ധമനിയും",
      textMl: "അന്യൂറിസത്തിന്റെ സഞ്ചി അതിന്റെ കഴുത്തിലൂടെ പ്രധാന ധമനിയുമായി ബന്ധപ്പെടുന്നു.",
    },
    {
      title: "Enter the sac",
      text: "A microcatheter follows the parent artery and passes through the neck into the sac.",
      titleMl: "സഞ്ചിയിൽ പ്രവേശിക്കുന്നു",
      textMl: "മൈക്രോകത്തീറ്റർ പ്രധാന ധമനിയിലൂടെ സഞ്ചിയുടെ കഴുത്ത് കടന്ന് അകത്ത് എത്തുന്നു.",
    },
    {
      title: "Deploy coils",
      text: "Soft coils emerge from the catheter tip and are packed within the sac.",
      titleMl: "കോയിലുകൾ സ്ഥാപിക്കുന്നു",
      textMl: "മൃദുവായ കോയിലുകൾ കത്തീറ്ററിന്റെ അഗ്രത്തിൽ നിന്ന് സഞ്ചിക്കുള്ളിൽ സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Remove the catheter",
      text: "The microcatheter is withdrawn; the coil mass remains within the aneurysm.",
      titleMl: "കത്തീറ്റർ നീക്കുന്നു",
      textMl: "മൈക്രോകത്തീറ്റർ പിൻവലിക്കുന്നു. കോയിലുകൾ അന്യൂറിസത്തിനുള്ളിൽ തുടരുന്നു.",
    },
    {
      title: "Check occlusion and flow",
      text: "Angiography checks sac filling and flow in the parent artery.",
      titleMl: "രക്തയോട്ടം പരിശോധിക്കുന്നു",
      textMl:
        "സഞ്ചിയിലേക്ക് രക്തം കടക്കുന്നതും പ്രധാന ധമനിയിലെ രക്തയോട്ടവും ആൻജിയോഗ്രാം പരിശോധിക്കുന്നു.",
    },
    {
      title: "Imaging surveillance",
      text: "Follow-up checks for residual filling or recurrence; additional treatment is sometimes needed.",
      titleMl: "തുടർനിരീക്ഷണം",
      textMl:
        "ശേഷിക്കുന്ന രക്തയോട്ടമോ വീണ്ടും മാറ്റമോ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു. ചിലപ്പോൾ കൂടുതൽ ചികിത്സ ആവശ്യമാണ്.",
    },
  ],
  "thyroid-ablation": [
    {
      title: "Map a benign nodule",
      text: "Ultrasound maps the nodule and nearby structures after appropriate benign assessment.",
      titleMl: "നിരുപദ്രവ മുഴ കണ്ടെത്തുന്നു",
      textMl:
        "ആവശ്യമായ പരിശോധനകൾക്ക് ശേഷം മുഴയും അടുത്തുള്ള ഘടനകളും അൾട്രാസൗണ്ട് വഴി കണ്ടെത്തുന്നു.",
    },
    {
      title: "Position the electrode",
      text: "A connected electrode passes through the isthmus into the target nodule.",
      titleMl: "ഇലക്ട്രോഡ് സ്ഥാപിക്കുന്നു",
      textMl: "ഇലക്ട്രോഡ് തൈറോയ്ഡിന്റെ മധ്യഭാഗത്തിലൂടെ മുഴയ്ക്കുള്ളിൽ സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Treat in small units",
      text: "The electrode tip is repositioned within the nodule to treat small tissue units.",
      titleMl: "ചെറിയ ഭാഗങ്ങളായി ചികിത്സിക്കുന്നു",
      textMl: "മുഴയ്ക്കുള്ളിൽ ഇലക്ട്രോഡിന്റെ അഗ്രം മാറ്റി ചെറിയ ഭാഗങ്ങളായി ചികിത്സിക്കുന്നു.",
    },
    {
      title: "Withdraw the electrode",
      text: "Energy stops and the electrode is removed. The nodule remains visible.",
      titleMl: "ഇലക്ട്രോഡ് നീക്കുന്നു",
      textMl: "ഊർജ്ജം നിർത്തി ഇലക്ട്രോഡ് പുറത്തെടുക്കുന്നു. മുഴ ഇനിയും കാണാം.",
    },
    {
      title: "Gradual size change",
      text: "The treated nodule may shrink over subsequent months, not during the procedure.",
      titleMl: "ക്രമേണ വലുപ്പമാറ്റം",
      textMl: "മുഴ ചികിത്സാസമയത്തല്ല, പിന്നീടുള്ള മാസങ്ങളിൽ ചെറുതായേക്കാം.",
    },
    {
      title: "Monitor symptoms and function",
      text: "Follow-up assesses size, symptoms and thyroid function. Outcomes and medication needs vary.",
      titleMl: "ലക്ഷണങ്ങളും പ്രവർത്തനവും നിരീക്ഷിക്കുന്നു",
      textMl:
        "വലുപ്പവും ലക്ഷണങ്ങളും തൈറോയ്ഡ് പ്രവർത്തനവും പരിശോധിക്കുന്നു. ഫലവും മരുന്നിന്റെ ആവശ്യവും വ്യത്യാസപ്പെടാം.",
    },
  ],
  genicular: [
    {
      title: "Abnormal joint blush",
      text: "Small genicular vessels supply an abnormal vascular blush around the knee lining.",
      titleMl: "സന്ധിയിലെ അസാധാരണ രക്തയോട്ടം",
      textMl: "മുട്ടിന്റെ ആവരണത്തിന് ചുറ്റുമുള്ള ചെറിയ ധമനികളിൽ അസാധാരണ രക്തയോട്ടം കാണുന്നു.",
    },
    {
      title: "Select the branch",
      text: "A microcatheter is advanced through the artery into the selected genicular branch.",
      titleMl: "ശാഖ തിരഞ്ഞെടുക്കുന്നു",
      textMl: "മൈക്രോകത്തീറ്റർ ധമനിയിലൂടെ തിരഞ്ഞെടുത്ത ജെനിക്കുലാർ ശാഖയിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Deliver particles",
      text: "Particles travel from the catheter into the targeted abnormal vessels.",
      titleMl: "കണങ്ങൾ നൽകുന്നു",
      textMl: "കത്തീറ്ററിൽ നിന്ന് കണങ്ങൾ തിരഞ്ഞെടുത്ത അസാധാരണ രക്തക്കുഴലുകളിലേക്ക് നൽകുന്നു.",
    },
    {
      title: "Reduce abnormal blush",
      text: "The abnormal blush is reduced while the main arterial pathway remains open.",
      titleMl: "അസാധാരണ രക്തയോട്ടം കുറയ്ക്കുന്നു",
      textMl: "പ്രധാന ധമനി തുറന്ന നിലയിൽ നിലനിർത്തി അസാധാരണ രക്തയോട്ടം കുറയ്ക്കുന്നു.",
    },
    {
      title: "Check the endpoint",
      text: "Angiography checks the treated territory before the catheter is removed.",
      titleMl: "ഫലം പരിശോധിക്കുന്നു",
      textMl: "കത്തീറ്റർ നീക്കുന്നതിന് മുമ്പ് ചികിത്സിച്ച ഭാഗം ആൻജിയോഗ്രാം വഴി പരിശോധിക്കുന്നു.",
    },
    {
      title: "Assess symptoms later",
      text: "Pain and function are assessed over the following weeks. Benefit is not guaranteed.",
      titleMl: "പിന്നീട് ലക്ഷണങ്ങൾ വിലയിരുത്തുന്നു",
      textMl: "തുടർന്നുള്ള ആഴ്ചകളിൽ വേദനയും പ്രവർത്തനവും വിലയിരുത്തുന്നു. ഗുണം ഉറപ്പാക്കാനാവില്ല.",
    },
  ],
  fistuloplasty: [
    {
      title: "Outflow narrowing",
      text: "A narrowed segment reduces flow through the dialysis fistula vein.",
      titleMl: "ഞരമ്പിലെ ചുരുങ്ങൽ",
      textMl: "ചുരുങ്ങിയ ഭാഗം ഡയാലിസിസ് ഫിസ്റ്റുലയിലെ രക്തയോട്ടം കുറയ്ക്കുന്നു.",
    },
    {
      title: "Cross from venous access",
      text: "The fistula vein is punctured and a wire crosses the outflow narrowing.",
      titleMl: "വയർ കടത്തുന്നു",
      textMl: "ഫിസ്റ്റുലയുടെ ഞരമ്പിൽ കുത്തി ചുരുങ്ങിയ ഭാഗത്തുകൂടി വയർ കടത്തുന്നു.",
    },
    {
      title: "Inflate across the narrowing",
      text: "A balloon follows the wire and inflates within the narrowed venous segment.",
      titleMl: "ബലൂൺ വികസിപ്പിക്കുന്നു",
      textMl: "വയറിലൂടെ ബലൂൺ കടത്തി ഞരമ്പിന്റെ ചുരുങ്ങിയ ഭാഗത്ത് വികസിപ്പിക്കുന്നു.",
    },
    {
      title: "Deflate and withdraw",
      text: "The balloon deflates and is removed along the vein with the guidewire.",
      titleMl: "ബലൂൺ നീക്കുന്നു",
      textMl: "ബലൂൺ ചുരുക്കി ഗൈഡ്‌വയറിനൊപ്പം ഞരമ്പിലൂടെ പുറത്തെടുക്കുന്നു.",
    },
    {
      title: "Check access flow",
      text: "Imaging and examination assess flow and the fistula thrill after treatment.",
      titleMl: "ഫിസ്റ്റുല പരിശോധിക്കുന്നു",
      textMl:
        "ചികിത്സയ്ക്ക് ശേഷം ഇമേജും പരിശോധനയും വഴി രക്തയോട്ടവും ഫിസ്റ്റുലയുടെ സ്പന്ദനവും വിലയിരുത്തുന്നു.",
    },
    {
      title: "Ongoing access care",
      text: "The dialysis team confirms usable access and monitors for recurrent narrowing.",
      titleMl: "തുടർപരിചരണം",
      textMl:
        "ഡയാലിസിസ് സംഘം ഫിസ്റ്റുല ഉപയോഗിക്കാനാകുമോ എന്ന് ഉറപ്പാക്കുകയും വീണ്ടും ചുരുങ്ങുന്നുണ്ടോ എന്ന് നിരീക്ഷിക്കുകയും ചെയ്യുന്നു.",
    },
  ],
  tips: [
    {
      title: "Portal hypertension",
      text: "Blood from the portal vein faces increased resistance through a scarred liver.",
      titleMl: "പോർട്ടൽ സമ്മർദ്ദം",
      textMl: "കരളിലെ പാടുകൾ കാരണം പോർട്ടൽ ഞരമ്പിൽ നിന്നുള്ള രക്തയോട്ടത്തിന് തടസ്സം കൂടുന്നു.",
    },
    {
      title: "Transjugular access",
      text: "A catheter enters from a neck vein and reaches a hepatic vein through central venous access.",
      titleMl: "കഴുത്തിലെ ഞരമ്പിലൂടെ പ്രവേശനം",
      textMl:
        "കഴുത്തിലെ ഞരമ്പിൽ നിന്ന് കത്തീറ്റർ കേന്ദ്ര ഞരമ്പുകൾ വഴി കരളിലെ ഞരമ്പിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Create the intrahepatic tract",
      text: "A needle passes from the hepatic vein through liver tissue into a portal vein branch.",
      titleMl: "കരളിനുള്ളിൽ വഴി സൃഷ്ടിക്കുന്നു",
      textMl:
        "കരളിലെ ഞരമ്പിൽ നിന്ന് കരൾ കോശങ്ങളിലൂടെ സൂചി പോർട്ടൽ ഞരമ്പിന്റെ ശാഖയിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Place a covered shunt",
      text: "A covered stent connects the portal and hepatic veins across the tract.",
      titleMl: "സ്റ്റെന്റ് സ്ഥാപിക്കുന്നു",
      textMl:
        "പോർട്ടൽ ഞരമ്പിനെയും കരളിലെ ഞരമ്പിനെയും ബന്ധിപ്പിച്ച് ആവരണമുള്ള സ്റ്റെന്റ് സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Measure pressure and flow",
      text: "Portal blood flows through the shunt toward hepatic venous drainage; pressures are measured.",
      titleMl: "സമ്മർദ്ദവും രക്തയോട്ടവും പരിശോധിക്കുന്നു",
      textMl:
        "പോർട്ടൽ രക്തം സ്റ്റെന്റിലൂടെ കരളിൽ നിന്നുള്ള ഞരമ്പിലേക്ക് ഒഴുകുന്നു. സമ്മർദ്ദം അളക്കുന്നു.",
    },
    {
      title: "Monitor the shunt",
      text: "Follow-up checks shunt function and complications; ascites and bleeding response varies.",
      titleMl: "സ്റ്റെന്റ് നിരീക്ഷിക്കുന്നു",
      textMl:
        "സ്റ്റെന്റിന്റെ പ്രവർത്തനവും സങ്കീർണ്ണതകളും പരിശോധിക്കുന്നു. വയറിലെ വെള്ളത്തിന്റെയും രക്തസ്രാവത്തിന്റെയും മാറ്റം വ്യത്യാസപ്പെടാം.",
    },
  ],
  prostate: [
    {
      title: "Prostatic arterial supply",
      text: "An enlarged prostate surrounds the urethra; its arterial branches are shown schematically.",
      titleMl: "പ്രോസ്റ്റേറ്റിലേക്കുള്ള ധമനികൾ",
      textMl:
        "വലുതായ പ്രോസ്റ്റേറ്റ് മൂത്രനാളിയെ ചുറ്റുന്നു. അതിലേക്കുള്ള ധമനികൾ ലളിതമായി കാണിക്കുന്നു.",
    },
    {
      title: "Select the first side",
      text: "A microcatheter is guided into a prostatic artery from a single arterial access.",
      titleMl: "ആദ്യ വശം തിരഞ്ഞെടുക്കുന്നു",
      textMl:
        "ഒരു ധമനിയിലെ പ്രവേശനത്തിലൂടെ മൈക്രോകത്തീറ്റർ പ്രോസ്റ്റേറ്റിലേക്കുള്ള ശാഖയിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Embolize the first side",
      text: "Particles enter the selected prostatic vessels through the catheter.",
      titleMl: "ആദ്യ വശത്ത് കണങ്ങൾ നൽകുന്നു",
      textMl: "കത്തീറ്റർ വഴി കണങ്ങൾ തിരഞ്ഞെടുത്ത പ്രോസ്റ്റേറ്റ് രക്തക്കുഴലുകളിലേക്ക് നൽകുന്നു.",
    },
    {
      title: "Select the opposite side",
      text: "The catheter is repositioned to treat the opposite side where suitable.",
      titleMl: "മറുവശം തിരഞ്ഞെടുക്കുന്നു",
      textMl: "അനുയോജ്യമെങ്കിൽ മറുവശം ചികിത്സിക്കാൻ കത്തീറ്റർ മാറ്റി സ്ഥാപിക്കുന്നു.",
    },
    {
      title: "Embolize the opposite side",
      text: "Particles are delivered into the second selected branch, not the bladder circulation.",
      titleMl: "മറുവശത്ത് കണങ്ങൾ നൽകുന്നു",
      textMl: "കണങ്ങൾ രണ്ടാമത്തെ ശാഖയിലേക്ക് നൽകുന്നു; മൂത്രസഞ്ചിയുടെ രക്തയോട്ടത്തിലേക്ക് അല്ല.",
    },
    {
      title: "Check the endpoint",
      text: "Angiography checks reduced prostatic perfusion and the catheter is removed.",
      titleMl: "ഫലം പരിശോധിക്കുന്നു",
      textMl: "പ്രോസ്റ്റേറ്റിലെ രക്തയോട്ടമാറ്റം ആൻജിയോഗ്രാം പരിശോധിച്ച് കത്തീറ്റർ നീക്കുന്നു.",
    },
    {
      title: "Delayed response",
      text: "Size and urinary symptoms may improve over weeks to months; sexual function and outcomes are not guaranteed.",
      titleMl: "പിന്നീടുള്ള മാറ്റം",
      textMl:
        "ആഴ്ചകളോ മാസങ്ങളോ കൊണ്ട് വലുപ്പവും മൂത്രലക്ഷണങ്ങളും മെച്ചപ്പെട്ടേക്കാം. ഫലമോ ലൈംഗിക പ്രവർത്തനമോ ഉറപ്പാക്കാനാവില്ല.",
    },
  ],
  fibroid: [
    {
      title: "Uterine arterial supply",
      text: "Fibroids within the uterus receive blood from uterine arterial branches.",
      titleMl: "ഗർഭപാത്രത്തിലേക്കുള്ള ധമനികൾ",
      textMl:
        "ഗർഭപാത്രത്തിലെ ഫൈബ്രോയ്ഡുകൾക്ക് ഗർഭപാത്ര ധമനികളുടെ ശാഖകളിൽ നിന്ന് രക്തം ലഭിക്കുന്നു.",
    },
    {
      title: "Select the first artery",
      text: "A catheter follows one uterine artery from a single arterial access.",
      titleMl: "ആദ്യ ധമനി തിരഞ്ഞെടുക്കുന്നു",
      textMl:
        "ഒരു ധമനിയിലെ പ്രവേശനത്തിൽ നിന്ന് കത്തീറ്റർ ഗർഭപാത്രത്തിലേക്കുള്ള ധമനിയിൽ എത്തിക്കുന്നു.",
    },
    {
      title: "Deliver particles",
      text: "Particles travel into the selected fibroid-feeding vessels.",
      titleMl: "കണങ്ങൾ നൽകുന്നു",
      textMl: "കണങ്ങൾ ഫൈബ്രോയ്ഡിലേക്കുള്ള തിരഞ്ഞെടുത്ത രക്തക്കുഴലുകളിലേക്ക് നൽകുന്നു.",
    },
    {
      title: "Select the second artery",
      text: "The catheter is repositioned into the opposite uterine artery.",
      titleMl: "രണ്ടാമത്തെ ധമനി തിരഞ്ഞെടുക്കുന്നു",
      textMl: "കത്തീറ്റർ മറുവശത്തെ ഗർഭപാത്ര ധമനിയിലേക്ക് മാറ്റുന്നു.",
    },
    {
      title: "Treat the second side",
      text: "The opposite side is embolized while avoiding non-target vessels.",
      titleMl: "മറുവശം ചികിത്സിക്കുന്നു",
      textMl: "മറ്റു രക്തക്കുഴലുകളെ ഒഴിവാക്കി മറുവശത്തും കണങ്ങൾ നൽകുന്നു.",
    },
    {
      title: "Check perfusion",
      text: "Angiography assesses reduced fibroid perfusion. The uterus remains in place.",
      titleMl: "രക്തയോട്ടം പരിശോധിക്കുന്നു",
      textMl: "ഫൈബ്രോയ്ഡിലെ രക്തയോട്ടമാറ്റം ആൻജിയോഗ്രാം പരിശോധിക്കുന്നു. ഗർഭപാത്രം നീക്കുന്നതല്ല.",
    },
    {
      title: "Shrinkage over months",
      text: "Fibroids may shrink over subsequent months; symptom improvement and fertility outcomes vary.",
      titleMl: "മാസങ്ങൾക്കുശേഷമുള്ള മാറ്റം",
      textMl:
        "ഫൈബ്രോയ്ഡുകൾ പിന്നീടുള്ള മാസങ്ങളിൽ ചെറുതായേക്കാം. ലക്ഷണങ്ങളും ഗർഭധാരണവുമായി ബന്ധപ്പെട്ട ഫലങ്ങളും വ്യത്യാസപ്പെടാം.",
    },
  ],
};

export function stageIndex(progress: number, count: number) {
  if (count < 1) return 0;
  return Math.min(count - 1, Math.max(0, Math.floor(Math.max(0, Math.min(1, progress)) * count)));
}

/** Select the completed portion of a stage without crossing into the next explanation. */
export function stageProgress(index: number, count: number) {
  if (count < 1) return 0;
  return (Math.max(0, Math.min(count - 1, index)) + 0.9) / count;
}
