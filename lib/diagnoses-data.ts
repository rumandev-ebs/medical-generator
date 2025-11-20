export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes: string;
}

export interface DiagnosisData {
  id: string;
  name: string;
  level: string;
  medicines: Medicine[];
}

export const diagnosesData: DiagnosisData[] = [
  // ---------------- BASIC (new added) ----------------
  {
    id: "cough",
    name: "Cough",
    level: "basic",
    medicines: [
      {
        name: "Dextromethorphan Syrup",
        dosage: "10–20 mg",
        frequency: "Every 6 hours as needed",
        duration: "3–5 days",
        notes: "For dry cough only. Avoid if taking antidepressants (MAOIs).",
      },
      {
        name: "Guaifenesin",
        dosage: "200–400 mg",
        frequency: "Every 4–6 hours",
        duration: "3–5 days",
        notes: "Helps loosen mucus; take with plenty of water.",
      },
    ],
  },
  {
    id: "mild-fever",
    name: "Common Cold",
    level: "basic",
    medicines: [
      {
        name: "Cetirizine",
        dosage: "10 mg",
        frequency: "Once daily",
        duration: "3–5 days",
        notes: "Helps with runny nose and sneezing.",
      },
      {
        name: "Paracetamol (Acetaminophen)",
        dosage: "500 mg",
        frequency: "Every 6–8 hours",
        duration: "2–3 days",
        notes: "For fever/body ache; max 3 g/day.",
      },
    ],
  },
  {
    id: "flu",
    name: "Influenza (Flu)",
    level: "basic",
    medicines: [
      {
        name: "Paracetamol",
        dosage: "500–650 mg",
        frequency: "Every 6 hours",
        duration: "3–5 days",
        notes: "For fever and aches.",
      },
      {
        name: "Antihistamine (Cetirizine/Levocetirizine)",
        dosage: "10 mg / 5 mg",
        frequency: "Once daily",
        duration: "3–5 days",
        notes: "Reduces nasal symptoms.",
      },
    ],
  },
  {
    id: "sore-throat",
    name: "Sore Throat",
    level: "basic",
    medicines: [
      {
        name: "Paracetamol",
        dosage: "500 mg",
        frequency: "Every 6–8 hours",
        duration: "2–3 days",
        notes: "Pain and fever relief.",
      },
      {
        name: "Throat Lozenges (e.g., Benzocaine)",
        dosage: "1 lozenge",
        frequency: "Every 3–4 hours",
        duration: "2–3 days",
        notes: "Provides symptomatic relief; avoid swallowing whole.",
      },
    ],
  },

  {
    id: "viral-fever",
    name: "Viral Fever",
    level: "basic",
    medicines: [
      {
        name: "Paracetamol",
        dosage: "500–650 mg",
        frequency: "Every 6 hours",
        duration: "2–3 days",
        notes: "Keep total dose ≤ 3 g/day.",
      },
      {
        name: "ORS (Oral Rehydration Solution)",
        dosage: "200–250 ml per intake",
        frequency: "As required to maintain hydration",
        duration: "Till recovery",
        notes: "Prevents dehydration; safe for all ages.",
      },
    ],
  },

  // ---------------- REST OF YOUR EXISTING DATA ----------------
  {
    id: "hypertension",
    name: "Hypertension",
    level: "basic",
    medicines: [
      {
        name: "Amlodipine",
        dosage: "5mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take in the morning",
      },
      {
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take in the morning",
      },
    ],
  },

  {
    id: "diabetes-type2",
    name: "Type 2 Diabetes Mellitus",
    level: "beginner",
    medicines: [
      {
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        duration: "30 days",
        notes: "With meals",
      },
      {
        name: "Glipizide",
        dosage: "5mg",
        frequency: "Twice daily",
        duration: "30 days",
        notes: "Before meals",
      },
    ],
  },

  {
    id: "hyperlipidemia",
    name: "Hyperlipidemia",
    level: "beginner",
    medicines: [
      {
        name: "Atorvastatin",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take at night",
      },
    ],
  },

  {
    id: "asthma",
    name: "Asthma",
    level: "beginner",
    medicines: [
      {
        name: "Albuterol",
        dosage: "2 puffs",
        frequency: "As needed",
        duration: "As required",
        notes: "Use inhaler for relief",
      },
      {
        name: "Fluticasone",
        dosage: "2 puffs",
        frequency: "Twice daily",
        duration: "30 days",
        notes: "Preventive inhaler",
      },
    ],
  },

  {
    id: "hypothyroidism",
    name: "Hypothyroidism",
    level: "beginner",
    medicines: [
      {
        name: "Levothyroxine",
        dosage: "50mcg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take on empty stomach",
      },
    ],
  },

  {
    id: "gerd",
    name: "Gastroesophageal Reflux Disease",
    level: "basic",
    medicines: [
      {
        name: "Omeprazole",
        dosage: "20mg",
        frequency: "Once daily",
        duration: "14 days",
        notes: "30 minutes before breakfast",
      },
    ],
  },

  {
    id: "osteoarthritis",
    name: "Osteoarthritis",
    level: "intermediate",
    medicines: [
      {
        name: "Ibuprofen",
        dosage: "400mg",
        frequency: "Thrice daily",
        duration: "7 days",
        notes: "After meals",
      },
      {
        name: "Acetaminophen",
        dosage: "500mg",
        frequency: "Thrice daily",
        duration: "7 days",
        notes: "For pain relief",
      },
    ],
  },

  {
    id: "rheumatoid-arthritis",
    name: "Rheumatoid Arthritis",
    level: "advanced",
    medicines: [
      {
        name: "Methotrexate",
        dosage: "10mg",
        frequency: "Once weekly",
        duration: "4 weeks",
        notes: "With folic acid",
      },
    ],
  },

  {
    id: "depression",
    name: "Depression",
    level: "intermediate",
    medicines: [
      {
        name: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Preferably in the morning",
      },
    ],
  },

  {
    id: "anxiety",
    name: "Anxiety Disorder",
    level: "intermediate",
    medicines: [
      {
        name: "Escitalopram",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Can take with or without food",
      },
    ],
  },

  {
    id: "copd",
    name: "Chronic Obstructive Pulmonary Disease",
    level: "advanced",
    medicines: [
      {
        name: "Tiotropium",
        dosage: "18mcg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Inhalation, same time daily",
      },
    ],
  },

  {
    id: "heart-failure",
    name: "Heart Failure",
    level: "advanced",
    medicines: [
      {
        name: "Furosemide",
        dosage: "40mg",
        frequency: "Once daily",
        duration: "7 days",
        notes: "Morning to avoid nighttime urination",
      },
    ],
  },

  {
    id: "cad",
    name: "Coronary Artery Disease",
    level: "advanced",
    medicines: [
      {
        name: "Aspirin",
        dosage: "75mg",
        frequency: "Once daily",
        duration: "Indefinite",
        notes: "Take after meals",
      },
    ],
  },

  {
    id: "migraine",
    name: "Migraine",
    level: "beginner",
    medicines: [
      {
        name: "Sumatriptan",
        dosage: "50mg",
        frequency: "As needed",
        duration: "As required",
        notes: "At migraine onset",
      },
    ],
  },

  {
    id: "epilepsy",
    name: "Epilepsy",
    level: "advanced",
    medicines: [
      {
        name: "Levetiracetam",
        dosage: "500mg",
        frequency: "Twice daily",
        duration: "30 days",
        notes: "Can take with or without food",
      },
    ],
  },

  {
    id: "ckd",
    name: "Chronic Kidney Disease",
    level: "advanced",
    medicines: [
      {
        name: "Losartan",
        dosage: "50mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take at same time daily",
      },
    ],
  },

  {
    id: "anemia",
    name: "Anemia",
    level: "beginner",
    medicines: [
      {
        name: "Ferrous Sulfate",
        dosage: "325mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take on empty stomach",
      },
    ],
  },

  {
    id: "pneumonia",
    name: "Pneumonia",
    level: "intermediate",
    medicines: [
      {
        name: "Amoxicillin",
        dosage: "500mg",
        frequency: "Thrice daily",
        duration: "7 days",
        notes: "After meals",
      },
    ],
  },

  {
    id: "uti",
    name: "Urinary Tract Infection",
    level: "intermediate",
    medicines: [
      {
        name: "Cefuroxime",
        dosage: "500mg",
        frequency: "Twice daily",
        duration: "7 days",
        notes: "After meals",
      },
    ],
  },

  {
    id: "hypokalemia",
    name: "Hypokalemia",
    level: "intermediate",
    medicines: [
      {
        name: "Potassium Chloride",
        dosage: "20mEq",
        frequency: "Twice daily",
        duration: "5 days",
        notes: "Take with food",
      },
    ],
  },

  {
    id: "hyperthyroidism",
    name: "Hyperthyroidism",
    level: "beginner",
    medicines: [
      {
        name: "Methimazole",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take at same time daily",
      },
    ],
  },

  {
    id: "psoriasis",
    name: "Psoriasis",
    level: "intermediate",
    medicines: [
      {
        name: "Calcipotriol",
        dosage: "0.005% ointment",
        frequency: "Twice daily",
        duration: "30 days",
        notes: "Apply on affected area",
      },
    ],
  },

  {
    id: "parkinsons",
    name: "Parkinson's Disease",
    level: "advanced",
    medicines: [
      {
        name: "Levodopa/Carbidopa",
        dosage: "100/25mg",
        frequency: "Thrice daily",
        duration: "30 days",
        notes: "30 minutes before meals",
      },
    ],
  },

  {
    id: "alzheimers",
    name: "Alzheimer's Disease",
    level: "advanced",
    medicines: [
      {
        name: "Donepezil",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take at bedtime",
      },
    ],
  },

  {
    id: "insomnia",
    name: "Insomnia",
    level: "beginner",
    medicines: [
      {
        name: "Zolpidem",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "7 days",
        notes: "Take at bedtime",
      },
    ],
  },

  {
    id: "gout",
    name: "Gout",
    level: "intermediate",
    medicines: [
      {
        name: "Allopurinol",
        dosage: "100mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "After meals",
      },
    ],
  },

  {
    id: "dvt",
    name: "Deep Vein Thrombosis",
    level: "advanced",
    medicines: [
      {
        name: "Warfarin",
        dosage: "5mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Monitor INR regularly",
      },
    ],
  },

  {
    id: "meningitis",
    name: "Bacterial Meningitis",
    level: "advanced",
    medicines: [
      {
        name: "Ceftriaxone",
        dosage: "2g",
        frequency: "Twice daily",
        duration: "10 days",
        notes: "IV infusion",
      },
    ],
  },

  {
    id: "hepatitis-b",
    name: "Hepatitis B",
    level: "advanced",
    medicines: [
      {
        name: "Tenofovir",
        dosage: "300mg",
        frequency: "Once daily",
        duration: "30 days",
        notes: "Take with water",
      },
    ],
  },

  {
    id: "tuberculosis",
    name: "Tuberculosis",
    level: "advanced",
    medicines: [
      {
        name: "Isoniazid",
        dosage: "300mg",
        frequency: "Once daily",
        duration: "6 months",
        notes: "Take on empty stomach",
      },
    ],
  },
];

export const diagnosisDatabase = diagnosesData;
