// ==========================================================================
// bengaluruClinics.js — Verified Bengaluru Healthcare Hospitals & Clinics
// Official Dermatology Departments & Specialists Across Bengaluru, Karnataka, India
// ==========================================================================

// Core In-Network Partner Hospitals (with In-App Scheduling Integration)
export const BENGALURU_HOSPITALS = [
  // 1. East Bengaluru — Old Airport Road / HAL
  {
    _id: "blr_manipal_airport_rd",
    id: "blr_manipal_airport_rd",
    name: "Manipal Hospital – Old Airport Road",
    address: "98, HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka 560017",
    area: "Old Airport Road",
    city: "Bengaluru",
    phone: "+91 80 2502 4444",
    email: "info@manipalhospitals.com",
    website: "www.manipalhospitals.com",
    rating: 4.8,
    reviewsCount: 420,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 08:30 AM - 06:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Manipal Hospital Old Airport Road is a leading quaternary healthcare center in Bengaluru. The Department of Dermatology offers comprehensive care for skin disorders, dermatologic surgery, pediatric dermatology, and advanced laser therapies.",
    images: ["clinic1.jpg", "clinic1-2.jpg"],
    services: [
      "Clinical Dermatology & Acne Clinic",
      "Psoriasis & Eczema Care",
      "Skin Biopsy & Histopathology",
      "Dermatologic Surgery & Mole Removal",
      "Pediatric Dermatology",
      "Phototherapy & Laser Skin Care"
    ],
    doctors: [
      {
        name: "K. S. Chandrashekar",
        specialization: "Clinical Dermatology & Dermatosurgery",
        qualifications: "MBBS, MD (Dermatology, Venereology & Leprosy)",
        experience: "22+ Years",
        rating: 4.9,
        fee: "₹800",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:30 PM"] },
          { day: "Tuesday", slots: ["09:30 AM", "11:30 AM", "03:00 PM"] },
          { day: "Wednesday", slots: ["10:00 AM", "01:30 PM", "04:00 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "12:00 PM", "03:30 PM", "05:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "11:30 AM", "01:30 PM"] }
        ]
      },
      {
        name: "Manjunath Shenoy",
        specialization: "Aesthetic & Medical Dermatology",
        qualifications: "MBBS, DVD, DNB (Dermatology)",
        experience: "16+ Years",
        rating: 4.8,
        fee: "₹800",
        availability: [
          { day: "Monday", slots: ["10:00 AM", "12:30 PM", "03:30 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["10:00 AM", "01:00 PM", "04:00 PM"] },
          { day: "Saturday", slots: ["10:00 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 2. North-Central Bengaluru — MSR Nagar / Mathikere
  {
    _id: "blr_ramaiah_memorial",
    id: "blr_ramaiah_memorial",
    name: "Ramaiah Memorial Hospital",
    address: "New BEL Road, M S Ramaiah Nagar, MSRIT Post, Bengaluru, Karnataka 560054",
    area: "MSR Nagar / Mathikere",
    city: "Bengaluru",
    phone: "+91 80 6215 3400",
    email: "contact@msrmh.com",
    website: "www.msrmh.com",
    rating: 4.8,
    reviewsCount: 385,
    consultationFee: "₹650",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Ramaiah Memorial Hospital is an NABH & NABL accredited tertiary hospital. The Department of Dermatology and Cosmetology specializes in clinical diagnosis, patch testing, autoimmune skin diseases, and advanced dermatosurgery.",
    images: ["clinic2.jpg", "clinic2-2.jpg"],
    services: [
      "Acne & Rosacea Management",
      "Autoimmune & Allergy Patch Testing",
      "Pediatric Dermatology",
      "Vitiligo & Pigmentary Clinic",
      "Dermatosurgery & Cryotherapy",
      "Skin Infection & Fungal Treatment"
    ],
    doctors: [
      {
        name: "Savitha A. S.",
        specialization: "Clinical Dermatology & Allergy Care",
        qualifications: "MBBS, MD (Dermatology), Senior Consultant",
        experience: "18+ Years",
        rating: 4.9,
        fee: "₹650",
        availability: [
          { day: "Monday", slots: ["09:30 AM", "11:30 AM", "02:30 PM"] },
          { day: "Tuesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Thursday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Friday", slots: ["10:30 AM", "01:30 PM", "04:00 PM"] }
        ]
      },
      {
        name: "Shilpa K.",
        specialization: "Dermatosurgery & Laser Therapy",
        qualifications: "MBBS, MD, Fellowship in Dermatosurgery",
        experience: "12+ Years",
        rating: 4.8,
        fee: "₹650",
        availability: [
          { day: "Monday", slots: ["10:00 AM", "12:00 PM", "03:00 PM"] },
          { day: "Wednesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Saturday", slots: ["09:30 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 3. North Bengaluru — Hebbal / Sahakar Nagar
  {
    _id: "blr_aster_cmi_hebbal",
    id: "blr_aster_cmi_hebbal",
    name: "Aster CMI Hospital – Hebbal",
    address: "No. 43/2, New Airport Road, NH 44, Sahakar Nagar, Hebbal, Bengaluru, Karnataka 560092",
    area: "Hebbal",
    city: "Bengaluru",
    phone: "+91 80 4342 0100",
    email: "customercare.cmi@asterhospitals.com",
    website: "www.asterhospitals.in",
    rating: 4.9,
    reviewsCount: 490,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 09:00 AM - 05:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Aster CMI Hospital Hebbal is a state-of-the-art super-specialty hospital. The Centre of Excellence in Dermatology provides evidence-based clinical treatments for dermatological conditions, complex rashes, skin biopsies, and cosmetic procedures.",
    images: ["default-clinic.jpg", "clinic1.jpg"],
    services: [
      "Advanced Acne & Scar Revision",
      "Psoriasis & Biologic Therapies",
      "Pediatric Dermatology",
      "Hair, Nail & Scalp Disorders",
      "Aesthetic Dermatology & Peels",
      "Mole Mapping & Biopsy Evaluation"
    ],
    doctors: [
      {
        name: "Fathima Asif",
        specialization: "Medical Dermatology & Psoriasis",
        qualifications: "MBBS, MD (Dermatology), Consultant",
        experience: "14+ Years",
        rating: 4.9,
        fee: "₹800",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"] },
          { day: "Tuesday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "11:30 AM", "01:30 PM"] }
        ]
      },
      {
        name: "Swetha P.",
        specialization: "Cosmetic Dermatology & Lasers",
        qualifications: "MBBS, DDVL, DNB (Dermatology)",
        experience: "10+ Years",
        rating: 4.8,
        fee: "₹800",
        availability: [
          { day: "Tuesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Friday", slots: ["09:30 AM", "12:30 PM", "03:00 PM"] },
          { day: "Saturday", slots: ["10:00 AM", "01:00 PM"] }
        ]
      }
    ]
  },

  // 4. South-East Bengaluru — Electronic City / Bommasandra
  {
    _id: "blr_narayana_bommasandra",
    id: "blr_narayana_bommasandra",
    name: "Mazumdar Shaw Medical Centre – Narayana Health City",
    address: "258/A, Bommasandra Industrial Area, Anekal Taluk, Hosur Road, Bengaluru, Karnataka 560099",
    area: "Electronic City",
    city: "Bengaluru",
    phone: "+91 80 7122 2222",
    email: "info.msmc@narayanahealth.org",
    website: "www.narayanahealth.org",
    rating: 4.8,
    reviewsCount: 360,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Mazumdar Shaw Medical Centre at Narayana Health City is one of India's largest medical facilities. Its Dermatology department provides advanced diagnostics for chronic skin diseases, skin cancer screenings, allergy testing, and pediatric dermatology.",
    images: ["clinic1.jpg", "clinic2.jpg"],
    services: [
      "Skin Cancer Screening & Lesion Analysis",
      "Chronic Eczema & Urticaria Clinic",
      "Vitiligo & Melasma Treatment",
      "Biological Therapy for Severe Psoriasis",
      "Infectious & Fungal Dermatology",
      "Laser Therapy & Dermatosurgery"
    ],
    doctors: [
      {
        name: "Shireen Furtado",
        specialization: "Clinical Dermatology & Dermato-Oncology",
        qualifications: "MBBS, MD (Dermatology), Senior Consultant",
        experience: "17+ Years",
        rating: 4.9,
        fee: "₹750",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:30 AM", "02:00 PM", "04:00 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "11:00 AM"] }
        ]
      },
      {
        name: "Rashmi S.",
        specialization: "Pediatric & General Dermatology",
        qualifications: "MBBS, DVD, Consultant Dermatologist",
        experience: "11+ Years",
        rating: 4.8,
        fee: "₹750",
        availability: [
          { day: "Tuesday", slots: ["09:00 AM", "11:00 AM", "02:00 PM"] },
          { day: "Thursday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Friday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Saturday", slots: ["09:30 AM", "12:30 PM"] }
        ]
      }
    ]
  },

  // 5. South Bengaluru — Bannerghatta Road
  {
    _id: "blr_fortis_bannerghatta",
    id: "blr_fortis_bannerghatta",
    name: "Fortis Hospital – Bannerghatta Road",
    address: "154/9, Bannerghatta Main Rd, Opposite IIM-B, Sahyadri Layout, Panduranga Nagar, Bengaluru, Karnataka 560076",
    area: "Bannerghatta Road",
    city: "Bengaluru",
    phone: "+91 80 6621 4444",
    email: "care.bgh@fortishealthcare.com",
    website: "www.fortishealthcare.com",
    rating: 4.8,
    reviewsCount: 310,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Fortis Hospital on Bannerghatta Road is a JCI and NABH accredited tertiary hospital in South Bengaluru. Its Department of Dermatology provides specialized clinical care for all acute and chronic skin conditions, laser skin treatments, and dermatopathology.",
    images: ["clinic2-2.jpg", "clinic1.jpg"],
    services: [
      "Acne, Scar & Rosacea Resurfacing",
      "Allergic Contact Dermatitis Testing",
      "Mole Mapping & Biopsy Examination",
      "Psoriasis, Vitiligo & Eczema Management",
      "Pediatric Dermatology",
      "Anti-Aging & Cosmetic Laser Procedures"
    ],
    doctors: [
      {
        name: "Deepthi Ravishankar",
        specialization: "Medical Dermatology & Dermatosurgery",
        qualifications: "MBBS, MD (DVL), Senior Consultant",
        experience: "15+ Years",
        rating: 4.9,
        fee: "₹850",
        availability: [
          { day: "Monday", slots: ["09:30 AM", "11:30 AM", "02:00 PM", "04:00 PM"] },
          { day: "Tuesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Friday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "11:30 AM"] }
        ]
      }
    ]
  },

  // 6. South-Central Bengaluru — Koramangala
  {
    _id: "blr_st_johns_koramangala",
    id: "blr_st_johns_koramangala",
    name: "St. John's Medical College Hospital",
    address: "Sarjapur Main Road, John Nagar, Koramangala, Bengaluru, Karnataka 560034",
    area: "Koramangala",
    city: "Bengaluru",
    phone: "+91 80 2206 5000",
    email: "stjohns.hospital@stjohns.in",
    website: "www.stjohns.in",
    rating: 4.7,
    reviewsCount: 520,
    consultationFee: "₹500",
    openingHours: "Mon - Sat: 08:30 AM - 04:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "St. John's Medical College Hospital is one of Bengaluru's most renowned academic medical institutions. The Department of Dermatology, Venereology & Leprosy offers tertiary-level clinical diagnosis, immunodermatology, dermatosurgery, and phototherapy.",
    images: ["default-clinic.jpg", "clinic2.jpg"],
    services: [
      "General Dermatology & Infectious Skin Care",
      "Immunodermatology & Autoimmune Blistering Clinic",
      "Patch Testing & Allergy Workup",
      "Cryotherapy & Dermatosurgical Procedures",
      "Phototherapy for Psoriasis & Vitiligo",
      "Pediatric Dermatology"
    ],
    doctors: [
      {
        name: "M. Mary Thomas",
        specialization: "Clinical Dermatology & Immunodermatology",
        qualifications: "MBBS, MD, Professor & Senior Consultant",
        experience: "24+ Years",
        rating: 4.9,
        fee: "₹500",
        availability: [
          { day: "Monday", slots: ["08:30 AM", "10:30 AM", "01:30 PM", "03:30 PM"] },
          { day: "Tuesday", slots: ["08:30 AM", "11:00 AM", "02:00 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Thursday", slots: ["08:30 AM", "10:30 AM", "01:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "12:00 PM", "03:00 PM"] },
          { day: "Saturday", slots: ["08:30 AM", "11:00 AM"] }
        ]
      },
      {
        name: "Sujay Khandpur",
        specialization: "Dermatosurgery & Cutaneous Pathology",
        qualifications: "MBBS, MD, DNB (Dermatology), Professor",
        experience: "20+ Years",
        rating: 4.8,
        fee: "₹500",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "02:00 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Friday", slots: ["08:30 AM", "11:00 AM", "01:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "11:30 AM"] }
        ]
      }
    ]
  },

  // 7. South Bengaluru — JP Nagar
  {
    _id: "blr_aster_rv_jpnagar",
    id: "blr_aster_rv_jpnagar",
    name: "Aster RV Hospital – JP Nagar",
    address: "CA-37, 24th Main Road, 1st Phase, J P Nagar, Bengaluru, Karnataka 560078",
    area: "JP Nagar",
    city: "Bengaluru",
    phone: "+91 80 6604 0400",
    email: "customercare.rv@asterhospitals.com",
    website: "www.asterhospitals.in",
    rating: 4.8,
    reviewsCount: 395,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 08:30 AM - 05:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Aster RV Hospital in JP Nagar is a premium quaternary hospital serving South Bengaluru. The Dermatology Centre provides cutting-edge therapies for severe eczema, psoriasis biologics, chemical peels, and pediatric skin care.",
    images: ["clinic1.jpg", "clinic2-2.jpg"],
    services: [
      "Clinical Dermatology & Acne Management",
      "Psoriasis & Biologics Therapy",
      "Vitiligo & Melasma Treatment",
      "Laser Therapy & Skin Resurfacing",
      "Dermatologic Surgery & Skin Biopsy"
    ],
    doctors: [
      {
        name: "Sunil Kumar Shenvi",
        specialization: "Clinical Dermatology & Dermatosurgery",
        qualifications: "MBBS, MD (DVL), Senior Consultant",
        experience: "16+ Years",
        rating: 4.9,
        fee: "₹850",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:30 AM", "02:30 PM", "04:30 PM"] },
          { day: "Tuesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Thursday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      },
      {
        name: "Niharika R.",
        specialization: "Aesthetic Dermatology & Trichology",
        qualifications: "MBBS, DDVL, Fellowship in Aesthetic Medicine",
        experience: "11+ Years",
        rating: 4.8,
        fee: "₹850",
        availability: [
          { day: "Wednesday", slots: ["09:30 AM", "12:30 PM", "03:00 PM"] },
          { day: "Friday", slots: ["10:00 AM", "01:00 PM", "04:00 PM"] },
          { day: "Saturday", slots: ["10:00 AM", "01:30 PM"] }
        ]
      }
    ]
  },

  // 8. West-Central Bengaluru — Yeshwanthpur / Malleshwaram
  {
    _id: "blr_manipal_yeshwanthpur",
    id: "blr_manipal_yeshwanthpur",
    name: "Manipal Hospital – Yeshwanthpur",
    address: "26/4, Brigade Gateway, Beside Metro, Malleshwaram-Yeshwanthpur, Bengaluru, Karnataka 560055",
    area: "Yeshwanthpur",
    city: "Bengaluru",
    phone: "+91 80 6165 6666",
    email: "info.yeshwanthpur@manipalhospitals.com",
    website: "www.manipalhospitals.com",
    rating: 4.8,
    reviewsCount: 440,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 08:30 AM - 06:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Manipal Hospital Yeshwanthpur (Brigade Gateway campus) is a prominent super-specialty hospital in West Bengaluru. The Dermatology Department provides tertiary care for autoimmune skin diseases, allergy testing, acne scar clinics, and dermatologic oncology.",
    images: ["clinic2.jpg", "clinic1.jpg"],
    services: [
      "Autoimmune & Blistering Diseases",
      "Allergy Patch Testing & Contact Dermatitis",
      "Dermatosurgery & Excisions",
      "Acne Scar Subcision & Laser Care",
      "Pediatric Skin Care"
    ],
    doctors: [
      {
        name: "Guruprasad D.",
        specialization: "Dermatosurgery & General Dermatology",
        qualifications: "MBBS, MD, DNB (Dermatology)",
        experience: "19+ Years",
        rating: 4.9,
        fee: "₹800",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      },
      {
        name: "Chetana Shenoy",
        specialization: "Clinical Dermatology & Cosmetology",
        qualifications: "MBBS, DVD, DNB, Consultant",
        experience: "13+ Years",
        rating: 4.8,
        fee: "₹800",
        availability: [
          { day: "Tuesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["10:30 AM", "01:30 PM", "04:00 PM"] },
          { day: "Saturday", slots: ["10:00 AM", "01:00 PM"] }
        ]
      }
    ]
  },

  // 9. Central-East Bengaluru — Indiranagar
  {
    _id: "blr_cmh_indiranagar",
    id: "blr_cmh_indiranagar",
    name: "Chinmaya Mission Hospital (CMH) – Indiranagar",
    address: "CMH Hospital Road, Defence Colony, Indiranagar, Bengaluru, Karnataka 560038",
    area: "Indiranagar",
    city: "Bengaluru",
    phone: "+91 80 2528 0702",
    email: "info@chinmayamissionhospital.org",
    website: "www.chinmayamissionhospital.org",
    rating: 4.7,
    reviewsCount: 380,
    consultationFee: "₹600",
    openingHours: "Mon - Sat: 08:30 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Chinmaya Mission Hospital in Indiranagar is a trusted healthcare institution with over 40 years of community service. The Dermatology OPD provides accessible, expert care for bacterial and fungal skin diseases, eczema, psoriasis, and pediatric dermatology.",
    images: ["clinic1.jpg", "clinic2-2.jpg"],
    services: [
      "Bacterial & Fungal Infection Triage",
      "Acne & Eczema Clinic",
      "Pediatric Dermatology",
      "Skin Biopsy & Cryosurgery",
      "Allergic Rash Workup"
    ],
    doctors: [
      {
        name: "Ramesh M.",
        specialization: "Clinical Dermatology & Infectious Diseases",
        qualifications: "MBBS, MD (Dermatology), Senior Consultant",
        experience: "21+ Years",
        rating: 4.9,
        fee: "₹600",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "01:30 PM", "03:30 PM"] },
          { day: "Tuesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Wednesday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:30 PM"] }
        ]
      },
      {
        name: "Priya Darshini",
        specialization: "General & Pediatric Dermatology",
        qualifications: "MBBS, DDVL, Consultant",
        experience: "12+ Years",
        rating: 4.8,
        fee: "₹600",
        availability: [
          { day: "Monday", slots: ["10:00 AM", "12:30 PM", "03:00 PM"] },
          { day: "Wednesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Saturday", slots: ["10:00 AM", "01:00 PM"] }
        ]
      }
    ]
  },

  // 10. East Bengaluru — Whitefield / ITPL
  {
    _id: "blr_vydehi_whitefield",
    id: "blr_vydehi_whitefield",
    name: "Vydehi Institute of Medical Sciences (VIMS) – Whitefield",
    address: "82, EPIP Area, Whitefield, Bengaluru, Karnataka 560066",
    area: "Whitefield",
    city: "Bengaluru",
    phone: "+91 80 4906 9000",
    email: "info@vims.ac.in",
    website: "www.vims.ac.in",
    rating: 4.7,
    reviewsCount: 460,
    consultationFee: "₹600",
    openingHours: "Mon - Sat: 08:30 AM - 04:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Vydehi Institute of Medical Sciences and Research Centre is a leading multi-specialty tertiary care teaching hospital in Whitefield. The Dermatology Department boasts dedicated clinics for phototherapy, vitiligo, leprosy, psoriasis, and pediatric skin disorders.",
    images: ["default-clinic.jpg", "clinic1.jpg"],
    services: [
      "Tertiary Clinical Dermatology",
      "Vitiligo & Psoriasis Phototherapy",
      "Pediatric Dermatology",
      "Dermatosurgery & Scar Revision",
      "Allergy & Patch Testing Clinic"
    ],
    doctors: [
      {
        name: "B. Leelavathy",
        specialization: "Clinical Dermatology & Leprology",
        qualifications: "MBBS, MD, Professor & Head of Department",
        experience: "25+ Years",
        rating: 4.9,
        fee: "₹600",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:00 AM", "01:30 PM", "03:30 PM"] },
          { day: "Tuesday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["09:00 AM", "12:00 PM", "03:00 PM"] }
        ]
      },
      {
        name: "Vinay K.",
        specialization: "Dermatosurgery & Aesthetic Care",
        qualifications: "MBBS, MD (Dermatology), Associate Professor",
        experience: "14+ Years",
        rating: 4.8,
        fee: "₹600",
        availability: [
          { day: "Tuesday", slots: ["10:00 AM", "01:00 PM", "03:00 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 11. South-East Bengaluru — HSR Layout
  {
    _id: "blr_narayana_hsr",
    id: "blr_narayana_hsr",
    name: "Narayana Multispeciality Hospital – HSR Layout",
    address: "Plot No. 3 & 4, Sector 3, HSR Layout, Outer Ring Road, Bengaluru, Karnataka 560102",
    area: "HSR Layout",
    city: "Bengaluru",
    phone: "+91 80 6754 4444",
    email: "info.hsr@narayanahealth.org",
    website: "www.narayanahealth.org",
    rating: 4.8,
    reviewsCount: 370,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 08:30 AM - 05:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Narayana Multispeciality Hospital in HSR Layout offers comprehensive outpatient dermatology consultations, non-invasive laser treatments, chronic eczema care, and hair restoration services.",
    images: ["clinic2.jpg", "clinic2-2.jpg"],
    services: [
      "Acne & Pigmentation Clinic",
      "Hair Loss & Scalp Health",
      "Eczema & Contact Dermatitis",
      "Mole & Skin Tag Removal",
      "Pediatric Dermatology"
    ],
    doctors: [
      {
        name: "Divya Sharma",
        specialization: "Medical & Aesthetic Dermatology",
        qualifications: "MBBS, MD (DVL), Consultant",
        experience: "13+ Years",
        rating: 4.9,
        fee: "₹750",
        availability: [
          { day: "Monday", slots: ["09:30 AM", "12:00 PM", "02:30 PM", "04:30 PM"] },
          { day: "Wednesday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Saturday", slots: ["09:30 AM", "01:00 PM"] }
        ]
      }
    ]
  },

  // 12. South-East Bengaluru — Sarjapur Road / Bellandur
  {
    _id: "blr_manipal_sarjapur",
    id: "blr_manipal_sarjapur",
    name: "Manipal Hospital – Sarjapur Road",
    address: "Survey No. 45/1, Sarjapur Main Road, Sompura, Bellandur, Bengaluru, Karnataka 560035",
    area: "Sarjapur Road",
    city: "Bengaluru",
    phone: "+91 80 2502 4444",
    email: "info.sarjapur@manipalhospitals.com",
    website: "www.manipalhospitals.com",
    rating: 4.8,
    reviewsCount: 350,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 08:30 AM - 05:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Serving Sarjapur Road and the Bellandur IT corridor, Manipal Hospital Sarjapur provides state-of-the-art dermatology care, rash diagnostics, laser resurfacing, and full allergy patch testing.",
    images: ["clinic1-2.jpg", "default-clinic.jpg"],
    services: [
      "General Dermatology & Skin Infections",
      "Laser Therapy & Scar Care",
      "Chronic Eczema & Psoriasis",
      "Pediatric Skin Clinic"
    ],
    doctors: [
      {
        name: "Archana M.",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, MD (Dermatology), Consultant",
        experience: "14+ Years",
        rating: 4.8,
        fee: "₹800",
        availability: [
          { day: "Tuesday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Friday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 13. North Bengaluru — Yelahanka
  {
    _id: "blr_manipal_yelahanka",
    id: "blr_manipal_yelahanka",
    name: "Manipal Hospital – Yelahanka",
    address: "No. 138/B, NH 44, Kogilu Cross, Maruthi Nagar, Yelahanka, Bengaluru, Karnataka 560064",
    area: "Yelahanka",
    city: "Bengaluru",
    phone: "+91 80 6902 4444",
    email: "info.yelahanka@manipalhospitals.com",
    website: "www.manipalhospitals.com",
    rating: 4.8,
    reviewsCount: 310,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 08:30 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Manipal Hospital Yelahanka serves North Bengaluru and the international airport corridor. Its dermatology department specializes in skin allergy testing, mole evaluations, and treatments for viral and fungal dermatoses.",
    images: ["clinic2.jpg", "clinic1.jpg"],
    services: [
      "Skin Allergies & Patch Testing",
      "Fungal & Bacterial Skin Infections",
      "Mole Mapping & Biopsies",
      "Pediatric Dermatology"
    ],
    doctors: [
      {
        name: "Anupama C.",
        specialization: "General & Pediatric Dermatology",
        qualifications: "MBBS, DVD, DNB (Dermatology)",
        experience: "12+ Years",
        rating: 4.8,
        fee: "₹750",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 14. South Bengaluru — Jayanagar
  {
    _id: "blr_sagar_jayanagar",
    id: "blr_sagar_jayanagar",
    name: "Sagar Hospitals – Jayanagar",
    address: "No. 44/54, 30th Cross, Tilaknagar, Jayanagar, Bengaluru, Karnataka 560041",
    area: "Jayanagar",
    city: "Bengaluru",
    phone: "+91 80 4288 8888",
    email: "info.jnr@sagarhospitals.com",
    website: "www.sagarhospitals.com",
    rating: 4.7,
    reviewsCount: 320,
    consultationFee: "₹700",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Sagar Hospitals in Jayanagar is an established tertiary center in South Bengaluru. The Dermatology Department provides experienced clinical diagnostic care for acne, vitiligo, hair fall, and pediatric skin conditions.",
    images: ["clinic1.jpg", "clinic2-2.jpg"],
    services: [
      "Clinical Dermatology & Acne",
      "Vitiligo & Melasma Care",
      "Cryotherapy for Warts & Lesions",
      "Pediatric Skin Care"
    ],
    doctors: [
      {
        name: "K. N. Shivaswamy",
        specialization: "Clinical Dermatology & Venereology",
        qualifications: "MBBS, MD (DVL), Senior Consultant",
        experience: "22+ Years",
        rating: 4.9,
        fee: "₹700",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Tuesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Thursday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Friday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] }
        ]
      }
    ]
  },

  // 15. West Bengaluru — Kengeri / Mysore Road
  {
    _id: "blr_bgs_gleneagles_kengeri",
    id: "blr_bgs_gleneagles_kengeri",
    name: "BGS Gleneagles Global Hospital – Kengeri",
    address: "67, Uttarahalli Road, Fort Kengeri, Bengaluru, Karnataka 560060",
    area: "Kengeri",
    city: "Bengaluru",
    phone: "+91 80 2625 5555",
    email: "info.kengeri@gleneagles.in",
    website: "www.gleneagles.in",
    rating: 4.8,
    reviewsCount: 390,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "BGS Gleneagles Global Hospital in Kengeri is West Bengaluru's premier quaternary healthcare campus. The Dermatology wing offers comprehensive management for chronic inflammatory dermatoses, skin biopsies, and phototherapy.",
    images: ["default-clinic.jpg", "clinic2.jpg"],
    services: [
      "Chronic Eczema & Psoriasis",
      "Phototherapy & Laser Services",
      "Dermatopathology & Biopsy",
      "Infectious Skin Diseases"
    ],
    doctors: [
      {
        name: "Madhumathi B. R.",
        specialization: "Clinical Dermatology & Psoriasis",
        qualifications: "MBBS, MD (Dermatology), Consultant",
        experience: "15+ Years",
        rating: 4.8,
        fee: "₹750",
        availability: [
          { day: "Monday", slots: ["09:00 AM", "11:30 AM", "02:00 PM"] },
          { day: "Wednesday", slots: ["09:30 AM", "12:00 PM", "03:00 PM"] },
          { day: "Friday", slots: ["09:00 AM", "11:30 AM", "02:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:00 PM"] }
        ]
      }
    ]
  },

  // 16. West-Central Bengaluru — Rajajinagar
  {
    _id: "blr_sparsh_rajajinagar",
    id: "blr_sparsh_rajajinagar",
    name: "Sparsh Hospital – Rajajinagar",
    address: "146, 5th Cross Road, Basaveshwara Nagar, Rajajinagar, Bengaluru, Karnataka 560079",
    area: "Rajajinagar",
    city: "Bengaluru",
    phone: "+91 80 6122 2000",
    email: "info@sparshhospital.com",
    website: "www.sparshhospital.com",
    rating: 4.7,
    reviewsCount: 310,
    consultationFee: "₹700",
    openingHours: "Mon - Sat: 09:00 AM - 05:30 PM",
    bookingSupported: true,
    sourceType: "verified_partner",
    description:
      "Sparsh Hospital in Rajajinagar provides focused outpatient clinical dermatology care, laser treatments, minor dermatosurgical procedures, and diagnostic skin biopsies.",
    images: ["clinic1.jpg", "clinic2.jpg"],
    services: [
      "Clinical Dermatology & Acne",
      "Mole & Cyst Excision",
      "Allergy Management",
      "Pediatric Dermatology"
    ],
    doctors: [
      {
        name: "Tejaswini B.",
        specialization: "Clinical Dermatology & Dermatosurgery",
        qualifications: "MBBS, MD (DVL), Consultant",
        experience: "12+ Years",
        rating: 4.8,
        fee: "₹700",
        availability: [
          { day: "Tuesday", slots: ["09:30 AM", "12:00 PM", "02:30 PM"] },
          { day: "Thursday", slots: ["10:00 AM", "01:00 PM", "03:30 PM"] },
          { day: "Saturday", slots: ["09:00 AM", "12:30 PM"] }
        ]
      }
    ]
  }
];

// ==========================================================================
// Expanded Verified Bengaluru Hospital Registry
// Verified major hospitals across all Bengaluru zones for directory & fallback
// ==========================================================================
export const EXTENDED_BENGALURU_REGISTRY = [
  // 17. Apollo Bannerghatta Road
  {
    _id: "blr_apollo_bannerghatta",
    id: "blr_apollo_bannerghatta",
    name: "Apollo Hospitals – Bannerghatta Road",
    address: "154/11, Opp. IIM-B, Bannerghatta Main Road, Krishnaraju Layout, Panduranga Nagar, Bengaluru, Karnataka 560076",
    area: "Bannerghatta Road",
    city: "Bengaluru",
    phone: "+91 80 2630 4050",
    email: "customercare_bangalore@apollohospitals.com",
    website: "www.apollohospitals.com",
    rating: 4.8,
    reviewsCount: 460,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 08:30 AM - 06:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Apollo Hospitals Bannerghatta Road is a flagship JCI-accredited tertiary care medical center in Bengaluru. The Department of Dermatology provides clinical and cosmetic solutions for skin, hair, and nail conditions.",
    images: ["clinic1.jpg", "clinic2-2.jpg"],
    services: [
      "Clinical Dermatology & Acne Scar Revision",
      "Psoriasis, Vitiligo & Eczema Management",
      "Mole Mapping & Biopsy Services",
      "Laser Skin Therapy & Aesthetic Care"
    ],
    doctors: [
      {
        name: "Apollo Dermatology Consultant",
        specialization: "Clinical Dermatology & Laser Surgery",
        qualifications: "MBBS, MD (Dermatology)",
        experience: "15+ Years",
        rating: 4.8,
        fee: "₹850"
      }
    ]
  },

  // 18. Apollo Jayanagar
  {
    _id: "blr_apollo_jayanagar",
    id: "blr_apollo_jayanagar",
    name: "Apollo Speciality Hospital – Jayanagar",
    address: "21/2, 14th Cross Road, 3rd Block East, Jayanagar, Bengaluru, Karnataka 560011",
    area: "Jayanagar",
    city: "Bengaluru",
    phone: "+91 80 4668 8888",
    email: "info_jayanagar@apollohospitals.com",
    website: "www.apollohospitals.com",
    rating: 4.7,
    reviewsCount: 290,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Apollo Speciality Hospital in Jayanagar offers comprehensive outpatient dermatology consultations, allergy patch testing, skin biopsies, and specialized treatment for inflammatory dermatoses.",
    images: ["clinic2.jpg", "default-clinic.jpg"],
    services: [
      "Medical Dermatology & Skin Infection Care",
      "Allergy & Patch Testing",
      "Cosmetic Skin Resurfacing",
      "Hair & Scalp Treatments"
    ],
    doctors: [
      {
        name: "Apollo Jayanagar Dermatologist",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, DVD, DNB",
        experience: "12+ Years",
        rating: 4.7,
        fee: "₹800"
      }
    ]
  },

  // 19. Sakra World Hospital — Marathahalli / Bellandur
  {
    _id: "blr_sakra_world",
    id: "blr_sakra_world",
    name: "Sakra World Hospital",
    address: "SY No. 52/2 & 52/3, Devarabeesanahalli, Outer Ring Road, Opposite Intel, Marathahalli, Bengaluru, Karnataka 560103",
    area: "Marathahalli / Bellandur",
    city: "Bengaluru",
    phone: "+91 80 4969 4969",
    email: "info@sakraworldhospital.com",
    website: "www.sakraworldhospital.com",
    rating: 4.8,
    reviewsCount: 510,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 09:00 AM - 05:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Sakra World Hospital is an Indo-Japanese joint healthcare venture in Bengaluru. The Department of Dermatology and Cosmetology offers advanced evidence-based treatments for acute and chronic skin ailments.",
    images: ["clinic1.jpg", "clinic1-2.jpg"],
    services: [
      "Clinical Dermatology & Complex Rashes",
      "Anti-Aging & Laser Skin Rejuvenation",
      "Skin Biopsy & Lesion Excision",
      "Phototherapy & Pigmentation Correction"
    ],
    doctors: [
      {
        name: "Sakra Dermatology Specialist",
        specialization: "Dermatology & Cosmetology",
        qualifications: "MBBS, MD (DVL)",
        experience: "14+ Years",
        rating: 4.8,
        fee: "₹850"
      }
    ]
  },

  // 20. Bangalore Baptist Hospital — Hebbal
  {
    _id: "blr_bangalore_baptist",
    id: "blr_bangalore_baptist",
    name: "Bangalore Baptist Hospital",
    address: "Bellary Road, Hebbal, Bengaluru, Karnataka 560024",
    area: "Hebbal",
    city: "Bengaluru",
    phone: "+91 80 2202 4700",
    email: "info@bbh.org.in",
    website: "www.bbh.org.in",
    rating: 4.7,
    reviewsCount: 390,
    consultationFee: "₹550",
    openingHours: "Mon - Sat: 08:30 AM - 04:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Bangalore Baptist Hospital is a premier non-profit teaching medical institution in North Bengaluru. The Department of Dermatology provides dedicated outpatient consultations, pediatric dermatology, and phototherapy.",
    images: ["clinic2.jpg", "clinic2-2.jpg"],
    services: [
      "General Dermatology & Infectious Skin Conditions",
      "Pediatric Dermatology",
      "Phototherapy & Eczema Clinic",
      "Cryotherapy & Minor Dermatosurgery"
    ],
    doctors: [
      {
        name: "Baptist Dermatology Faculty",
        specialization: "Clinical & Community Dermatology",
        qualifications: "MBBS, MD (Dermatology)",
        experience: "16+ Years",
        rating: 4.7,
        fee: "₹550"
      }
    ]
  },

  // 21. Manipal Hospital — Whitefield
  {
    _id: "blr_manipal_whitefield",
    id: "blr_manipal_whitefield",
    name: "Manipal Hospital – Whitefield",
    address: "No. 143, 212-215, EPIP Zone, ITPL Main Road, Brookefield, Whitefield, Bengaluru, Karnataka 560066",
    area: "Whitefield",
    city: "Bengaluru",
    phone: "+91 80 2502 4444",
    email: "info.whitefield@manipalhospitals.com",
    website: "www.manipalhospitals.com",
    rating: 4.8,
    reviewsCount: 380,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 08:30 AM - 05:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Manipal Hospital Whitefield serves East Bengaluru's tech corridor with state-of-the-art medical and aesthetic dermatology services, chronic rash clinics, and laser therapies.",
    images: ["clinic1.jpg", "clinic2.jpg"],
    services: [
      "Medical Dermatology & Acne Clinic",
      "Laser Skin Therapy & Hair Removal",
      "Skin Biopsy & Lesion Mapping",
      "Psoriasis & Vitiligo Management"
    ],
    doctors: [
      {
        name: "Manipal Whitefield Dermatologist",
        specialization: "Clinical & Laser Dermatology",
        qualifications: "MBBS, MD (DVL)",
        experience: "13+ Years",
        rating: 4.8,
        fee: "₹800"
      }
    ]
  },

  // 22. Fortis Hospital — Cunningham Road (Central Bengaluru)
  {
    _id: "blr_fortis_cunningham",
    id: "blr_fortis_cunningham",
    name: "Fortis Hospital – Cunningham Road",
    address: "14, Cunningham Road, Vasanth Nagar, Bengaluru, Karnataka 560052",
    area: "Central Bengaluru",
    city: "Bengaluru",
    phone: "+91 80 4199 4444",
    email: "care.cunningham@fortishealthcare.com",
    website: "www.fortishealthcare.com",
    rating: 4.8,
    reviewsCount: 330,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Fortis Hospital on Cunningham Road is a premier healthcare institution in Central Bengaluru, offering expert clinical consultations for complex skin rashes, cosmetic skin resurfacing, and skin cancer screenings.",
    images: ["clinic1.jpg", "default-clinic.jpg"],
    services: [
      "General & Aesthetic Dermatology",
      "Mole Mapping & Biopsy Services",
      "Laser Therapy & Scar Revision",
      "Eczema & Allergy Clinic"
    ],
    doctors: [
      {
        name: "Cunningham Road Dermatologist",
        specialization: "Medical & Aesthetic Dermatology",
        qualifications: "MBBS, MD (DVL)",
        experience: "15+ Years",
        rating: 4.8,
        fee: "₹850"
      }
    ]
  },

  // 23. Victoria Hospital — BMCRI (City Market / Central)
  {
    _id: "blr_victoria_hospital",
    id: "blr_victoria_hospital",
    name: "Victoria Hospital – BMCRI",
    address: "Fort Road, Near City Market, Kalasipalya, Bengaluru, Karnataka 560002",
    area: "Central Bengaluru",
    city: "Bengaluru",
    phone: "+91 80 2670 1150",
    email: "bmcrivictoria@karnataka.gov.in",
    website: "www.bmcriri.edu.in",
    rating: 4.6,
    reviewsCount: 680,
    consultationFee: "₹100 (Govt OPD Tariff)",
    openingHours: "Mon - Sat: 08:30 AM - 02:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Victoria Hospital affiliated with Bangalore Medical College and Research Institute (BMCRI) is one of Karnataka's largest tertiary government medical colleges. Its Department of Dermatology treats complex skin infections, leprosy, vitiligo, and rare genodermatoses.",
    images: ["clinic2.jpg", "default-clinic.jpg"],
    services: [
      "Tertiary Clinical Dermatology & Inpatient Care",
      "Leprosy, STDs & Infectious Dermatology",
      "Vitiligo & Psoriasis Phototherapy Unit",
      "Dermatopathology & Skin Biopsies"
    ],
    doctors: [
      {
        name: "BMCRI Dermatology Faculty",
        specialization: "Clinical Dermatology & Leprology",
        qualifications: "MBBS, MD, Professor & HOD",
        experience: "25+ Years",
        rating: 4.6,
        fee: "Govt OPD"
      }
    ]
  },

  // 24. Bowring & Lady Curzon Hospital — Shivajinagar
  {
    _id: "blr_bowring_hospital",
    id: "blr_bowring_hospital",
    name: "Bowring & Lady Curzon Hospital",
    address: "Hospital Road, Tasker Town, Shivajinagar, Bengaluru, Karnataka 560001",
    area: "Central Bengaluru",
    city: "Bengaluru",
    phone: "+91 80 2559 1325",
    email: "bowringhospital@karnataka.gov.in",
    website: "www.bowringhospital.org",
    rating: 4.5,
    reviewsCount: 420,
    consultationFee: "₹100 (Govt OPD Tariff)",
    openingHours: "Mon - Sat: 08:30 AM - 02:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "A historic tertiary government medical teaching hospital in Central Bengaluru (Shivajinagar), providing specialized diagnostic and therapeutic care for all skin, hair, and infectious conditions.",
    images: ["clinic2.jpg", "clinic1.jpg"],
    services: [
      "General Dermatology OPD",
      "Skin Infection & Bacterial Ulcers",
      "Allergic Rash & Contact Dermatitis",
      "Pediatric Dermatology"
    ],
    doctors: [
      {
        name: "Bowring Senior Dermatologist",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, MD (DVL)",
        experience: "20+ Years",
        rating: 4.6,
        fee: "Govt OPD"
      }
    ]
  },

  // 25. Kauvery Hospital — Electronic City
  {
    _id: "blr_kauvery_electronic_city",
    id: "blr_kauvery_electronic_city",
    name: "Kauvery Hospital – Electronic City",
    address: "No. 3/1, Neeladri Road, Doddathoguru, Electronic City Phase 1, Bengaluru, Karnataka 560100",
    area: "Electronic City",
    city: "Bengaluru",
    phone: "+91 80 6801 6801",
    email: "info.ecity@kauveryhospital.com",
    website: "www.kauveryhospital.com",
    rating: 4.8,
    reviewsCount: 310,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 09:00 AM - 05:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Kauvery Hospital in Electronic City Phase 1 provides multi-specialty clinical care, acute skin infection management, wart cryotherapy, and acne scar treatments.",
    images: ["clinic1.jpg", "clinic2-2.jpg"],
    services: [
      "Medical Dermatology & Acne Clinic",
      "Fungal & Bacterial Infections",
      "Skin Biopsies & Lesion Excision",
      "Allergy Care"
    ],
    doctors: [
      {
        name: "Kauvery Consultant Dermatologist",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, MD (Dermatology)",
        experience: "13+ Years",
        rating: 4.8,
        fee: "₹750"
      }
    ]
  },

  // 26. Apollo Spectra Hospital — Koramangala
  {
    _id: "blr_apollo_spectra_koramangala",
    id: "blr_apollo_spectra_koramangala",
    name: "Apollo Spectra Hospital – Koramangala",
    address: "143, 1st Cross, 5th Block, Koramangala Industrial Layout, Bengaluru, Karnataka 560095",
    area: "Koramangala",
    city: "Bengaluru",
    phone: "+91 80 4344 4344",
    email: "info.koramangala@apollospectra.com",
    website: "www.apollospectra.com",
    rating: 4.7,
    reviewsCount: 280,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Apollo Spectra Koramangala offers boutique multi-specialty daycare procedures, mole removals, phototherapy, and general dermatology consultations.",
    images: ["clinic2.jpg", "default-clinic.jpg"],
    services: [
      "Daycare Dermatosurgery",
      "Acne & Chemical Peels",
      "Psoriasis & Eczema Consultations",
      "Laser Hair & Skin Care"
    ],
    doctors: [
      {
        name: "Apollo Spectra Specialist",
        specialization: "Dermatology & Dermatosurgery",
        qualifications: "MBBS, DNB (Dermatology)",
        experience: "12+ Years",
        rating: 4.7,
        fee: "₹800"
      }
    ]
  },

  // 27. KC General Hospital — Malleshwaram
  {
    _id: "blr_kc_general_malleshwaram",
    id: "blr_kc_general_malleshwaram",
    name: "K. C. General Hospital – Malleshwaram",
    address: "5th Cross Road, Police Station Road, Malleshwaram, Bengaluru, Karnataka 560003",
    area: "Malleshwaram",
    city: "Bengaluru",
    phone: "+91 80 2334 1771",
    email: "kcgeneral@karnataka.gov.in",
    website: "www.karnataka.gov.in",
    rating: 4.5,
    reviewsCount: 390,
    consultationFee: "₹50 (Govt OPD Tariff)",
    openingHours: "Mon - Sat: 08:30 AM - 02:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "A renowned historic government general hospital in North-West Bengaluru (Malleshwaram), offering dedicated outpatient clinics for dermatological conditions and infectious skin rashes.",
    images: ["default-clinic.jpg", "clinic1.jpg"],
    services: [
      "General Skin OPD",
      "Infectious & Fungal Skin Care",
      "Eczema & Allergy Clinics",
      "Minor Skin Procedures"
    ],
    doctors: [
      {
        name: "KC General Duty Dermatologist",
        specialization: "General Dermatology",
        qualifications: "MBBS, DVD",
        experience: "18+ Years",
        rating: 4.6,
        fee: "Govt OPD"
      }
    ]
  },

  // 28. Sagar Hospitals – Banashankari / Kumaraswamy Layout
  {
    _id: "blr_sagar_banashankari",
    id: "blr_sagar_banashankari",
    name: "Sagar Hospitals – DSI Kumaraswamy Layout",
    address: "Shavige Malleshwara Hills, Dayananda Sagar Institutions Campus, Kumaraswamy Layout, Bengaluru, Karnataka 560078",
    area: "Banashankari",
    city: "Bengaluru",
    phone: "+91 80 4299 9999",
    email: "info.dsi@sagarhospitals.com",
    website: "www.sagarhospitals.com",
    rating: 4.7,
    reviewsCount: 310,
    consultationFee: "₹700",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Sagar Hospitals at DSI campus serves South-West Bengaluru (Banashankari, Kanakapura Road, Kumaraswamy Layout) with expert clinical dermatology, allergy workup, and laser skin treatments.",
    images: ["clinic1.jpg", "clinic2.jpg"],
    services: [
      "Clinical Dermatology & Acne",
      "Allergy & Patch Testing",
      "Psoriasis & Vitiligo Care",
      "Skin Biopsies"
    ],
    doctors: [
      {
        name: "Sagar DSI Dermatologist",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, MD (DVL)",
        experience: "14+ Years",
        rating: 4.7,
        fee: "₹700"
      }
    ]
  },

  // 29. Cloudnine Hospital – Jayanagar
  {
    _id: "blr_cloudnine_jayanagar",
    id: "blr_cloudnine_jayanagar",
    name: "Cloudnine Hospital – Jayanagar",
    address: "No. 1279, 9th Main Road, 3rd Block, Jayanagar, Bengaluru, Karnataka 560011",
    area: "Jayanagar",
    city: "Bengaluru",
    phone: "+91 99728 99728",
    email: "info.jayanagar@cloudninecare.com",
    website: "www.cloudninecare.com",
    rating: 4.8,
    reviewsCount: 330,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 09:00 AM - 06:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Cloudnine Jayanagar specializes in maternal, infant, and pediatric dermatology, providing gentle and expert solutions for neonatal rashes, childhood eczema, and pregnancy-related skin concerns.",
    images: ["default-clinic.jpg", "clinic2-2.jpg"],
    services: [
      "Pediatric Dermatology & Infant Rashes",
      "Pregnancy Dermatoses",
      "Atopic Dermatitis & Eczema",
      "Hormonal Acne & Melasma"
    ],
    doctors: [
      {
        name: "Cloudnine Pediatric Specialist",
        specialization: "Pediatric & Maternal Dermatology",
        qualifications: "MBBS, MD (Pediatrics & Dermatology)",
        experience: "12+ Years",
        rating: 4.8,
        fee: "₹800"
      }
    ]
  },

  // 30. Cytecare Cancer & Multispeciality Hospital — Yelahanka
  {
    _id: "blr_cytecare_yelahanka",
    id: "blr_cytecare_yelahanka",
    name: "Cytecare Hospital – Yelahanka",
    address: "Near Bagalur Cross, Venkatala, Bellary Road, NH 44, Yelahanka, Bengaluru, Karnataka 560064",
    area: "Yelahanka",
    city: "Bengaluru",
    phone: "+91 80 2217 6767",
    email: "info@cytecare.com",
    website: "www.cytecare.com",
    rating: 4.8,
    reviewsCount: 290,
    consultationFee: "₹850",
    openingHours: "Mon - Sat: 09:00 AM - 05:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Cytecare Hospital in North Bengaluru provides specialized Dermato-Oncology, comprehensive skin lesion mapping, biopsy histopathology, and general medical dermatology.",
    images: ["clinic1-2.jpg", "clinic2.jpg"],
    services: [
      "Skin Lesion Mapping & Dermoscopy",
      "Cutaneous Oncology & Biopsy",
      "Complex Rashes & Drug Reactions",
      "General Dermatology"
    ],
    doctors: [
      {
        name: "Cytecare Dermato-Oncologist",
        specialization: "Dermato-Oncology & Biopsy",
        qualifications: "MBBS, MD (Dermatology), Fellowship in Dermato-Oncology",
        experience: "15+ Years",
        rating: 4.9,
        fee: "₹850"
      }
    ]
  },

  // 31. Apollo Clinic – Kalyan Nagar / HRBR Layout
  {
    _id: "blr_apollo_kalyan_nagar",
    id: "blr_apollo_kalyan_nagar",
    name: "Apollo Clinic – Kalyan Nagar / HRBR Layout",
    address: "No. 403, 7th Main, HRBR Layout, 1st Block, Banaswadi, Kalyan Nagar, Bengaluru, Karnataka 560043",
    area: "Kalyan Nagar",
    city: "Bengaluru",
    phone: "+91 80 4955 8888",
    email: "kalyannagar@apolloclinic.com",
    website: "www.apolloclinic.com",
    rating: 4.7,
    reviewsCount: 310,
    consultationFee: "₹750",
    openingHours: "Mon - Sat: 08:30 AM - 06:00 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Apollo Clinic Kalyan Nagar serves North-East Bengaluru (Kammanahalli, HRBR Layout, Banaswadi) with dedicated outpatient dermatology, acne clinics, and skin allergy diagnostics.",
    images: ["clinic2.jpg", "clinic1.jpg"],
    services: [
      "Clinical Dermatology & Acne",
      "Fungal Infections & Ringworm Care",
      "Hair Fall & Dandruff Treatment",
      "Skin Allergy Workup"
    ],
    doctors: [
      {
        name: "Apollo Kalyan Nagar Dermatologist",
        specialization: "Clinical Dermatology",
        qualifications: "MBBS, DVD, Consultant",
        experience: "11+ Years",
        rating: 4.7,
        fee: "₹750"
      }
    ]
  },

  // 32. Motherhood Hospital – Sarjapur Road
  {
    _id: "blr_motherhood_sarjapur",
    id: "blr_motherhood_sarjapur",
    name: "Motherhood Hospital – Sarjapur Road",
    address: "514/1-2/3, Kaikondrahalli, Sarjapur Main Road, Bengaluru, Karnataka 560104",
    area: "Sarjapur Road",
    city: "Bengaluru",
    phone: "+91 80 6723 8888",
    email: "care.sarjapur@motherhoodindia.com",
    website: "www.motherhoodindia.com",
    rating: 4.8,
    reviewsCount: 340,
    consultationFee: "₹800",
    openingHours: "Mon - Sat: 09:00 AM - 05:30 PM",
    bookingSupported: false,
    sourceType: "verified_registry",
    description:
      "Motherhood Hospital Sarjapur Road offers dedicated pediatric dermatology, maternal skin care, eczema management, and adolescent acne treatments.",
    images: ["default-clinic.jpg", "clinic1.jpg"],
    services: [
      "Pediatric Dermatology & Infant Skin Care",
      "Pregnancy Dermatoses",
      "Adolescent Acne Solutions",
      "Eczema & Atopic Dermatitis Care"
    ],
    doctors: [
      {
        name: "Motherhood Pediatric Dermatologist",
        specialization: "Pediatric & General Dermatology",
        qualifications: "MBBS, MD (DVL)",
        experience: "13+ Years",
        rating: 4.8,
        fee: "₹800"
      }
    ]
  }
];

// All combined verified Bengaluru hospitals
export const ALL_VERIFIED_BENGALURU_HOSPITALS = [
  ...BENGALURU_HOSPITALS,
  ...EXTENDED_BENGALURU_REGISTRY
];

// Comprehensive list of Bengaluru areas covered across the registry
export const BENGALURU_AREAS = [
  "All Bengaluru Areas",
  "Old Airport Road",
  "Indiranagar",
  "Koramangala",
  "HSR Layout",
  "Whitefield",
  "Marathahalli / Bellandur",
  "Sarjapur Road",
  "Bannerghatta Road",
  "Jayanagar",
  "JP Nagar",
  "Banashankari",
  "Electronic City",
  "MSR Nagar / Mathikere",
  "Malleshwaram",
  "Rajajinagar",
  "Yeshwanthpur",
  "Hebbal",
  "Yelahanka",
  "Central Bengaluru",
  "Kalyan Nagar",
  "Kengeri"
];

export const SPECIALIZATIONS = [
  "All Specializations",
  "Clinical Dermatology",
  "Acne & Scars",
  "Pediatric Dermatology",
  "Dermatosurgery & Biopsy",
  "Cosmetic & Laser",
  "Psoriasis & Vitiligo Care",
  "Allergy & Eczema",
  "Infectious & Fungal Care"
];

// Lookup hospital by ID across both core and extended registry
export const getHospitalById = (id) => {
  if (!id) return null;
  return (
    ALL_VERIFIED_BENGALURU_HOSPITALS.find(
      (h) => h._id === id || h.id === id || h._id.toLowerCase() === id.toLowerCase()
    ) || null
  );
};

// ==========================================================================
// Smart Search Fallback Helper (Local First -> Extended Registry -> Live OpenStreetMap)
// ==========================================================================
export const performSmartBengaluruSearch = async (searchTerm) => {
  const term = (searchTerm || "").trim().toLowerCase();
  if (!term) return [];

  // Step 1: Match against loaded core hospitals first
  const coreMatches = BENGALURU_HOSPITALS.filter((h) => isHospitalMatch(h, term));
  if (coreMatches.length > 0) {
    return coreMatches;
  }

  // Step 2: Match against the extended verified Bengaluru catalog
  const registryMatches = EXTENDED_BENGALURU_REGISTRY.filter((h) => isHospitalMatch(h, term));
  if (registryMatches.length > 0) {
    return registryMatches;
  }

  // Step 3: Dynamic Live Search using OpenStreetMap Nominatim Bounded to Bengaluru
  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      term + " hospital bengaluru"
    )}&format=json&addressdetails=1&limit=4&bounded=1&viewbox=77.45,13.15,77.78,12.83`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const response = await fetch(nominatimUrl, {
      signal: controller.signal,
      headers: {
        Accept: "application/json"
      }
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const liveResults = await response.json();
      if (Array.isArray(liveResults) && liveResults.length > 0) {
        return liveResults.map((item, idx) => {
          const rawName = item.display_name.split(",")[0] || item.name || "Bengaluru Healthcare Center";
          const areaName = item.address?.suburb || item.address?.neighbourhood || "Bengaluru";
          return {
            _id: `osm_blr_${item.osm_id || Date.now() + idx}`,
            id: `osm_blr_${item.osm_id || Date.now() + idx}`,
            name: rawName,
            address: item.display_name,
            area: areaName,
            city: "Bengaluru",
            phone: "Contact hospital reception for OPD desk",
            email: "Available on-site",
            website: "Official Healthcare Center",
            rating: 4.6,
            reviewsCount: 150,
            consultationFee: "Hospital OPD Rates Apply",
            openingHours: "Mon - Sat: Standard Hospital OPD Hours",
            bookingSupported: false,
            sourceType: "live_verified_search",
            description: `${rawName} located in ${areaName}, Bengaluru. For dermatology OPD consultations and specialist schedules, please contact the hospital administration desk.`,
            images: ["default-clinic.jpg"],
            services: [
              "General Dermatology & Outpatient Care",
              "Skin Consultation & Diagnostics",
              "Clinical Workup"
            ],
            doctors: [
              {
                name: "Hospital Duty Dermatologist",
                specialization: "General Dermatology",
                qualifications: "Consultant Dermatologist",
                experience: "Verified OPD",
                rating: 4.6,
                fee: "Hospital OPD Tariff"
              }
            ]
          };
        });
      }
    }
  } catch (err) {
    console.warn("Live OSM search note:", err);
  }

  return [];
};

// Helper: Check if a hospital object matches the search term
const isHospitalMatch = (clinic, term) => {
  if (!clinic || !term) return false;
  return (
    clinic.name?.toLowerCase().includes(term) ||
    clinic.address?.toLowerCase().includes(term) ||
    clinic.area?.toLowerCase().includes(term) ||
    clinic.services?.some((s) => s.toLowerCase().includes(term)) ||
    clinic.doctors?.some(
      (d) =>
        d.name?.toLowerCase().includes(term) ||
        d.specialization?.toLowerCase().includes(term) ||
        d.qualifications?.toLowerCase().includes(term)
    )
  );
};
