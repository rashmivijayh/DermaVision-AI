import React from "react";
import DiseaseCard from "../components/DiseaseCard/DiseaseCard";
import "../styles/AwarenessPage.css";

const AwarenessPage = () => {

  const diseases = [

    {
      id: "acne",
      name: "Acne",
      imageName: "acne.jpg",
      shortDescription:
        "A common inflammatory skin condition caused by clogged pores, excess oil production, bacteria, and inflammation.",
      keyFeatures: [
        "Pimples, blackheads and whiteheads",
        "Common on the face, chest and back",
        "Can cause redness and inflammation",
        "May leave scars if untreated"
      ],
      videoLink: "https://youtu.be/ys_R4KZYj24"
    },

    {
      id: "cellulitis",
      name: "Cellulitis",
      imageName: "cellulitis.jpg",
      shortDescription:
        "A common bacterial skin infection of the lower dermis and subcutaneous tissue that can become serious if left untreated.",
      keyFeatures: [
        "Red, painful, swollen skin",
        "Often affects arms or legs",
        "May cause fever and chills",
        "Requires prompt medical treatment"
      ],
      videoLink: "https://youtu.be/CIg7B4wPJ0o?si=q2ZQdbqumVceE0Bt"
    },

    {
      id: "impetigo",
      name: "Impetigo",
      imageName: "impetigo.jpg",
      shortDescription:
        "A highly contagious bacterial skin infection characterized by blisters and honey-colored crusts.",
      keyFeatures: [
        "Common in children",
        "Highly contagious",
        "Honey-colored crusts",
        "Can be bullous or non-bullous"
      ],
      videoLink: "https://youtu.be/BVJdP5sq_Ug?si=G2JNKUAmdOzJs3mA"
    },

    {
      id: "athletes-foot",
      name: "Athlete's Foot",
      imageName: "athletesfoot.png",
      shortDescription:
        "A fungal infection that usually develops between the toes and causes itching, redness, and peeling skin.",
      keyFeatures: [
        "Itching and burning",
        "Peeling skin between toes",
        "Common in athletes",
        "Can spread to other body parts"
      ],
      videoLink: "https://youtu.be/4c3xBEJXbcU?si=wh0aypf3yYhYdDFC"
    },

    {
      id: "ringworm",
      name: "Ringworm (Tinea Corporis)",
      imageName: "ringworm.jpg",
      shortDescription:
        "A fungal skin infection that produces ring-shaped, itchy, red patches on the body.",
      keyFeatures: [
        "Ring-shaped rash",
        "Raised scaly border",
        "Itchy skin",
        "Spreads through direct contact"
      ],
      videoLink: "https://youtu.be/cnW_oL7UDwc?si=mP4QPvfLlGZk-Dpf"
    },

    {
      id: "eczema",
      name: "Eczema (Atopic Dermatitis)",
      imageName: "cellulitis2.jpg",
      shortDescription:
        "A chronic inflammatory skin condition characterized by dry, red, intensely itchy skin caused by a weakened skin barrier.",
      keyFeatures: [
        "Intense itching, especially at night",
        "Dry, red, or brownish-gray patches",
        "Common in skin folds (elbows, knees)",
        "May weep or crust during flare-ups"
      ],
      videoLink: "https://youtu.be/9Xcub65ycHo"
    },

    {
      id: "psoriasis",
      name: "Psoriasis (Psoriasis Vulgaris)",
      imageName: "cellulitis1.jpg",
      shortDescription:
        "An autoimmune condition that causes rapid skin cell turnover, producing thick, silvery-scaled plaques on the skin.",
      keyFeatures: [
        "Red patches with silver-white scales",
        "Auspitz sign on scraping",
        "Often affects elbows, knees, scalp",
        "Can cause psoriatic arthritis"
      ],
      videoLink: "https://youtu.be/GnFqIHqMBLk"
    },

    {
      id: "folliculitis",
      name: "Folliculitis",
      imageName: "impetigo1.jpg",
      shortDescription:
        "Inflammation or infection of hair follicles causing red, itchy bumps or pustules commonly on the beard, scalp, and thighs.",
      keyFeatures: [
        "Small red bumps or white pustules",
        "Occurs around hair follicles",
        "Can be bacterial or fungal",
        "May cause razor bumps or hot-tub rash"
      ]
    },

    {
      id: "scabies",
      name: "Scabies",
      imageName: "impetigo2.jpg",
      shortDescription:
        "A highly contagious parasitic skin infestation by microscopic Sarcoptes scabiei mites, causing intense itching especially at night.",
      keyFeatures: [
        "Severe itching, worse at night",
        "Thin, wavy burrow tracks on skin",
        "Common between fingers, wrists, armpits",
        "Entire household must be treated"
      ],
      videoLink: "https://youtu.be/rBJWiNDoFXM"
    },

    {
      id: "shingles",
      name: "Shingles (Herpes Zoster)",
      imageName: "cellulitis3.jpeg",
      shortDescription:
        "A painful viral infection caused by reactivation of the varicella-zoster virus, producing a unilateral blistering rash along a nerve pathway.",
      keyFeatures: [
        "Painful, one-sided blistering rash",
        "Burning or tingling before rash appears",
        "Risk of post-herpetic neuralgia",
        "Preventable with Shingrix vaccine"
      ],
      videoLink: "https://youtu.be/4JFpIDhpOIM"
    },

    {
      id: "tinea-versicolor",
      name: "Tinea Versicolor (Pityriasis Versicolor)",
      imageName: "ringworm1.jpg",
      shortDescription:
        "A fungal skin condition caused by Malassezia yeast overgrowth that disrupts skin pigmentation, producing discolored scaly patches.",
      keyFeatures: [
        "Light or dark discolored patches",
        "Fine white-silvery scaling",
        "Common on chest, back, shoulders",
        "More visible after sun exposure"
      ],
      videoLink: "https://youtu.be/4aTDDnrjQvA"
    },

    {
      id: "rosacea",
      name: "Rosacea",
      imageName: "cellulitis1.jpg",
      shortDescription:
        "A chronic facial skin disorder causing persistent redness, visible blood vessels, and acne-like bumps primarily on the cheeks, nose, and forehead.",
      keyFeatures: [
        "Persistent facial redness and flushing",
        "Visible small blood vessels (telangiectasia)",
        "Acne-like papules and pustules",
        "Can progress to nose thickening (rhinophyma)"
      ],
      videoLink: "https://youtu.be/Q4XwfYU_eaM"
    },

    {
      id: "vitiligo",
      name: "Vitiligo",
      imageName: "ringworm2.jpg",
      shortDescription:
        "An autoimmune condition where the immune system destroys melanocytes, resulting in well-defined milky-white depigmented patches on the skin.",
      keyFeatures: [
        "Milky-white depigmented skin patches",
        "Whitening of hair in affected areas",
        "Symmetrical distribution in most cases",
        "JAK inhibitor therapy now FDA-approved"
      ],
      videoLink: "https://youtu.be/Np9ygKfAhk0"
    },

    {
      id: "urticaria",
      name: "Hives (Urticaria)",
      imageName: "impetigo3.jpg",
      shortDescription:
        "A common allergic skin reaction producing raised, red, intensely itchy wheals that appear and disappear rapidly, sometimes associated with angioedema.",
      keyFeatures: [
        "Raised red or skin-colored welts",
        "Intense itching and burning",
        "Individual lesions resolve within 24 hours",
        "Chronic form (>6 weeks) may be autoimmune"
      ],
      videoLink: "https://youtu.be/nS0kIXJ-pgo"
    },

    {
      id: "seborrheic-dermatitis",
      name: "Seborrheic Dermatitis",
      imageName: "athletesfoot1.jpg",
      shortDescription:
        "A chronic inflammatory skin condition affecting sebaceous gland-rich areas, causing greasy scales and dandruff on the scalp, face, and upper trunk.",
      keyFeatures: [
        "Greasy yellow-white scales (dandruff)",
        "Affects scalp, eyebrows, and nasal folds",
        "Malassezia yeast plays a key role",
        "More severe in Parkinson's and HIV patients"
      ],
      videoLink: "https://youtu.be/PPuVxaJKgcM"
    },

    {
      id: "chickenpox",
      name: "Chickenpox (Varicella)",
      imageName: "impetigo2.jpg",
      shortDescription:
        "A highly contagious viral infection caused by the Varicella-Zoster Virus producing an intensely itchy blister rash in multiple crops across the whole body.",
      keyFeatures: [
        "Itchy vesicular rash in multiple stages",
        '"Dewdrop on a rose petal" blister appearance',
        "Spreads by air and direct contact",
        "VZV can reactivate as shingles later in life"
      ],
      videoLink: "https://youtu.be/qiM-UMJOw0E"
    },

    {
      id: "contact-dermatitis",
      name: "Contact Dermatitis",
      imageName: "athletesfoot2.jpg",
      shortDescription:
        "A localized inflammatory skin reaction from direct contact with an irritant or allergen, causing redness, itching, blisters, and scaling at the exposure site.",
      keyFeatures: [
        "Red, itchy rash at contact site",
        "Irritant type from soaps/chemicals",
        "Allergic type from nickel, fragrance, latex",
        "Patch testing identifies specific allergens"
      ],
      videoLink: "https://youtu.be/1MZsR2GjhS4"
    }

  ];

  return (
    <div className="awareness-container">

      <h1 className="awareness-title">
        Skin Disease Awareness
      </h1>

      <p className="awareness-intro">
        Learn about common bacterial and fungal skin diseases, their symptoms,
        causes, prevention methods, and available treatments. Click
        <strong> Learn More </strong>
        to explore detailed information about each condition.
      </p>

      <div className="disease-grid">

        {diseases.map((disease) => (

          <DiseaseCard
            key={disease.id}
            disease={disease}
          />

        ))}

      </div>

    </div>
  );
};

export default AwarenessPage;
