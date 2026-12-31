/**
 * DermaVision Free Local AI Assistant Service
 * 100% Free, zero external API keys required.
 * Provides specialized dermatology knowledge, symptom assessment guidance,
 * triage red-flag alerts, and website navigation actions.
 */

const DISEASES = {
  cellulitis: {
    id: "cellulitis",
    name: "Cellulitis",
    category: "Bacterial Skin Infection",
    summary:
      "Cellulitis is a serious bacterial skin infection that affects the deeper layers of skin and underlying tissue.",
    causes:
      "Typically caused by Streptococcus or Staphylococcus aureus bacteria entering through cuts, scrapes, insect bites, surgical wounds, or cracked skin (such as eczema or athlete's foot).",
    symptoms: [
      "Expanding, tender red area of skin",
      "Skin that feels noticeably hot, swollen, and tight or glossy",
      "Pain or tenderness when touched",
      "Red streaks radiating outward from the site",
      "Fever, chills, or sweating in advancing cases"
    ],
    treatment:
      "Requires prompt prescription oral or intravenous antibiotics (e.g., cephalexin, amoxicillin-clavulanate). Resting and elevating the affected limb reduces swelling. Do not delay seeing a doctor.",
    contagious:
      "Cellulitis is generally NOT contagious from person to person because it involves deep skin tissue, though the bacteria causing it can theoretically spread through direct open-wound contact.",
    prevention:
      "Clean cuts and wounds immediately with soap and water, apply protective ointment, keep wounds covered, moisturize dry skin, and treat underlying athlete's foot or eczema promptly.",
    redFlags: [
      "Rapidly spreading redness (expanding within hours)",
      "Red streaks spreading toward the heart",
      "High fever, chills, dizziness, or confusion",
      "Infection located around the eye or face"
    ],
    pageRoute: "/disease/cellulitis"
  },
  impetigo: {
    id: "impetigo",
    name: "Impetigo",
    category: "Bacterial Skin Infection",
    summary:
      "Impetigo is a highly contagious, superficial bacterial infection most common in infants and young children, but can affect adults.",
    causes:
      "Caused by Staphylococcus aureus or Streptococcus pyogenes bacteria invading minor skin breaks, insect bites, or scratched eczema.",
    symptoms: [
      "Red sores that quickly rupture, ooze fluid, and form honey-colored / amber crusts",
      "Painless but itchy fluid-filled blisters (bullous impetigo)",
      "Commonly appears around the nose, mouth, hands, and diaper area",
      "Swollen lymph nodes near the infection site"
    ],
    treatment:
      "Treated with prescription topical antibiotic ointments (like Mupirocin) for mild cases, or oral antibiotics for widespread lesions. Gently wash crusted sores with warm water and soap to loosen crusts before applying ointment.",
    contagious:
      "YES, extremely contagious! Spreads easily through direct skin contact or sharing towels, clothing, bedding, and toys. Infected individuals should stay home until 24-48 hours after starting antibiotics.",
    prevention:
      "Wash hands frequently, keep fingernails trimmed short to prevent scratching, do not share personal hygiene items, and wash towels and linens in hot water.",
    pageRoute: "/disease/impetigo"
  },
  ringworm: {
    id: "ringworm",
    name: "Ringworm (Tinea Corporis)",
    category: "Fungal Skin Infection",
    summary:
      "Despite its name, Ringworm is NOT caused by a worm. It is a very common fungal infection caused by microscopic dermatophytes.",
    causes:
      "Caused by fungi (Trichophyton, Microsporum) that thrive on keratin found in dead skin cells, hair, and nails.",
    symptoms: [
      "Circular or ring-shaped red, raised rash with scaly, distinct borders",
      "The center of the ring often appears clearer or less inflamed",
      "Noticeable itching and mild burning sensation",
      "Rings may enlarge slowly or overlap"
    ],
    treatment:
      "Treated with over-the-counter or prescription topical antifungal creams (such as Clotrimazole, Terbinafine, Miconazole, or Ketoconazole). Apply 1-2 times daily, usually continuing for 1-2 weeks after the rash clears.",
    contagious:
      "YES, contagious! Transmitted by skin-to-skin contact, touching infected pets (especially cats, dogs, or cattle), contaminated gym mats, towels, or pool floors.",
    prevention:
      "Keep skin dry and clean, wash hands after petting animals, avoid sharing personal clothing or towels, and shower immediately after contact sports or gym workouts.",
    pageRoute: "/disease/ringworm"
  },
  athletes_foot: {
    id: "athletes_foot",
    name: "Athlete's Foot (Tinea Pedis)",
    category: "Fungal Skin Infection",
    summary:
      "Athlete's Foot is a fungal infection affecting the feet, particularly the webbed spaces between the toes and soles.",
    causes:
      "Caused by dermatophyte fungi that proliferate in warm, dark, and damp environments like sweaty sneakers, damp socks, and public locker rooms.",
    symptoms: [
      "Intense itching, stinging, and burning between toes or on foot soles",
      "Peeling, cracking, or flaking skin",
      "White, macerated (soggy) skin between the 4th and 5th toes",
      "Redness, dry scaling on the sides of the feet, or occasional blisters"
    ],
    treatment:
      "Over-the-counter topical antifungal creams, sprays, or powders (Terbinafine, Clotrimazole, Tolnaftate). Keep feet completely dry, especially between toes, and change socks twice daily if sweating.",
    contagious:
      "YES, spreads through walking barefoot on contaminated floors in public locker rooms, swimming pools, communal showers, and sharing shoes or socks.",
    prevention:
      "Wear waterproof sandals or flip-flops in public showers, thoroughly dry between toes after bathing, alternate shoes daily to let them air out, and wear breathable socks.",
    pageRoute: "/disease/athletes-foot"
  },
  acne: {
    id: "acne",
    name: "Acne (Acne Vulgaris)",
    category: "Inflammatory Follicular Condition",
    summary:
      "Acne occurs when hair follicles become plugged with excess oil (sebum) and dead skin cells, leading to inflammation.",
    causes:
      "Overproduction of sebum, abnormal follicular keratinization, colonization by Cutibacterium acnes bacteria, and hormonal fluctuations.",
    symptoms: [
      "Whiteheads (closed plugged pores) and Blackheads (open plugged pores)",
      "Small red, tender bumps (papules)",
      "Pimples with white/yellow pus at the tip (pustules)",
      "Large, solid, painful lumps beneath the skin (nodules or cysts)"
    ],
    treatment:
      "Mild acne responds well to over-the-counter cleansers with Salicylic Acid, Benzoyl Peroxide, and topical Retinoids (Adapalene). Moderate-to-severe acne may require prescription topical or oral antibiotics or dermatological care.",
    contagious:
      "NO, acne is completely non-contagious. It cannot be caught or transmitted to others.",
    prevention:
      "Wash face twice daily with a gentle non-comedogenic cleanser, avoid picking or squeezing pimples (to prevent scarring and infection), keep hair clean, and use oil-free moisturizers and sunscreens.",
    pageRoute: "/disease/acne"
  }
};

const RED_FLAG_KEYWORDS = [
  "fever",
  "high fever",
  "chills",
  "shivering",
  "rapidly spreading",
  "spreading fast",
  "red streak",
  "red streaks",
  "streaking",
  "severe pain",
  "extreme pain",
  "unbearable pain",
  "eye",
  "eyelid",
  "face swelling",
  "facial swelling",
  "dizzy",
  "dizziness",
  "confusion",
  "difficulty breathing",
  "pus oozing",
  "blood poisoning",
  "sepsis"
];

const NAVIGATION_INTENTS = [
  {
    triggers: [
      "quickcheck",
      "scan",
      "upload",
      "photo",
      "image",
      "camera",
      "detect",
      "predict",
      "check my skin",
      "analyze image",
      "ai test"
    ],
    path: "/QuickCheck",
    label: "Open QuickCheck AI Scanner",
    description:
      "You can upload or take a clear photo of your skin lesion in **QuickCheck** to get an instant AI-powered preliminary detection!"
  },
  {
    triggers: [
      "appointment",
      "book",
      "doctor",
      "dermatologist",
      "clinic",
      "consult",
      "specialist",
      "schedule",
      "visit"
    ],
    path: "/AppointmentPage",
    label: "Book Clinic Appointment",
    description:
      "You can find verified dermatology clinics and book a direct consultation through our **Appointment Booking** section."
  },
  {
    triggers: [
      "awareness",
      "learn",
      "education",
      "guide",
      "articles",
      "info hub",
      "library"
    ],
    path: "/awareness",
    label: "Explore Awareness Hub",
    description:
      "Visit our **Awareness Hub** to explore in-depth clinical guides, symptoms, and prevention strategies for common skin conditions."
  },
  {
    triggers: [
      "history",
      "my scans",
      "past scans",
      "results",
      "records",
      "previous"
    ],
    path: "/History",
    label: "View Scan History",
    description:
      "Check your **History** page to review all past QuickCheck scans, prediction confidence scores, and past appointments."
  }
];

/**
 * Extracts candidate disease from message or previous conversation context
 */
function detectDiseaseEntity(text, history = []) {
  const normalized = text.toLowerCase();

  if (normalized.includes("cellulitis")) return "cellulitis";
  if (normalized.includes("impetigo")) return "impetigo";
  if (normalized.includes("ringworm") || normalized.includes("tinea corporis")) return "ringworm";
  if (
    normalized.includes("athlete") ||
    normalized.includes("athletes foot") ||
    normalized.includes("tinea pedis") ||
    (normalized.includes("foot") && (normalized.includes("peel") || normalized.includes("fung")))
  ) {
    return "athletes_foot";
  }
  if (normalized.includes("acne") || normalized.includes("pimple") || normalized.includes("blackhead")) {
    return "acne";
  }

  // Check pronouns and references in context history
  const hasPronoun =
    /\b(it|this|the infection|the disease|the condition|this rash|its)\b/i.test(normalized);

  if (hasPronoun && Array.isArray(history) && history.length > 0) {
    for (let i = history.length - 1; i >= 0; i--) {
      const prevText = (history[i].content || history[i].text || "").toLowerCase();
      if (prevText.includes("cellulitis")) return "cellulitis";
      if (prevText.includes("impetigo")) return "impetigo";
      if (prevText.includes("ringworm")) return "ringworm";
      if (prevText.includes("athlete")) return "athletes_foot";
      if (prevText.includes("acne")) return "acne";
    }
  }

  return null;
}

/**
 * Checks for emergency / red flag indicators
 */
function detectRedFlags(text) {
  const normalized = text.toLowerCase();
  const matched = RED_FLAG_KEYWORDS.filter((keyword) => normalized.includes(keyword));
  return matched;
}

/**
 * Generates an intelligent, empathetic response without any external API keys
 */
function processUserMessage(userMessage, history = []) {
  const query = (userMessage || "").trim();
  const lower = query.toLowerCase();

  if (!query) {
    return {
      reply: "Hello! I am your DermaVision AI Assistant. How can I assist you with your skin health today?",
      suggestions: [
        "What is Cellulitis?",
        "Check my symptoms with QuickCheck",
        "How to treat Ringworm?",
        "Book a clinic appointment"
      ],
      actions: []
    };
  }

  // 1. Red Flag / Emergency Check
  const redFlagsFound = detectRedFlags(lower);
  let emergencyAlert = "";
  if (redFlagsFound.length > 0) {
    emergencyAlert =
      "> ⚠️ **Important Medical Alert**: You mentioned symptoms associated with urgent warning signs (" +
      redFlagsFound.join(", ") +
      "). If you are experiencing high fever, rapidly spreading redness, red streaks, or severe pain, please seek **immediate emergency medical evaluation** or visit the nearest urgent care facility without delay.\n\n";
  }

  // 2. Identify active disease entity
  const diseaseKey = detectDiseaseEntity(lower, history);
  const disease = diseaseKey ? DISEASES[diseaseKey] : null;

  // 3. Greetings & Chit-chat
  const isGreeting = /^(hi|hello|hey|good morning|good afternoon|good evening|greetings)\b/i.test(lower);
  if (isGreeting && !disease && lower.length < 25) {
    return {
      reply:
        "Hello! 👋 Welcome to **DermaVision AI Assistant**. I'm here to provide guidance on bacterial and fungal skin diseases, assist with symptom assessment, and help you navigate the platform.\n\nHow can I help you today?",
      suggestions: [
        "How does QuickCheck work?",
        "Tell me about Cellulitis",
        "What does Impetigo look like?",
        "Book a dermatologist appointment"
      ],
      actions: [
        { label: "Scan with QuickCheck", path: "/QuickCheck" },
        { label: "Browse Awareness Hub", path: "/awareness" }
      ]
    };
  }

  // 4. Identity / "Who are you?"
  if (
    lower.includes("who are you") ||
    lower.includes("what can you do") ||
    lower.includes("what are you") ||
    lower.includes("help me")
  ) {
    return {
      reply:
        "I am the **DermaVision AI Assistant**, an intelligent skin health guide built into the SkinProScan platform.\n\n" +
        "**Here is how I can assist you:**\n" +
        "• 🔬 **Disease Information**: Explain causes, symptoms, and treatments for Cellulitis, Impetigo, Ringworm, Athlete's Foot, and Acne.\n" +
        "• 📷 **QuickCheck Guidance**: Guide you to upload a photo of your skin lesion for our deep-learning AI model to classify.\n" +
        "• 🩺 **Symptom Triage**: Help you recognize warning signs and distinguish between bacterial and fungal infections.\n" +
        "• 📅 **Appointment Booking**: Help you locate nearby dermatology clinics and schedule consultations.\n\n" +
        "*Disclaimer: My responses are educational and informational. Always consult a certified healthcare professional for clinical diagnoses.*",
      suggestions: [
        "Upload a photo to QuickCheck",
        "Differences between Cellulitis and Ringworm",
        "Is Impetigo contagious?",
        "Find a clinic in Bengaluru"
      ],
      actions: [
        { label: "Go to QuickCheck", path: "/QuickCheck" },
        { label: "Book Appointment", path: "/AppointmentPage" }
      ]
    };
  }

  // 5. Specific Disease Inquiries
  if (disease) {
    // 5A. Contagious question
    if (
      lower.includes("contagious") ||
      lower.includes("spread") ||
      lower.includes("catch it") ||
      lower.includes("pass to")
    ) {
      return {
        reply:
          emergencyAlert +
          `### Is ${disease.name} Contagious?\n\n` +
          `${disease.contagious}\n\n` +
          `**Prevention Tips:**\n${disease.prevention}\n\n` +
          `Would you like to know more about the symptoms or recommended treatment for ${disease.name}?`,
        suggestions: [
          `Symptoms of ${disease.name}`,
          `Treatment for ${disease.name}`,
          "Scan lesion with QuickCheck",
          "Book a dermatologist"
        ],
        actions: [
          { label: `Read ${disease.name} Guide`, path: disease.pageRoute },
          { label: "Upload Image to QuickCheck", path: "/QuickCheck" }
        ]
      };
    }

    // 5B. Treatment question
    if (
      lower.includes("treatment") ||
      lower.includes("cure") ||
      lower.includes("medicine") ||
      lower.includes("medication") ||
      lower.includes("cream") ||
      lower.includes("ointment") ||
      lower.includes("antibiotic") ||
      lower.includes("antifungal") ||
      lower.includes("how to treat") ||
      lower.includes("how to cure")
    ) {
      return {
        reply:
          emergencyAlert +
          `### Treatment for ${disease.name} (${disease.category})\n\n` +
          `${disease.treatment}\n\n` +
          `**Prevention & Self-Care:**\n${disease.prevention}\n\n` +
          `*⚠️ Always consult a certified doctor or dermatologist for prescription medications and dosage.*`,
        suggestions: [
          `Is ${disease.name} contagious?`,
          `Symptoms of ${disease.name}`,
          "Book a clinic consultation",
          "Open QuickCheck"
        ],
        actions: [
          { label: `View ${disease.name} Details`, path: disease.pageRoute },
          { label: "Find Nearby Clinics", path: "/AppointmentPage" }
        ]
      };
    }

    // 5C. Symptoms question
    if (
      lower.includes("symptom") ||
      lower.includes("sign") ||
      lower.includes("look like") ||
      lower.includes("feel like") ||
      lower.includes("appearance")
    ) {
      const bulletList = disease.symptoms.map((s) => `• ${s}`).join("\n");
      return {
        reply:
          emergencyAlert +
          `### Key Symptoms of ${disease.name} (${disease.category})\n\n` +
          `${disease.summary}\n\n` +
          `**Typical Signs to Watch For:**\n${bulletList}\n\n` +
          (disease.redFlags
            ? `**⚠️ Red Flags (Seek urgent care if present):**\n` +
              disease.redFlags.map((rf) => `• ${rf}`).join("\n") +
              "\n\n"
            : "") +
          `If you have a visible skin rash or lesion, take a photo and upload it to our **QuickCheck** AI scanner for instant analysis.`,
        suggestions: [
          `How to treat ${disease.name}`,
          `Is ${disease.name} contagious?`,
          "Analyze with QuickCheck",
          "Book a clinic visit"
        ],
        actions: [
          { label: "Scan with QuickCheck", path: "/QuickCheck" },
          { label: `Full ${disease.name} Article`, path: disease.pageRoute }
        ]
      };
    }

    // 5D. Causes question
    if (
      lower.includes("cause") ||
      lower.includes("why") ||
      lower.includes("how do you get") ||
      lower.includes("where does it come from")
    ) {
      return {
        reply:
          emergencyAlert +
          `### What Causes ${disease.name}?\n\n` +
          `${disease.causes}\n\n` +
          `**How to Prevent It:**\n${disease.prevention}\n\n` +
          `Would you like to review common symptoms or explore treatment options?`,
        suggestions: [
          `Symptoms of ${disease.name}`,
          `Treatment for ${disease.name}`,
          "Check skin in QuickCheck",
          "Book a doctor"
        ],
        actions: [
          { label: `Learn More About ${disease.name}`, path: disease.pageRoute },
          { label: "Scan Skin Lesion", path: "/QuickCheck" }
        ]
      };
    }

    // 5E. General overview of the identified disease
    const symptomBullets = disease.symptoms.slice(0, 3).map((s) => `• ${s}`).join("\n");
    return {
      reply:
        emergencyAlert +
        `### Overview: ${disease.name} (${disease.category})\n\n` +
        `${disease.summary}\n\n` +
        `**Causes:** ${disease.causes}\n\n` +
        `**Common Symptoms:**\n${symptomBullets}\n\n` +
        `**Treatment Outline:** ${disease.treatment}\n\n` +
        `*Would you like to scan a photo of your skin or see detailed prevention tips?*`,
      suggestions: [
        `Symptoms of ${disease.name}`,
        `How is ${disease.name} treated?`,
        `Is ${disease.name} contagious?`,
        "Scan image with QuickCheck"
      ],
      actions: [
        { label: `Full ${disease.name} Guide`, path: disease.pageRoute },
        { label: "Run QuickCheck Scan", path: "/QuickCheck" }
      ]
    };
  }

  // 6. Symptom Description & Triage (User describing their symptoms)
  const isDescribingSymptoms =
    lower.includes("i have") ||
    lower.includes("rash") ||
    lower.includes("itch") ||
    lower.includes("redness") ||
    lower.includes("swelling") ||
    lower.includes("blister") ||
    lower.includes("bump") ||
    lower.includes("patch") ||
    lower.includes("peeling") ||
    lower.includes("crust") ||
    lower.includes("painful") ||
    lower.includes("tender") ||
    lower.includes("burning");

  if (isDescribingSymptoms) {
    let matchedDiseases = [];

    if (
      lower.includes("ring") ||
      lower.includes("circular") ||
      lower.includes("scaly border") ||
      (lower.includes("itch") && lower.includes("circle"))
    ) {
      matchedDiseases.push(DISEASES.ringworm);
    }

    if (
      lower.includes("honey") ||
      lower.includes("crust") ||
      lower.includes("amber") ||
      (lower.includes("nose") && lower.includes("sore")) ||
      (lower.includes("mouth") && lower.includes("sore"))
    ) {
      matchedDiseases.push(DISEASES.impetigo);
    }

    if (
      lower.includes("hot") ||
      lower.includes("swollen") ||
      lower.includes("expanding") ||
      lower.includes("tender") ||
      lower.includes("leg") ||
      lower.includes("cellulitis")
    ) {
      matchedDiseases.push(DISEASES.cellulitis);
    }

    if (
      lower.includes("foot") ||
      lower.includes("feet") ||
      lower.includes("toe") ||
      lower.includes("toes") ||
      lower.includes("sole")
    ) {
      matchedDiseases.push(DISEASES.athletes_foot);
    }

    if (
      lower.includes("face") &&
      (lower.includes("pimple") || lower.includes("breakout") || lower.includes("acne"))
    ) {
      matchedDiseases.push(DISEASES.acne);
    }

    let triageReply = emergencyAlert;
    if (matchedDiseases.length > 0) {
      triageReply +=
        "Based on your description, your symptoms share features with:\n" +
        matchedDiseases.map((d) => `• **${d.name}** (${d.category}): ${d.summary}`).join("\n\n") +
        "\n\n";
    } else {
      triageReply +=
        "Skin symptoms can stem from various bacterial, fungal, or allergic causes. Common conditions we analyze include:\n" +
        "• **Cellulitis** (bacterial, hot red swollen skin)\n" +
        "• **Impetigo** (bacterial, crusted sores around mouth/nose)\n" +
        "• **Ringworm** (fungal, ring-shaped circular itchy rash)\n" +
        "• **Athlete's Foot** (fungal, itchy cracked skin between toes)\n\n";
    }

    triageReply +=
      "💡 **Next Steps:**\n" +
      "1. Use our **QuickCheck** tool to upload a clear photo for automated AI classification.\n" +
      "2. If you notice swelling, intense pain, spreading redness, or fever, please consult a medical doctor immediately.";

    return {
      reply: triageReply,
      suggestions: [
        "Upload image to QuickCheck",
        "Tell me about Cellulitis",
        "Tell me about Ringworm",
        "Book a clinic appointment"
      ],
      actions: [
        { label: "Open QuickCheck", path: "/QuickCheck" },
        { label: "Book Appointment", path: "/AppointmentPage" }
      ]
    };
  }

  // 7. Platform Navigation Intention
  for (const nav of NAVIGATION_INTENTS) {
    if (nav.triggers.some((t) => lower.includes(t))) {
      return {
        reply:
          emergencyAlert +
          `${nav.description}\n\nWould you like me to take you there right now? Click the button below:`,
        suggestions: [
          "Tell me about skin diseases",
          "What is QuickCheck?",
          "How to book an appointment",
          "Emergency warning signs"
        ],
        actions: [{ label: nav.label, path: nav.path }]
      };
    }
  }

  // 8. General / Fallback Informational Response
  return {
    reply:
      emergencyAlert +
      "I'm here to help you navigate DermaVision and learn about skin conditions.\n\n" +
      "**You can ask me questions like:**\n" +
      "• *'What are the symptoms of Cellulitis?'*\n" +
      "• *'Is Ringworm contagious?'*\n" +
      "• *'How do I treat Athlete's Foot?'*\n" +
      "• *'I have a red circular itchy patch on my skin.'*\n" +
      "• *'How do I upload a photo to QuickCheck?'*\n" +
      "• *'Help me book an appointment with a clinic.'*\n\n" +
      "*What would you like to know?*",
    suggestions: [
      "What is Cellulitis?",
      "How to use QuickCheck",
      "Signs of Impetigo",
      "Book an appointment"
    ],
    actions: [
      { label: "QuickCheck Scanner", path: "/QuickCheck" },
      { label: "Awareness Guides", path: "/awareness" }
    ]
  };
}

module.exports = {
  processUserMessage,
  DISEASES
};
