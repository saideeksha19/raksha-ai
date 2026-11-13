import { assertValidProtocols } from "./schema";
import type { FirstAidProtocol } from "./types";

const rawProtocols: FirstAidProtocol[] = [
  {
    id: "severe-bleeding",
    version: "1.0.0",
    title: "Severe bleeding",
    category: "Bleeding & wounds",
    severity: {
      level: "critical",
      label: "Life-threatening if not controlled",
      limitations:
        "General first-aid education only. Act only if safe; severe injuries require professional emergency care. Techniques and outcomes depend on circumstances.",
    },
    summary:
      "Severe bleeding can be life-threatening. Prioritize safety, firm direct pressure, and calling emergency services (112 in India).",
    immediatePriorities: [
      "Make the scene safe and protect yourself if possible (gloves/clean barrier).",
      "Apply firm, continuous direct pressure to the wound.",
      "Call 112 in India (or local emergency number) as soon as possible.",
      "Treat for shock: keep the person lying down, warm, and reassured if possible.",
    ],
    steps: [
      "1. Check for danger. If available, wear disposable gloves or use a clean barrier.",
      "2. Expose the wound if needed and apply firm, direct pressure with a sterile dressing, pad, or clean cloth.",
      "3. If an object is embedded, do not remove it. Apply pressure around the object to control bleeding.",
      "4. If blood soaks through, place another dressing on top and continue pressure. Do not remove the original dressing.",
      "5. Once controlled, secure the dressing with a bandage firm enough to maintain pressure but not so tight that it cuts off circulation.",
      "6. Help the person lie down. If no injury prevents it, raise and support their legs and keep them warm.",
      "7. Monitor breathing and responsiveness and follow emergency dispatcher instructions until help arrives.",
    ],
    actionsToAvoid: [
      "Do not remove an embedded object or press directly on it.",
      "Do not give food or drink in case urgent treatment is needed.",
      "Do not delay calling emergency services.",
      "Do not leave the person alone if you can avoid it.",
    ],
    warningSigns: [
      "Bleeding that spurts, pools, or cannot be controlled with pressure.",
      "Signs of shock: pale/cold/clammy skin, dizziness, confusion, rapid breathing or pulse, weakness.",
      "Reduced responsiveness, loss of consciousness, or breathing difficulty.",
    ],
    whenToSeekProfessionalHelp: [
      "Any significant, deep, or heavily bleeding wound, embedded object, or bleeding requiring sustained pressure needs urgent medical assessment.",
      "Seek care if there is concern about contamination or later signs of infection.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for severe/uncontrolled bleeding, signs of shock, unresponsiveness, or breathing difficulty.",
    ],
    medicalSource: {
      name: "NHS inform: Severe bleeding (first aid)",
      url: "https://www.nhsinform.scot/illnesses-and-conditions/injuries/skin-injuries/severe-bleeding",
      publisher: "NHS inform (Scotland)",
    },
    lastReviewed: "2026-11-12",
    tags: ["severe bleeding", "hemorrhage", "pressure", "shock", "wound", "trauma", "embedded object"],
    notes: [
      "Application-authored summary of verified source guidance; always follow emergency dispatcher instructions.",
    ],
  },
  {
    id: "minor-cuts-and-wounds",
    version: "1.0.0",
    title: "Minor cuts and wounds",
    category: "Bleeding & wounds",
    severity: {
      level: "low",
      label: "Usually minor but can require care",
      limitations:
        "For small cuts and grazes only. Deep, large, heavily contaminated, or bite wounds may need medical assessment.",
    },
    summary:
      "Most minor cuts and grazes can be managed by stopping minor bleeding, cleaning the wound, covering it, and watching for infection.",
    immediatePriorities: [
      "Wash hands if possible and stop minor bleeding with gentle pressure.",
      "Clean the wound to reduce infection risk.",
      "Cover with a suitable plaster or dressing.",
      "Monitor for signs that medical care is needed.",
    ],
    steps: [
      "1. Wash and dry your hands if possible.",
      "2. If bleeding, apply gentle pressure with a clean cloth or bandage and raise the area if practical until bleeding stops.",
      "3. Rinse the cut or graze under running water to remove dirt. Pat dry around the wound.",
      "4. Cover with a sterile plaster or dressing. Replace it if it becomes wet or dirty.",
      "5. Check the wound over the next days for healing and signs of infection.",
    ],
    actionsToAvoid: [
      "Do not remove objects embedded in a wound; seek medical help.",
      "Do not ignore wounds that are deep, dirty, or caused by bites.",
      "Do not ignore increasing redness, swelling, pain, pus, or fever.",
    ],
    warningSigns: [
      "Bleeding that does not stop with pressure.",
      "Deep or gaping wound, embedded object, or animal/human bite.",
      "Signs of infection: increasing redness, warmth, swelling, pus, red streaks, worsening pain, or fever.",
      "Numbness or difficulty moving the area.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek medical advice if the wound is deep/dirty, caused by a bite, shows signs of infection, is not healing, or you are unsure about tetanus protection.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) if bleeding is severe/uncontrolled or there is a serious associated injury.",
    ],
    medicalSource: {
      name: "NHS: Cuts and grazes",
      url: "https://www.nhs.uk/conditions/cuts-and-grazes/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["cut", "graze", "minor wound", "dressing", "infection", "first aid"],
  },
  {
    id: "burns-and-scalds",
    version: "1.0.0",
    title: "Burns and scalds",
    category: "Burns & temperature",
    severity: {
      level: "high",
      label: "Can be serious depending on cause, size, depth, and location",
      limitations:
        "Chemical, electrical, large/deep, facial/airway, or circumferential burns are emergencies. Burn severity is not always obvious at first.",
    },
    summary:
      "Cool the burn promptly with cool running water, protect it, and seek urgent or emergency care when burns are severe or you are unsure.",
    immediatePriorities: [
      "Stop the burning process and make the area safe.",
      "Cool the burn with cool running water for 20 minutes as soon as possible.",
      "Remove clothing/jewellery near the burn if not stuck to skin.",
      "Cover loosely and seek medical or emergency help as appropriate.",
    ],
    steps: [
      "1. Ensure safety and remove the person from the heat source (flames, hot liquid, chemical, or electricity if safe to isolate).",
      "2. Cool the burn or scald under cool running water for 20 minutes as soon as possible (ideally within 3 hours). If running water is not available, use other cool water if possible.",
      "3. Remove rings, watches, belts, or clothing near the burned area before swelling starts, but do not remove anything stuck to the skin.",
      "4. After cooling, cover the burn loosely with cling film or a clean, non-fluffy dressing.",
      "5. Keep the person warm by covering unburned areas, especially for larger burns or children, while the burn itself is cooled/protected.",
      "6. Get medical advice or emergency care depending on the burn's cause, size, depth, and location.",
    ],
    actionsToAvoid: [
      "Do not use ice, iced water, creams, oils, butter, toothpaste, or greasy substances.",
      "Do not burst blisters.",
      "Do not apply adhesive dressings directly to the burn or use fluffy materials.",
      "Do not remove anything stuck to the burn.",
      "Do not touch or breathe on the burn.",
    ],
    warningSigns: [
      "Large or deep burn, or burn to face, neck, hands, feet, joints, genitals, or around a limb.",
      "Chemical or electrical burn, or possible smoke/inhalation injury.",
      "Signs of shock, breathing difficulty, confusion, or reduced consciousness.",
      "Burn in a baby/young child, older person, or someone with medical vulnerabilities.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek urgent medical advice if you are unsure about the severity, if blistering is significant, pain is not controlled, or there are signs of infection during healing.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for large/deep burns, chemical/electrical burns, burns involving face/airway, or if the person is very unwell.",
    ],
    medicalSource: {
      name: "NHS: Burns and scalds",
      url: "https://www.nhs.uk/conditions/burns-and-scalds/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["burn", "scald", "cooling", "chemical burn", "electrical burn", "blister", "fire"],
    notes: [
      "Cooling guidance based on NHS: cool running water for 20 minutes as soon as possible (within 3 hours).",
    ],
  },
  {
    id: "choking",
    version: "1.0.0",
    title: "Choking",
    category: "Breathing & airway",
    severity: {
      level: "critical",
      label: "Airway emergency",
      limitations:
        "Techniques differ for infants, children, pregnant people, and larger-bodied individuals. This is general adult-oriented guidance; follow dispatcher instructions and first-aid training.",
    },
    summary:
      "If someone is choking severely, give back blows and abdominal thrusts as appropriate and call emergency services. Start CPR if they become unresponsive.",
    immediatePriorities: [
      "Assess whether the person can cough, speak, or breathe.",
      "Encourage coughing if the airway is mildly blocked.",
      "For severe choking, give cycles of up to 5 back blows and up to 5 abdominal thrusts as appropriate.",
      "Call 112 in India (or local emergency number) and start CPR if unresponsive.",
    ],
    steps: [
      "1. If the person can cough effectively, encourage them to keep coughing and stay with them.",
      "2. If they cannot cough, speak, or breathe: stand to the side and slightly behind, support their chest, and lean them well forward.",
      "3. Give up to 5 sharp back blows between the shoulder blades with the heel of your hand. Check after each blow if the blockage has cleared.",
      "4. If still choking, give up to 5 abdominal thrusts (if appropriate): stand behind, place a fist above the navel and below the ribs, grasp it with your other hand, and pull sharply inwards and upwards.",
      "5. Repeat cycles of up to 5 back blows and up to 5 abdominal thrusts until the object comes out, the person can breathe/cough, or they become unresponsive.",
      "6. If unresponsive, lower them to the ground, call 112 if not already done, and start CPR. Check the mouth only if you can see an object to remove; do not perform blind finger sweeps.",
    ],
    actionsToAvoid: [
      "Do not perform blind finger sweeps.",
      "Do not interfere if the person is coughing effectively (encourage coughing).",
      "Do not delay emergency help for severe or persistent choking.",
      "Do not use infant techniques on adults or adult abdominal thrusts on infants; follow age-appropriate training.",
    ],
    warningSigns: [
      "Inability to speak, cry, cough effectively, or breathe.",
      "Silent attempts to cough, clutching the throat, or high-pitched noises.",
      "Blue/grey/pale lips or skin, distress, or loss of consciousness.",
      "Persistent breathing difficulty, pain, or cough after the object is removed.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek medical assessment after any significant choking episode, especially if back blows/abdominal thrusts were needed or symptoms persist.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for severe choking, if the person becomes unresponsive, or if the obstruction does not clear.",
    ],
    medicalSource: {
      name: "NHS inform: Choking (adult)",
      url: "https://www.nhsinform.scot/illnesses-and-conditions/injuries/first-aid/choking-adult",
      publisher: "NHS inform (Scotland)",
    },
    lastReviewed: "2026-11-12",
    tags: ["choking", "airway", "back blows", "abdominal thrusts", "heimlich", "breathing"],
    notes: [
      "Some people (e.g. pregnant or larger-bodied individuals) may require chest thrusts instead of abdominal thrusts per trained guidance. Reputable sources may vary in technique details.",
    ],
  },
  {
    id: "unconsciousness",
    version: "1.0.0",
    title: "Unconsciousness (unresponsive person)",
    category: "Neurological & consciousness",
    severity: {
      level: "critical",
      label: "Potentially life-threatening",
      limitations:
        "Cause may be unknown. The key assessment is responsiveness and normal breathing; actions differ if the person is not breathing normally.",
    },
    summary:
      "If someone is unresponsive, check breathing and call for help. Place in the recovery position if breathing normally; start CPR if not breathing normally.",
    immediatePriorities: [
      "Check for danger, response, and normal breathing.",
      "Call 112 in India (or local emergency number).",
      "If breathing normally, place in the recovery position and monitor.",
      "If not breathing normally, start CPR and use an AED if available.",
    ],
    steps: [
      "1. Ensure safety. Check response by gently shaking the shoulders and asking loudly if they are okay.",
      "2. If there is no response, shout for help. Call 112 in India (or ask someone to call) and get an AED/defibrillator if available.",
      "3. Open the airway and check for normal breathing for no more than 10 seconds. Look for chest movement and listen/feel for breath; ignore occasional gasps.",
      "4. If breathing normally and there is no life-threatening injury preventing movement, place them in the recovery position to keep the airway clear. Monitor breathing and responsiveness continuously.",
      "5. If not breathing normally or only gasping, begin CPR immediately and use an AED as soon as available, following its prompts and dispatcher guidance.",
      "6. If you suspect a spinal injury, avoid unnecessary movement and keep the head/neck as still as possible while prioritizing airway and breathing.",
    ],
    actionsToAvoid: [
      "Do not leave an unresponsive person alone if avoidable.",
      "Do not give food or drink.",
      "Do not mistake agonal gasps for normal breathing.",
      "Do not move someone unnecessarily if a serious spinal injury is suspected.",
    ],
    warningSigns: [
      "No response to voice or touch.",
      "Not breathing normally or only gasping (possible cardiac arrest).",
      "Seizure, severe bleeding, chest pain, head injury, or signs of poisoning/overdose.",
      "Breathing becomes noisy, irregular, or stops.",
    ],
    whenToSeekProfessionalHelp: [
      "Any episode of unresponsiveness requires urgent medical evaluation, even if the person appears to recover.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for any unresponsive person, especially if breathing is not normal, is uncertain, or the person deteriorates.",
    ],
    medicalSource: {
      name: "NHS: How to put someone in the recovery position",
      url: "https://www.nhs.uk/tests-and-treatments/first-aid/recovery-position/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["unconscious", "unresponsive", "recovery position", "breathing", "collapse", "CPR"],
    notes: [
      "General first aid overview: https://www.nhs.uk/conditions/first-aid/ (NHS).",
    ],
  },
  {
    id: "seizures",
    version: "1.0.0",
    title: "Seizures",
    category: "Neurological & consciousness",
    severity: {
      level: "high",
      label: "Can be serious; emergency in specific situations",
      limitations:
        "Seizure types and individual care plans vary. Some people with epilepsy may not need emergency transport for a typical brief seizure, but certain situations are emergencies.",
    },
    summary:
      "Protect the person from injury, do not restrain them, time the seizure, and place them in the recovery position after convulsions stop. Call emergency services when indicated.",
    immediatePriorities: [
      "Keep the person safe and protect their head; clear nearby hazards if possible.",
      "Do not restrain them or put anything in their mouth.",
      "Time the seizure and stay with them.",
      "After convulsions stop, check breathing and place in the recovery position.",
    ],
    steps: [
      "1. Stay calm. Only move the person if they are in immediate danger (e.g. near traffic, water, fire, or hot surfaces).",
      "2. Cushion their head with something soft if they are on the ground. Loosen tight clothing around the neck to aid breathing.",
      "3. Do not restrain their movements and do not put anything in their mouth. Remove nearby objects that could cause injury if safe to do so.",
      "4. Note the time the seizure starts and how long it lasts.",
      "5. When convulsions stop, turn them onto their side (recovery position) if possible and check that they are breathing normally. Stay with them and talk calmly until they recover.",
      "6. Check for injuries. Do not give food or drink until they are fully recovered and alert.",
    ],
    actionsToAvoid: [
      "Do not hold the person down or try to stop their movements.",
      "Do not put anything in their mouth, including fingers.",
      "Do not give food or drink until fully recovered.",
      "Do not assume all seizures are the same; follow known individual care plans only if trained/authorized.",
    ],
    warningSigns: [
      "Seizure lasts more than 5 minutes, or longer than is usual for that person.",
      "Repeated seizures without regaining consciousness between them.",
      "First-time seizure or unknown medical history.",
      "Serious injury, breathing difficulty after the seizure, seizure in water, or person does not recover as expected.",
    ],
    whenToSeekProfessionalHelp: [
      "Anyone who has had a first seizure should be urgently assessed by a medical professional.",
      "People with known epilepsy should seek advice if seizure pattern, frequency, duration, or recovery changes, or as directed by their care plan.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) if it is a first seizure, lasts more than 5 minutes, seizures repeat without recovery, the person is injured, has trouble breathing after, or remains unresponsive.",
    ],
    medicalSource: {
      name: "NHS: What to do if someone has a seizure (fit)",
      url: "https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["seizure", "fit", "convulsion", "epilepsy", "recovery position", "neurological"],
    notes: [
      "Some people have individualized emergency medication plans; only follow if you are trained and it is part of their plan.",
    ],
  },
  {
    id: "suspected-fractures",
    version: "1.0.0",
    title: "Suspected fractures",
    category: "Injuries & musculoskeletal",
    severity: {
      level: "high",
      label: "Potentially serious injury",
      limitations:
        "Fractures cannot be confirmed without medical assessment/imaging. Open fractures, head/neck/back/pelvis/hip injuries, and severe deformity are emergencies.",
    },
    summary:
      "Keep the injured area still and supported, avoid unnecessary movement, control bleeding if present, and seek urgent or emergency care.",
    immediatePriorities: [
      "Keep the person still and support the injured area in the position found.",
      "Call 112 in India (or local emergency number) for serious injuries or if in doubt.",
      "Control bleeding without pressing on exposed bone.",
      "Treat for shock and arrange safe transport/assessment.",
    ],
    steps: [
      "1. Ensure safety. Ask the person to keep still and support the injured part with your hands or padding (e.g. folded clothing/cushions) to prevent movement.",
      "2. If there is bleeding, apply gentle pressure around the wound with a clean dressing; do not press on protruding bone. Cover open wounds if possible.",
      "3. Do not try to straighten or realign the limb. Immobilize/support the area (and joints above and below, if practical) without causing further pain or harm.",
      "4. If a sling or padding can be used safely and you know how, support an injured arm/wrist/shoulder. Keep checking comfort and circulation if bandaged (not too tight).",
      "5. Keep the person warm and reassured. Do not let them eat or drink in case urgent treatment/surgery is needed.",
      "6. Seek emergency help for serious fractures or suspected spinal/pelvic/hip injuries. Do not allow weight-bearing on a suspected broken leg/ankle/hip.",
    ],
    actionsToAvoid: [
      "Do not move the person unnecessarily, especially with suspected head, neck, back, hip, or pelvic injury.",
      "Do not try to push protruding bone back in or realign the injury.",
      "Do not give food or drink.",
      "Do not test the injury by moving it.",
    ],
    warningSigns: [
      "Severe pain, swelling, bruising, deformity, or inability to move/use the limb.",
      "Bone visible through skin (open fracture) or heavy bleeding.",
      "Numbness, tingling, pale/cold/blue limb, or reduced circulation beyond the injury.",
      "Suspected head, neck, back, hip, or pelvic injury; unresponsiveness; or breathing difficulty.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek urgent medical assessment for any suspected fracture, significant pain/swelling, deformity, or inability to bear weight or use the limb.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for open fractures, severe bleeding, suspected spinal/pelvic/hip injury, major trauma, unresponsiveness, or if safe transport is not possible.",
    ],
    medicalSource: {
      name: "St John Ambulance: Broken bones and fractures",
      url: "https://www.sja.org.uk/get-advice/first-aid-advice/bones-and-muscles/broken-bones-and-fractures/",
      publisher: "St John Ambulance",
    },
    lastReviewed: "2026-11-12",
    tags: ["fracture", "broken bone", "immobilize", "splint", "sling", "injury", "trauma"],
    notes: [
      "If spinal injury is suspected, keep the person still and call emergency services unless there is immediate danger.",
    ],
  },
  {
    id: "sprains",
    version: "1.0.0",
    title: "Sprains",
    category: "Injuries & musculoskeletal",
    severity: {
      level: "moderate",
      label: "Often not life-threatening but can be significant",
      limitations:
        "Sprains can be hard to distinguish from fractures. Severe pain, deformity, inability to bear weight, or numbness needs medical assessment.",
    },
    summary:
      "For a suspected sprain, rest and protect the area, cool with ice wrapped in cloth, use comfortable compression/support, and elevate. Seek care if severe or not improving.",
    immediatePriorities: [
      "Stop activity and protect the injured joint/limb.",
      "Cool with an ice pack wrapped in cloth for short periods.",
      "Use comfortable support/compression and elevate if possible.",
      "Seek medical advice if a fracture is possible or symptoms are severe.",
    ],
    steps: [
      "1. Rest the injured area and avoid activities that cause pain. Protect it from further injury.",
      "2. Apply an ice pack or cold compress wrapped in a cloth for up to 20 minutes, every 2–3 hours as needed. Do not apply ice directly to the skin.",
      "3. If available, use comfortable compression/support (e.g. elastic bandage) to help limit swelling, ensuring it is not too tight.",
      "4. Elevate the injured limb when possible to help reduce swelling.",
      "5. Avoid heat, alcohol, running, and massage in the early stage if they worsen swelling or pain.",
      "6. Gradually return to movement as pain allows. Seek assessment if symptoms are severe, not improving, or you suspect a fracture.",
    ],
    actionsToAvoid: [
      "Do not apply ice directly to skin.",
      "Do not continue strenuous activity or weight-bearing through significant pain.",
      "Do not wrap bandages so tightly that they cause numbness, tingling, increased pain, or color change.",
      "Do not assume a severe injury is only a sprain if there is deformity or inability to use the limb.",
    ],
    warningSigns: [
      "Severe pain, obvious deformity, or inability to bear weight/use the joint.",
      "Numbness, tingling, coldness, or pale/blue skin (possible nerve/circulation problem).",
      "Worsening swelling/pain or no improvement after a few days.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek medical assessment if you suspect a fracture, cannot walk/use the limb, pain/swelling is severe, or symptoms do not improve with self-care.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) if there is major trauma, suspected open fracture/severe deformity, heavy bleeding, or the person cannot be safely transported.",
    ],
    medicalSource: {
      name: "NHS: Sprains and strains",
      url: "https://www.nhs.uk/conditions/sprains-and-strains/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["sprain", "strain", "PRICE", "RICE", "swelling", "joint", "ankle", "wrist"],
    notes: [
      "NHS guidance uses protection, rest, ice, compression, elevation (PRICE). Follow clinician advice for rehabilitation.",
    ],
  },
  {
    id: "fainting",
    version: "1.0.0",
    title: "Fainting",
    category: "Neurological & consciousness",
    severity: {
      level: "moderate",
      label: "Often brief, but may indicate serious conditions",
      limitations:
        "Brief fainting can be benign, but collapse may have serious causes (cardiac, neurological, bleeding, etc.). Treat abnormal breathing/unresponsiveness as emergencies.",
    },
    summary:
      "If someone feels faint or faints, help them lie down safely, improve blood flow if appropriate, and seek help if recovery is not quick or warning signs are present.",
    immediatePriorities: [
      "Help the person to a safe position to prevent injury.",
      "Check responsiveness and normal breathing.",
      "If they feel faint, help them lie down and raise legs if appropriate; give fresh air and reassurance.",
      "Call emergency services if they do not recover quickly or have serious symptoms.",
    ],
    steps: [
      "1. If someone feels faint, help them lie down in a safe place. If possible, raise their legs. Loosen tight clothing and ensure fresh air.",
      "2. If they collapse, check for response and normal breathing. Look for injuries from the fall.",
      "3. If unresponsive but breathing normally, place in the recovery position and monitor until they recover or help arrives.",
      "4. If unresponsive and not breathing normally, call 112 in India (or local emergency number) and start CPR/use an AED if available.",
      "5. When they regain consciousness, keep them lying down for a while, then help them sit up slowly. Offer sips of water only if fully alert, able to swallow, and there is no reason to avoid it.",
    ],
    actionsToAvoid: [
      "Do not give food or drink to someone who is not fully alert.",
      "Do not make them stand up quickly.",
      "Do not slap them or throw water on them.",
      "Do not ignore chest pain, breathlessness, repeated fainting, or fainting during exertion.",
    ],
    warningSigns: [
      "No quick recovery or repeated episodes.",
      "Chest pain, palpitations, severe breathlessness, severe headache, seizure, or confusion.",
      "Fainting during exercise, while lying down, or in pregnancy.",
      "Significant injury, heavy bleeding, or known serious medical conditions.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek medical advice after unexplained, recurrent, or concerning fainting, or if the person has underlying health risks.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) if the person does not regain consciousness quickly, is not breathing normally, has chest pain/severe symptoms, serious injury, or you are worried.",
    ],
    medicalSource: {
      name: "St John Ambulance: Fainting",
      url: "https://www.sja.org.uk/get-advice/first-aid-advice/unresponsive-casualty/fainting/",
      publisher: "St John Ambulance",
    },
    lastReviewed: "2026-11-12",
    tags: ["fainting", "syncope", "collapse", "dizziness", "recovery position", "unresponsive"],
  },
  {
    id: "heat-related-illness",
    version: "1.0.0",
    title: "Heat-related illness (heat exhaustion and heatstroke)",
    category: "Burns & temperature",
    severity: {
      level: "high",
      label: "Heat exhaustion can progress to life-threatening heatstroke",
      limitations:
        "Symptoms can overlap with other conditions. Heatstroke is a medical emergency. Individual risk varies (age, pregnancy, illness, medications).",
    },
    summary:
      "Cool the person and give fluids if appropriate for heat exhaustion. Treat suspected heatstroke as an emergency: call 112 in India and cool urgently while waiting.",
    immediatePriorities: [
      "Move the person to a cool place and loosen/remove excess clothing.",
      "Cool them with water, fanning, or cool packs (neck/armpits/groin) as available.",
      "If fully alert and able to swallow, give sips of cool fluids for heat exhaustion.",
      "Call emergency services immediately if heatstroke is suspected or they do not improve.",
    ],
    steps: [
      "1. Move the person to a cool, shaded, or air-conditioned place. Have them lie down and raise legs slightly if dizzy and safe.",
      "2. Remove unnecessary clothing. Cool the skin by spraying/sponging with cool water and fanning, or apply cool/wet cloths or wrapped cold packs to neck, armpits, and groin if available.",
      "3. If fully awake, alert, and able to swallow, give sips of water (an oral rehydration or sports drink can help replace salts).",
      "4. Stay with them and monitor. For heat exhaustion, they should start to cool down and feel better within about 30 minutes.",
      "5. If symptoms are severe, worsening, or not improving, or if heatstroke is suspected (e.g. confusion, collapse/seizure, very high temperature, hot skin, abnormal sweating, unresponsiveness), call 112 in India (or local emergency number) immediately and continue cooling.",
      "6. If unresponsive but breathing normally, place in the recovery position. If not breathing normally, start CPR.",
    ],
    actionsToAvoid: [
      "Do not give fluids if the person is confused, drowsy, vomiting repeatedly, having seizures, or unable to swallow safely.",
      "Do not give alcohol.",
      "Do not leave a person with suspected heatstroke alone.",
      "Do not delay emergency help if heatstroke is suspected.",
    ],
    warningSigns: [
      "Heat exhaustion: headache, dizziness, nausea/vomiting, weakness, heavy sweating, cramps, pale/clammy skin, thirst, fast pulse.",
      "Heatstroke (emergency): confusion/agitation, loss of coordination, seizure, collapse/unresponsiveness, very high temperature, hot skin, abnormal or absent sweating, rapid breathing/pulse.",
      "No improvement after about 30 minutes of cooling/rest (and fluids if appropriate).",
    ],
    whenToSeekProfessionalHelp: [
      "Seek urgent medical advice if symptoms are concerning, the person is at higher risk (young children, older adults, pregnant people, chronic illness, certain medicines), or they do not improve quickly.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for suspected heatstroke, confusion, collapse, seizure, unresponsiveness, or if the person is not improving.",
    ],
    medicalSource: {
      name: "NHS: Heat exhaustion and heatstroke",
      url: "https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["heat exhaustion", "heatstroke", "overheating", "dehydration", "cooling", "hot weather"],
    notes: [
      "Based on NHS guidance (including cooling steps and 30-minute improvement guidance for heat exhaustion). Heatstroke requires immediate emergency care.",
    ],
  },
  {
    id: "electric-shock",
    version: "1.0.0",
    title: "Electric shock",
    category: "Poisoning & environment",
    severity: {
      level: "critical",
      label: "Potentially life-threatening",
      limitations:
        "Electrical injuries can cause hidden internal damage, heart rhythm problems, burns, and injuries from falls. All significant shocks need medical assessment.",
    },
    summary:
      "Ensure it is safe before approaching, isolate the power source, check breathing/response, call emergency services for significant shocks, and assess for burns and other injuries.",
    immediatePriorities: [
      "Do not touch the person until the electrical source is off or they are safely separated.",
      "Call 112 in India (or local emergency number) for significant electric shock.",
      "Check response and breathing; start CPR if not breathing normally.",
      "Treat burns and injuries from falls once safe.",
    ],
    steps: [
      "1. Make sure you are safe. Do not touch the person if they are still in contact with electricity. Turn off the power at the source (switch/mains) or unplug if safe.",
      "2. If power cannot be turned off and it is safe, separate the person from the source using a dry, non-conductive object (e.g. wooden broom handle). Stay well away from high-voltage sources (such as power lines) and call emergency services.",
      "3. Once safe, check for response and normal breathing. If unresponsive and not breathing normally, call 112 and start CPR; use an AED if available.",
      "4. If breathing but unresponsive, place in the recovery position and monitor airway/breathing (if injuries allow).",
      "5. Cool any burns with cool running water for 20 minutes if possible, then cover loosely. Look for entry/exit burns and injuries caused by muscle spasms or falls.",
      "6. Keep the person still, warm, and reassured until help arrives. Even if they seem well, medical assessment may be needed.",
    ],
    actionsToAvoid: [
      "Do not touch the person while they are in contact with electricity or go near high-voltage sources.",
      "Do not use wet or metal objects to separate them from the source.",
      "Do not apply creams, oils, or ice to burns.",
      "Do not assume a shock is harmless if there was loss of consciousness, burns, chest pain, breathing problems, or other concerning symptoms.",
    ],
    warningSigns: [
      "Unresponsiveness, not breathing normally, chest pain, irregular heartbeat, or seizures.",
      "Burns (including small marks), muscle pain, weakness, or confusion.",
      "Injuries from a fall (head, neck, back, fractures).",
      "Breathing difficulty or symptoms developing after the shock.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek urgent medical assessment after any significant electric shock, including high-voltage exposure, burns, loss of consciousness, pregnancy, or underlying heart conditions.",
      "If unsure after a low-voltage shock, seek medical advice.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for high-voltage exposure, unresponsiveness/not breathing normally, significant burns, chest pain, breathing difficulty, seizures, or serious fall injuries.",
    ],
    medicalSource: {
      name: "NHS: Electrical injuries (first aid advice)",
      url: "https://www.nhs.uk/conditions/electrical-injuries/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["electric shock", "electrical injury", "burns", "power", "safety", "cardiac arrest"],
    notes: [
      "High-voltage incidents are extremely dangerous; keep bystanders away and wait for emergency services.",
    ],
  },
  {
    id: "poisoning",
    version: "1.0.0",
    title: "Poisoning",
    category: "Poisoning & environment",
    severity: {
      level: "critical",
      label: "Potentially life-threatening",
      limitations:
        "Poisons include medicines, chemicals, gases, and other substances. Effects depend on substance, amount, route, and time; do not guess treatment.",
    },
    summary:
      "If poisoning is suspected, remove the person from danger, check breathing/response, and get urgent expert or emergency help. Do not induce vomiting unless instructed by professionals.",
    immediatePriorities: [
      "Ensure safety (move to fresh air for fumes; avoid contaminating yourself).",
      "Check responsiveness and breathing; call 112 if life-threatening.",
      "Try to identify the substance, amount, and time of exposure.",
      "Get urgent advice from a poison expert/medical service and follow instructions.",
    ],
    steps: [
      "1. Make the area safe. If fumes/gas are involved, move the person to fresh air if it is safe to do so. Avoid exposing yourself.",
      "2. Check response and breathing. If unresponsive and not breathing normally, call 112 in India (or local emergency number) and start CPR if needed.",
      "3. If poison is on the skin, carefully remove contaminated clothing and rinse the skin with running water as appropriate (seek advice). If in the eyes, rinse with clean water if possible and seek urgent help.",
      "4. If swallowed, do not make the person vomit and do not give food or drink unless a medical/poison professional tells you to. If they are drowsy, having seizures, or unresponsive, do not give anything by mouth.",
      "5. Try to find what was taken/inhaled/absorbed, how much, and when. Keep the container/label/sample if safe for responders.",
      "6. Stay with the person, monitor breathing and consciousness, and follow instructions from emergency services or poison experts.",
    ],
    actionsToAvoid: [
      "Do not induce vomiting unless specifically instructed by a medical/poison professional.",
      "Do not give milk, salt, activated charcoal, or home remedies unless instructed by experts.",
      "Do not leave the person alone if they are unwell.",
      "Do not wait for symptoms to appear before seeking advice.",
    ],
    warningSigns: [
      "Difficulty breathing, wheezing, or stopped breathing.",
      "Drowsiness, confusion, seizures, collapse, or unresponsiveness.",
      "Vomiting, severe abdominal pain, burns around the mouth, or unusual behavior.",
      "Blue/grey lips, chest pain, or signs of severe allergic reaction.",
    ],
    whenToSeekProfessionalHelp: [
      "Seek urgent medical advice for any suspected poisoning, even if symptoms seem mild, because effects can be delayed.",
      "Higher-risk groups (children, pregnant people, older adults, people with medical conditions) should be assessed promptly.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately if the person is unconscious, having seizures, not breathing normally, has severe breathing difficulty, or is otherwise seriously unwell.",
      "Contact local poison information services for substance-specific guidance where available.",
    ],
    medicalSource: {
      name: "NHS: Poisoning",
      url: "https://www.nhs.uk/conditions/poisoning/",
      publisher: "NHS",
    },
    lastReviewed: "2026-11-12",
    tags: ["poisoning", "overdose", "chemical", "swallowed", "inhaled", "toxic", "exposure"],
    notes: [
      "General first-aid principles; substance-specific treatment must come from medical/poison experts. In India, call 112 in emergencies.",
    ],
  },
  {
    id: "road-accident-first-response",
    version: "1.0.0",
    title: "Road accident first response",
    category: "Trauma & incidents",
    severity: {
      level: "critical",
      label: "High-risk scene with potentially severe injuries",
      limitations:
        "Road scenes are dangerous and injuries may be hidden. Help only if safe. Do not move casualties unless there is immediate danger. This is not a substitute for professional rescue/emergency care.",
    },
    summary:
      "Prioritize scene safety, call emergency services, assess casualties (response, airway, breathing, bleeding), and provide lifesaving first aid without creating further risk.",
    immediatePriorities: [
      "Ensure scene safety (traffic, fire, fuel, hazards) before helping.",
      "Call 112 in India (or local emergency number) with clear location and details.",
      "Check response and breathing; start CPR if needed.",
      "Control severe bleeding and protect casualties until help arrives.",
    ],
    steps: [
      "1. Danger: Park safely if stopping to help, switch on hazard lights, and watch for moving traffic, fire, fuel leaks, and broken glass. Help only when safe.",
      "2. Get help: Call 112 in India (or local emergency number). Provide exact location, direction/landmarks, number of vehicles/people involved, and obvious hazards or serious injuries.",
      "3. Response and airway: Check if casualties respond. If unresponsive, open the airway and check for normal breathing (follow DRABC principles if trained).",
      "4. Breathing/CPR: If not breathing normally, start CPR and send for an AED if available. If breathing normally but unresponsive, place in the recovery position only if it can be done safely without worsening injuries.",
      "5. Circulation/bleeding: Control severe bleeding with firm direct pressure and dressings. Keep casualties warm and reassured and monitor their condition.",
      "6. Protect from further harm: Do not move injured people unless there is immediate danger (e.g. fire). Keep bystanders safe and follow emergency service instructions.",
    ],
    actionsToAvoid: [
      "Do not put yourself or others at risk from traffic or hazards.",
      "Do not move casualties unnecessarily, especially with possible head, neck, or spinal injuries.",
      "Do not remove a motorcyclist's helmet routinely.",
      "Do not give food or drink to injured casualties.",
      "Do not leave the scene unsafe for approaching responders if you can help warn others safely.",
    ],
    warningSigns: [
      "Unresponsiveness, not breathing normally, or severe bleeding.",
      "Chest pain, breathing difficulty, suspected head/neck/spinal injury, or major deformity.",
      "Signs of shock: pale/clammy skin, confusion, weakness, rapid pulse.",
      "Trapped casualties, fire/smoke, fuel leaks, or multiple injured people.",
    ],
    whenToSeekProfessionalHelp: [
      "People involved in significant collisions should be medically assessed even if injuries seem minor, as some problems may appear later.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately for any road accident with injury, unresponsive persons, trapped casualties, fire/hazards, or uncertainty about severity.",
    ],
    medicalSource: {
      name: "UK Highway Code: First aid on the road (Annex 7)",
      url: "https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road",
      publisher: "GOV.UK (Department for Transport)",
    },
    lastReviewed: "2026-11-12",
    tags: ["road accident", "traffic collision", "crash", "scene safety", "DRABC", "trauma", "first responder"],
    notes: [
      "General guidance compiled with St John Ambulance/British Heart Foundation/British Red Cross as stated by the source. Use 112 in India for emergencies.",
    ],
  },
  {
    id: "cardiac-arrest-recognition-and-response",
    version: "1.0.0",
    title: "Cardiac arrest recognition and emergency response",
    category: "Cardiac & circulation",
    severity: {
      level: "critical",
      label: "Immediately life-threatening emergency",
      limitations:
        "CPR/AED use requires training and practice; this provides bystander recognition and response guidance. Always follow dispatcher instructions and local protocols.",
    },
    summary:
      "Recognize cardiac arrest (unresponsive and not breathing normally), call 112 in India immediately, start CPR, and use an AED as soon as possible.",
    immediatePriorities: [
      "Recognize unresponsiveness and not breathing normally (including agonal gasps).",
      "Call 112 in India (or local emergency number) immediately and get an AED/defibrillator.",
      "Start chest compressions/CPR without delay.",
      "Use an AED as soon as it arrives and follow its prompts.",
    ],
    steps: [
      "1. Ensure the scene is safe. Check responsiveness by tapping and shouting. If unresponsive, shout for help.",
      "2. Call 112 in India (or local emergency number) immediately. Use speakerphone if possible so the dispatcher can guide you. Send someone to bring an AED if available.",
      "3. Check breathing: look for normal breathing for no more than 10 seconds. If not breathing or only gasping, assume cardiac arrest.",
      "4. Start CPR: place hands in the center of the chest and push hard and fast (about 100–120 compressions per minute) allowing full chest recoil, minimizing interruptions. If trained and willing, give rescue breaths in a 30:2 ratio; otherwise provide hands-only chest compressions.",
      "5. As soon as an AED is available, turn it on and follow the voice/visual prompts. Attach pads to the bare chest as shown, ensure no one touches the person during analysis/shock, then resume CPR immediately as instructed.",
      "6. Continue until emergency responders take over, the person shows clear signs of life, or you are physically unable to continue.",
    ],
    actionsToAvoid: [
      "Do not delay calling emergency services or starting CPR.",
      "Do not mistake agonal gasps for normal breathing.",
      "Do not stop chest compressions for long periods except when directed by the AED/dispatcher or necessary.",
      "Do not use an AED in standing water; dry the chest if wet and follow AED safety instructions.",
    ],
    warningSigns: [
      "Sudden collapse and unresponsiveness.",
      "Not breathing normally or only agonal gasps.",
      "No signs of life/response.",
    ],
    whenToSeekProfessionalHelp: [
      "All suspected cardiac arrests require immediate emergency medical services and advanced care.",
      "Seek urgent medical help for warning symptoms such as chest pain, severe breathlessness, fainting, or palpitations.",
    ],
    whenToCallEmergencyServices: [
      "Call 112 in India (or local emergency number) immediately when cardiac arrest is suspected (person unresponsive and not breathing normally).",
    ],
    medicalSource: {
      name: "European Resuscitation Council Guidelines 2025: Basic Life Support",
      url: "https://cprguidelines.eu/",
      publisher: "European Resuscitation Council (ERC)",
    },
    lastReviewed: "2026-11-12",
    tags: ["cardiac arrest", "CPR", "AED", "defibrillator", "unresponsive", "not breathing", "resuscitation"],
    notes: [
      "CPR details (compression depth/ratio, rescue breaths) can vary by age, training, and local guidance; follow dispatcher instructions. See ERC 2025 BLS guidance for current recommendations.",
    ],
  },
];

export const FIRST_AID_PROTOCOLS: FirstAidProtocol[] = assertValidProtocols(rawProtocols);
export const FIRST_AID_PROTOCOLS_VERSION = "1.0.0";
export const FIRST_AID_DATASET_LAST_REVIEWED = "2026-11-12";
