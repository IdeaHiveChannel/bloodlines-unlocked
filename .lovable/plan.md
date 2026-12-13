# Correct all 13 homepage procedure animations

## Confirmed problems
- At the midpoint of angioplasty, two step descriptions are simultaneously visible at roughly 83% opacity. The current overlapping fade/blur ranges cause this.
- The laser fibre advances during placement but does not withdraw during energy delivery, despite the scene’s description saying it does.
- The thyroid electrode’s moving tip is separate from the fixed needle endpoint and moves outside the depicted nodule.
- Several catheters, clot-retrieval devices and balloons use whole-object horizontal/vertical translations instead of following the illustrated vessel route.
- Embolization particles appear as stationary dots inside tissue rather than travelling from the catheter through the feeding vessels.
- Ultrasound scenes reuse the same SVG clipping identifier.
- Reduced-motion handling currently stops the flow-line loop, but does not provide an alternative to the long scroll-driven scene and text transitions.
- Some step descriptions make unconditional claims, including immediate ulcer healing and guaranteed preservation of thyroid or sexual function.

## 1. Correct the shared storytelling system
- Give every procedure explicit stages that drive both its explanation and illustration from the same timing source.
- Show one readable step at a time, including at the beginning and end; remove overlapping blurred paragraphs.
- Keep the completed procedural state visible until the next procedure begins.
- Keep scenes and explanations comfortably framed on phones, short tablets—including the current 971 × 720 view—and laptops.
- Provide accessible Previous/Next stage controls as a touch and keyboard alternative to scrolling; reduced-motion visitors get static, selectable stages without long scroll stretches.
- Pause decorative flow loops when their scene is offscreen and prevent layout shifts.

## 2. Correct each procedure’s anatomy and device sequence
| Procedure | Required correction |
|---|---|
| Angioplasty & stenting | Wire crosses the narrowing, balloon follows the wire, inflation compresses plaque, balloon deflates and is removed; a stent remains in the illustrated stenting example. |
| Mechanical thrombectomy | Microcatheter crosses the clot, retriever opens across it, and clot/device withdraw together along the vessel route; depict reperfusion without promising neurological recovery. |
| Endovascular aneurysm repair | Delivery follows iliac access; graft deployment connects the aorta to both iliac limbs with clear sealing zones and flow inside the graft, not the sac. |
| Endovenous laser ablation | Place the fibre inside the vein, show controlled withdrawal with a connected energy tip and closure behind it; distinguish vein closure from later ulcer healing. |
| TACE | Follow the hepatic feeding artery, deliver particles from the catheter into the selected tumour vessels, and show reduced tumour perfusion rather than instant tumour disappearance. |
| Microwave ablation | Keep the antenna and active tip aligned inside the lesion; depict the intended treatment zone separately from response assessed on follow-up imaging. |
| Cerebral aneurysm coiling | Connect the sac neck to the parent artery, place the microcatheter inside the sac, deploy coils from its tip, and keep coils contained while preserving the parent artery. |
| Thyroid nodule ablation | Keep the electrode connected to its tip during controlled repositioning inside the nodule; separate treatment from gradual shrinkage over months. |
| Genicular artery embolization | Select the relevant feeding branch and move particles into the abnormal vascular bed; distinguish reduced blush from later symptom response. |
| Dialysis fistuloplasty | Show puncture of the fistula vein, route the wire and balloon along the access lumen, treat the narrowing, then deflate/remove the balloon and show improved outflow. |
| TIPS | Show transjugular access through the hepatic vein, puncture into the portal vein, and a connected covered shunt carrying portal blood toward hepatic venous drainage. |
| Prostate artery embolization | Depict sequential selection of prostatic feeding arteries and particle delivery; show delayed volume change rather than immediate guaranteed symptom or sexual-function outcomes. |
| Uterine fibroid embolization | Depict sequential uterine artery catheterization and particle delivery on both sides, followed by reduced fibroid perfusion; identify shrinkage as a later response. |

## 3. Make the illustrations medically responsible and readable
- Check each sequence against suitable public specialist guidance; reuse and extend the shared source registry where needed.
- Label the scenes as simplified educational illustrations, not patient imaging, exact anatomy, or guaranteed outcomes.
- Correct only animation-related stage wording and captions that conflict with the sequence or overstate results; leave other clinical content untouched.
- Make corresponding English and Malayalam stages clinically equivalent and keep labels readable without clipping.
- Document remaining clinical questions for Dr. Sagar’s review; do not claim clinician approval until supplied.

## 4. Verify every scene, not just a sample
- Exercise all 13 procedures at initial, intermediate, transition and completed stages.
- Check device-to-tip alignment, vessel containment, particle travel, persistent implants and treatment/response timing.
- Verify scroll forward/backward, stage controls, keyboard use and reduced-motion presentation.
- Check English and Malayalam on phone, short tablet and desktop sizes for overlapping text, clipped captions, blank frames and excessive scrolling.
- Add small tests for stage selection, endpoints and sequence invariants, and run them alongside browser checks.
- Preserve working procedure links, homepage order, forms, images, URLs, SEO metadata, structured data and 404 behaviour.

## Technical approach
- Keep the existing React/Framer Motion and custom SVG scene architecture; do not replace the illustrations with generic videos or generated medical imagery.
- Introduce typed, procedure-specific stage definitions and a shared controller instead of relying on beat-index clamping.
- Use path-based device movement, connected tip/shaft geometry, bounded particle trajectories and unique SVG identifiers.
- Keep procedure-specific anatomy in its own scene while sharing timing, controls and accessible captions.

## Completion
All 13 corrected animations will be available in preview after implementation and verification. Publishing is separate; clinical sign-off remains a review task for Dr. Sagar.
