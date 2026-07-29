/* ============================================================================
   WORK EXPERIENCE — every field taken directly from the CV.
   Companies, titles, dates and bullet content are unmodified in substance.
   ============================================================================ */

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  stack: string[];
  points: string[];
}

export const experience: Role[] = [
  {
    company: "Pinaca Technologies",
    role: "Junior Machine Learning Engineer",
    period: "Aug 2024 – Jul 2025",
    location: "Vijayawada, India",
    type: "Full-time",
    stack: ["Speaker Diarization", "DeepFilterNet", "DTLN", "Docker", "Linux"],
    points: [
      "Engineered an end-to-end speaker diarization module for VIGOR, a production audio intelligence platform that needed improved speaker detection accuracy — designing a pipeline with precision labeling across dynamic audio streams, and delivering consistent segmentation accuracy on large-scale real-world audio.",
      "Architected and deployed multi-stage noise suppression using DeepFilterNet and a Deep Temporal Linear Network (DTLN), measurably improving audio clarity and strengthening overall production system performance.",
      "Implemented precise speaker identification integrated with vector embedding databases, reducing false positives and increasing detection reliability within live audio streams.",
      "Collaborated cross-functionally to deploy and monitor containerised ML services using Docker and Linux environments, ensuring stable production operations.",
    ],
  },
  {
    company: "Pinaca Technologies",
    role: "Machine Learning Intern",
    period: "Jan 2024 – Jul 2024",
    location: "Vijayawada, India",
    type: "Internship",
    stack: ["GANs", "Audio Classification", "Signal Processing"],
    points: [
      "Researched and experimented with GAN-based audio enhancement models, improving noise elimination and output audio quality — demonstrating sufficient impact to earn promotion to a full-time engineering role.",
      "Developed a binary audio classification model (clean vs. noisy) using open-source datasets from the University of Edinburgh repository, strengthening the project's quality assessment pipeline.",
    ],
  },
  {
    company: "Unified Mentor",
    role: "Data Science Intern",
    period: "Sep 2023 – Dec 2023",
    location: "Remote, India",
    type: "Internship",
    stack: ["Pandas", "NumPy", "Scikit-learn", "Power BI", "Seaborn"],
    points: [
      "Cleaned, preprocessed and feature-engineered large datasets using Python (Pandas, NumPy), enabling actionable business insights for stakeholders.",
      "Built and evaluated classification and regression ML models (Scikit-learn), achieving measurable improvements in prediction accuracy over baseline.",
      "Designed interactive dashboards with Matplotlib, Seaborn and Power BI to communicate model results to non-technical audiences.",
    ],
  },
  {
    company: "ExpertsHub",
    role: "ML & AI Intern",
    period: "Jan 2021",
    location: "Bangalore, India",
    type: "Internship",
    stack: ["MLP", "Neural Networks", "Image Compression"],
    points: [
      "Designed and trained Multi-Layer Perceptron (MLP) models for handwritten digit image compression and decompression, achieving significant storage reduction while preserving visual fidelity.",
    ],
  },
];

/** Figures traceable to the CV. Nothing here is estimated. */
export const stats = [
  { value: 1.5, suffix: "+", label: "Years of industry ML experience" },
  { value: 4, suffix: "", label: "Engineering roles across ML & data" },
  { value: 13, suffix: "", label: "Projects on GitHub" },
  { value: 5, suffix: "", label: "Certifications & awards" },
] as const;
