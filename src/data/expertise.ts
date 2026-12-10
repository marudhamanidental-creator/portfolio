import type { ExpertiseArea } from "../types/content";

/**
 * Patient-education content for each area of expertise.
 * Written to be accurate and conservative: no guaranteed outcomes,
 * and every page reminds readers that treatment follows an examination.
 * CONFIRM: to be reviewed by Dr. C. Marudhamani before launch.
 */
export const expertise: ExpertiseArea[] = [
  {
    slug: "dental-implantology",
    title: "Dental Implantology",
    shortTitle: "Implantology",
    illustration: "implant",
    order: 1,
    summary: "Replacing missing teeth with titanium implants that are placed in the jawbone and support a crown, bridge or denture.",
    intro:
      "A dental implant is a small titanium post placed in the jawbone where a tooth is missing. Once the bone has healed around it, the implant supports a crown, a bridge or a denture.",
    explanation: [
      "Implants are planned around the bone that is available, the position of nearby nerves and sinuses, and the patient's general health. A clinical examination and X-ray imaging — often a 3D CBCT scan — come first.",
      "Placement is a minor surgical procedure, usually under local anaesthesia. The bone then needs time to bond with the implant surface, a process called osseointegration, which commonly takes a few months before the final tooth is fitted.",
      "Where bone has been lost, grafting or a sinus lift may be advised before or during implant placement. Whether an implant is suitable is decided only after assessment.",
    ],
    treatments: [
      { title: "Single-tooth implants", text: "An implant and crown replace one missing tooth without preparing the neighbouring teeth." },
      { title: "Implant-supported bridges", text: "Two or more implants support a bridge to replace several missing teeth." },
      { title: "Implant-retained dentures", text: "Implants help hold a denture firmly in place, improving stability for chewing and speaking." },
      { title: "Bone grafting and sinus lift", text: "Procedures that rebuild bone volume where it is insufficient to hold an implant." },
    ],
    whenToSeek: [
      "One or more teeth are missing or have been advised for removal",
      "A removable denture feels loose or uncomfortable",
      "You want to understand whether implants are suitable for you",
    ],
    faqs: [
      { q: "Is implant surgery painful?", a: "Placement is done under local anaesthesia, so the procedure itself should not be painful. Some swelling and soreness for a few days afterwards is common and is usually managed with prescribed medication and aftercare." },
      { q: "How long does the whole process take?", a: "It varies. Many cases take a few months from placement to the final crown because the bone needs time to heal. Grafting can extend this. A timeline is given after assessment." },
      { q: "Can anyone have implants?", a: "Many adults can, but uncontrolled diabetes, heavy smoking, some medications and insufficient bone can affect suitability or healing. These are discussed openly during consultation." },
      { q: "How long do implants last?", a: "With good oral hygiene and regular reviews, implants can function for many years. No lifetime result can be guaranteed; outcomes depend on general health, habits and maintenance." },
    ],
    relatedCategories: ["dental-implant-education", "treatment-guides"],
  },
  {
    slug: "wisdom-tooth-surgery",
    title: "Wisdom Tooth Surgery",
    shortTitle: "Wisdom Teeth",
    illustration: "wisdom",
    order: 2,
    summary: "Assessment and surgical removal of impacted or problematic wisdom teeth.",
    intro:
      "Wisdom teeth are the third molars, usually the last teeth to come through in the late teens or twenties. When there is not enough room, they may become impacted — trapped partly or fully in the gum or bone.",
    explanation: [
      "Not every wisdom tooth needs to be removed. Removal is usually advised when a wisdom tooth causes repeated infection of the surrounding gum (pericoronitis), decay, damage to the neighbouring tooth, a cyst, or other problems.",
      "An X-ray shows the position of the tooth and its relationship to the nerve in the lower jaw. Where the roots lie close to the nerve, a CBCT scan may be recommended to plan the safest approach.",
      "Surgical removal is commonly carried out under local anaesthesia. Recovery usually involves a few days of swelling and stiffness, eased by following the aftercare instructions closely.",
    ],
    treatments: [
      { title: "Clinical and radiographic assessment", text: "Examination and imaging to decide whether removal is needed at all." },
      { title: "Surgical extraction", text: "Careful removal of impacted teeth, sometimes in sections, to protect bone and nearby structures." },
      { title: "Management of pericoronitis", text: "Treatment of infection around a partly erupted wisdom tooth." },
      { title: "Aftercare and review", text: "Clear written instructions and a follow-up review to check healing." },
    ],
    whenToSeek: [
      "Pain, swelling or a bad taste around a back tooth",
      "Difficulty opening the mouth fully",
      "Food trapping or decay at the back of the mouth",
    ],
    faqs: [
      { q: "Should all wisdom teeth be removed?", a: "No. Healthy wisdom teeth that are fully erupted, functional and easy to clean can often stay. Removal is advised when there is a clear clinical reason." },
      { q: "What is recovery like?", a: "Most people have swelling and discomfort for three to five days, sometimes longer after a difficult extraction. Rest, prescribed medication and gentle care of the site help healing." },
      { q: "What is a dry socket?", a: "A painful condition that can occur a few days after extraction when the blood clot is lost from the socket. Avoiding smoking and following aftercare instructions lowers the risk; it is treatable if it happens." },
      { q: "Is there a risk to the nerve?", a: "In the lower jaw, a wisdom tooth can lie close to a nerve that supplies feeling to the lip and chin. The risk is assessed on imaging beforehand and explained to you before consent." },
    ],
    relatedCategories: ["wisdom-tooth-awareness", "oral-maxillofacial-surgery"],
  },
  {
    slug: "maxillofacial-trauma",
    title: "Maxillofacial Trauma",
    shortTitle: "Facial Trauma",
    illustration: "trauma",
    order: 3,
    summary: "Care of injuries to the teeth, jaws and facial bones following accidents, falls or sports injuries.",
    intro:
      "Maxillofacial trauma covers injuries to the soft tissues, teeth and bones of the face and jaws — commonly from road traffic accidents, falls, sport or assault.",
    explanation: [
      "Facial injuries can affect breathing, eyesight, chewing and appearance. Life-threatening injuries are always treated first in an emergency department; the oral and maxillofacial surgeon then assesses the face and jaws.",
      "Fractures of the jaw are diagnosed with clinical examination and imaging. Depending on the injury, treatment may involve closed reduction and fixation of the teeth together, or open surgery with small titanium plates and screws to hold the bones in position while they heal.",
      "Injuries to the teeth — such as knocked-out or displaced teeth — are time-sensitive and should be seen as soon as possible.",
    ],
    treatments: [
      { title: "Jaw fracture management", text: "Repositioning and stabilising fractured bones of the lower and upper jaw." },
      { title: "Dento-alveolar injuries", text: "Treatment of fractured, displaced or knocked-out teeth and their supporting bone." },
      { title: "Soft-tissue repair", text: "Careful repair of lacerations of the lips, cheeks and mouth." },
      { title: "Follow-up and rehabilitation", text: "Monitoring of healing, bite and jaw movement after injury." },
    ],
    whenToSeek: [
      "A change in your bite after a blow to the face",
      "Pain, swelling or numbness of the jaw, cheek or lip after injury",
      "A tooth that has been knocked out or loosened",
    ],
    faqs: [
      { q: "What should I do if a tooth is knocked out?", a: "Hold it by the crown, not the root. If it is clean, try to place it back in the socket; otherwise keep it in milk or the patient's saliva and seek dental care immediately." },
      { q: "Will my jaws need to be wired together?", a: "Not always. Many fractures today are fixed with small plates that allow earlier jaw movement. The approach depends on the type and position of the fracture." },
      { q: "Is facial trauma an emergency?", a: "Any injury affecting breathing, consciousness, eyesight or causing heavy bleeding needs the nearest emergency department first. Jaw and dental injuries should then be assessed promptly." },
    ],
    relatedCategories: ["oral-maxillofacial-surgery", "patient-education"],
  },
  {
    slug: "oral-pathology",
    title: "Oral Pathology",
    shortTitle: "Oral Pathology",
    illustration: "pathology",
    order: 4,
    summary: "Diagnosis and surgical management of cysts, growths, ulcers and other lesions of the mouth and jaws.",
    intro:
      "Oral pathology concerns diseases that affect the lining of the mouth, the jaws and the salivary glands — including ulcers, white or red patches, lumps, cysts and tumours.",
    explanation: [
      "Most changes in the mouth are harmless, but some need investigation. A mouth ulcer, patch or lump that has not healed within two to three weeks should always be examined.",
      "When the cause is not clear from examination alone, a biopsy — removing a small piece of tissue under local anaesthesia for laboratory analysis — gives a definite diagnosis.",
      "Treatment depends on the diagnosis and may include monitoring, surgical removal of a cyst or growth, or referral to an appropriate specialist team.",
    ],
    treatments: [
      { title: "Examination and screening", text: "Careful inspection of the oral tissues, especially for patients who use tobacco or areca nut." },
      { title: "Biopsy", text: "Tissue sampling to establish an accurate diagnosis." },
      { title: "Cyst and lesion removal", text: "Surgical treatment of jaw cysts and benign growths." },
      { title: "Coordinated referral", text: "Timely onward referral where specialist oncology care is needed." },
    ],
    whenToSeek: [
      "An ulcer, lump or patch in the mouth lasting more than two to three weeks",
      "A white or red patch inside the mouth",
      "Unexplained swelling of the jaw or numbness of the lip",
    ],
    faqs: [
      { q: "Is a biopsy painful?", a: "It is done under local anaesthesia. Mild soreness afterwards is common and usually settles within a few days." },
      { q: "Does a biopsy mean I have cancer?", a: "No. A biopsy is simply the most reliable way to find out what a lesion is. Many biopsies show harmless conditions." },
      { q: "Does tobacco use matter?", a: "Yes. Tobacco in any form and areca nut are significant risk factors for oral cancer. Regular examination and stopping these habits are strongly advised." },
    ],
    relatedCategories: ["oral-pathology", "oral-health"],
  },
  {
    slug: "tmj-management",
    title: "TMJ Management",
    shortTitle: "TMJ",
    illustration: "tmj",
    order: 5,
    summary: "Assessment and care of jaw joint pain, clicking, locking and restricted mouth opening.",
    intro:
      "The temporomandibular joints (TMJ) connect the lower jaw to the skull just in front of the ears. Temporomandibular disorders can cause pain, clicking, locking and difficulty opening the mouth.",
    explanation: [
      "TMJ disorders have many causes, including muscle tension, teeth clenching or grinding, joint inflammation, displacement of the joint disc, arthritis and injury.",
      "Most people improve with conservative care: rest, a soft diet, heat or cold, jaw exercises, medication and, where appropriate, an occlusal splint worn at night.",
      "A small number of patients with persistent joint problems may benefit from further imaging and procedures such as joint lavage (arthrocentesis). Surgery is considered only when conservative measures have not helped.",
    ],
    treatments: [
      { title: "Diagnosis", text: "Examination of the joints, muscles and bite, with imaging when indicated." },
      { title: "Conservative therapy", text: "Self-care advice, exercises, medication and occlusal splints." },
      { title: "Arthrocentesis", text: "A minimally invasive washing of the joint for selected cases." },
      { title: "Dislocation management", text: "Treatment of a jaw that has locked open or dislocates repeatedly." },
    ],
    whenToSeek: [
      "Pain in front of the ear, especially when chewing",
      "Clicking with pain, or the jaw locking",
      "Reduced mouth opening or frequent headaches on waking",
    ],
    faqs: [
      { q: "Is jaw clicking a problem?", a: "Painless clicking on its own is common and often needs no treatment. Clicking with pain, locking or reduced opening should be assessed." },
      { q: "Will I need surgery?", a: "Rarely. Most TMJ problems are managed without surgery. Surgical options are reserved for specific joint conditions that do not respond to conservative care." },
      { q: "Can stress affect the jaw?", a: "Yes. Stress is commonly linked with clenching and grinding, which can strain the jaw muscles and joints." },
    ],
    relatedCategories: ["jaw-health", "patient-education"],
  },
  {
    slug: "corrective-jaw-surgery",
    title: "Corrective Jaw Surgery",
    shortTitle: "Orthognathic",
    illustration: "orthognathic",
    order: 6,
    summary: "Orthognathic surgery to correct jaw discrepancies that affect the bite, breathing, speech or facial balance.",
    intro:
      "Corrective jaw (orthognathic) surgery repositions the upper jaw, lower jaw or chin when they are significantly out of proportion — problems that orthodontic braces alone cannot correct.",
    explanation: [
      "Jaw discrepancies can affect chewing, speech, breathing and facial balance. Treatment is planned jointly with an orthodontist: braces usually align the teeth before surgery and refine the bite afterwards.",
      "Surgery is performed under general anaesthesia in a hospital setting, usually through incisions inside the mouth. The repositioned bones are held with small titanium plates and screws.",
      "The total journey, including orthodontics, often takes between one and two years. Detailed records, imaging and planning come before any decision is made.",
    ],
    treatments: [
      { title: "Combined planning", text: "Joint assessment with an orthodontist, records and surgical planning." },
      { title: "Upper and lower jaw surgery", text: "Repositioning of the maxilla and/or mandible to correct the bite." },
      { title: "Genioplasty", text: "Chin repositioning for function and facial balance." },
      { title: "Post-operative care", text: "Structured follow-up of healing, diet and jaw function." },
    ],
    whenToSeek: [
      "Difficulty biting or chewing because the jaws do not meet properly",
      "A markedly protruding or receding jaw",
      "An orthodontist has suggested a surgical opinion",
    ],
    faqs: [
      { q: "At what age is jaw surgery done?", a: "Usually after facial growth has finished — typically in the late teens for females and somewhat later for males — so that results are stable." },
      { q: "Will there be visible scars?", a: "Most corrective jaw procedures are performed from inside the mouth, so external scars are uncommon." },
      { q: "How long is recovery?", a: "Initial recovery commonly takes a few weeks, with a soft diet and gradual return of normal jaw movement over the following months." },
    ],
    relatedCategories: ["jaw-health", "oral-maxillofacial-surgery"],
  },
  {
    slug: "orofacial-infections",
    title: "Orofacial Infections",
    shortTitle: "Infections",
    illustration: "infection",
    order: 7,
    summary: "Diagnosis and treatment of dental abscesses and spreading infections of the face and neck.",
    intro:
      "Orofacial infections most often start from a decayed tooth, a failed root canal treatment or a partly erupted wisdom tooth, and can spread into the tissues of the face and neck.",
    explanation: [
      "A dental abscess causes pain and swelling and, if untreated, infection can spread into the deeper spaces of the face and neck. Spreading infection can become serious.",
      "Treatment removes the source of infection — through root canal treatment or extraction — and drains any collection of pus. Antibiotics support, but rarely replace, this treatment.",
      "Swelling that affects breathing or swallowing, a swollen floor of the mouth, fever or difficulty opening the mouth needs urgent hospital assessment.",
    ],
    treatments: [
      { title: "Assessment of swelling", text: "Clinical examination and imaging to find the source and extent of infection." },
      { title: "Incision and drainage", text: "Draining an abscess to relieve pressure and pain." },
      { title: "Source control", text: "Extraction or referral for root canal treatment of the cause." },
      { title: "Medical management", text: "Appropriate antibiotics and pain relief, with review until resolved." },
    ],
    whenToSeek: [
      "Facial swelling, toothache with fever, or a bad taste with pus",
      "Swelling under the jaw or difficulty opening the mouth",
      "Urgently: difficulty breathing or swallowing — go to an emergency department",
    ],
    faqs: [
      { q: "Will antibiotics alone cure a dental abscess?", a: "Usually not. Antibiotics may reduce symptoms, but the source — the infected tooth or tissue — must be treated to stop the infection returning." },
      { q: "When is a swelling an emergency?", a: "If swelling makes breathing or swallowing difficult, spreads to the eye or neck, or comes with high fever, seek emergency hospital care immediately." },
      { q: "Can infections be prevented?", a: "Regular dental check-ups and early treatment of decay greatly reduce the risk of abscesses." },
    ],
    relatedCategories: ["oral-health", "patient-education"],
  },
];
