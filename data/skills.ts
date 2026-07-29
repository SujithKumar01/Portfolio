/* ============================================================================
   SKILLS

   `where` explains where the technology was actually used. Every entry traces
   to the CV or to a project in projects.ts — nothing is claimed without a
   source. `level` describes exposure honestly rather than as a fake percentage.
   ============================================================================ */

export type SkillLevel = "production" | "project" | "learning";

export interface Skill {
  name: string;
  level: SkillLevel;
  /** Shown on hover. Must stay factual. */
  where: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  blurb: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming & Data",
    icon: "code",
    blurb: "The daily working set.",
    skills: [
      { name: "Python", level: "production", where: "Primary language across every ML and analytics role." },
      { name: "SQL", level: "project", where: "Querying relational data for analysis and reporting." },
      { name: "Pandas", level: "production", where: "Cleaning and feature-engineering large datasets at Unified Mentor." },
      { name: "NumPy", level: "production", where: "Numerical preprocessing across ML pipelines." },
      { name: "Excel", level: "project", where: "Data preparation and reporting alongside BI tools." },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & AI",
    icon: "brain",
    blurb: "From experimentation to production models.",
    skills: [
      { name: "TensorFlow", level: "production", where: "Deep learning models for audio and vision work." },
      { name: "Keras", level: "production", where: "Model definition and training loops." },
      { name: "Scikit-learn", level: "production", where: "Classification and regression models at Unified Mentor and on H1N1." },
      { name: "PyTorch", level: "learning", where: "Basic working knowledge (as stated on the CV)." },
      { name: "Deep Learning", level: "production", where: "MLP, CNN and GAN-based architectures." },
      { name: "NLP", level: "project", where: "TF-IDF and NLTK on the Medicare analysis project." },
      { name: "Computer Vision", level: "project", where: "CIFAR-10 architecture comparison in Green Computer Vision." },
      { name: "Audio Processing", level: "production", where: "Speaker diarization and noise suppression on VIGOR at Pinaca." },
    ],
  },
  {
    id: "viz",
    title: "Data & Visualization",
    icon: "chart",
    blurb: "Making results legible to people who don't read code.",
    skills: [
      { name: "Power BI", level: "production", where: "Stakeholder dashboards at Unified Mentor; HR and Superstore projects." },
      { name: "Tableau", level: "project", where: "Listed on the CV under BI & visualization." },
      { name: "Matplotlib", level: "production", where: "Model result visualization at Unified Mentor." },
      { name: "Seaborn", level: "production", where: "Statistical plots for EDA and reporting." },
      { name: "Data Cleaning", level: "production", where: "Preprocessing large datasets for downstream models." },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    icon: "sparkles",
    blurb: "LLM applications that run locally and stay grounded.",
    skills: [
      { name: "LangChain", level: "project", where: "Pipeline and prompt templating in the Local RAG chatbot and the web-search assistant." },
      { name: "RAG", level: "project", where: "Retrieval-augmented generation over PDFs, grounding answers in source documents." },
      { name: "ChromaDB", level: "project", where: "Vector store for document embeddings in the Local RAG chatbot." },
      { name: "Ollama", level: "project", where: "Running Llama 3 locally for both AI assistant projects." },
      { name: "Llama 3", level: "project", where: "Local LLM behind the RAG chatbot and the web-search assistant." },
      { name: "HuggingFace", level: "project", where: "Embedding models for document chunk vectorisation." },
      { name: "Streamlit", level: "project", where: "Web interfaces for the AI assistant and AgriSense." },
      { name: "Experta", level: "project", where: "Rule-based reasoning engine behind the AgriSense expert system." },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    blurb: "Getting the model out of the notebook.",
    skills: [
      { name: "Docker", level: "production", where: "Containerised ML services in production at Pinaca; multi-arch images for CloudNotes." },
      { name: "Docker Hub", level: "project", where: "Image registry in the CloudNotes release pipeline." },
      { name: "Kubernetes", level: "project", where: "K3s cluster on EC2 running the CloudNotes deployment." },
      { name: "GitHub Actions", level: "project", where: "CI/CD from git push to a running container in CloudNotes." },
      { name: "AWS EC2", level: "project", where: "Compute hosting the CloudNotes K3s cluster." },
      { name: "Linux", level: "production", where: "Deployment and monitoring environment at Pinaca." },
      { name: "Bash", level: "production", where: "Scripting around training and deployment workflows." },
      { name: "Git", level: "production", where: "Version control across every role and project." },
      { name: "AWS", level: "learning", where: "Listed as actively learning on the CV; used for the CloudNotes deployment." },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    blurb: "Where the data actually lives.",
    skills: [
      { name: "MySQL", level: "project", where: "Relational persistence layer behind the CloudNotes application." },
      { name: "MongoDB", level: "production", where: "Document storage supporting ML services at Pinaca." },
      { name: "Vector Embeddings", level: "production", where: "Speaker identification store on VIGOR at Pinaca." },
    ],
  },
];

/** Flat marquee list. */
export const techTicker = skillGroups.flatMap((g) => g.skills.map((s) => s.name));

/* ---------------------------------------------------------------------------
   DELIVERY PIPELINE — the CloudNotes path, taken from the architecture diagram
   in that repository's own README. Every stage here is checkable against it.
   --------------------------------------------------------------------------- */

export interface PipelineStage {
  id: string;
  label: string;
  detail: string;
  icon: string;
}

export const pipeline: PipelineStage[] = [
  { id: "dev", label: "Developer", detail: "Local Flask development", icon: "terminal" },
  { id: "github", label: "GitHub", detail: "Push to main", icon: "git" },
  { id: "actions", label: "GitHub Actions", detail: "Automated build", icon: "workflow" },
  { id: "docker", label: "Docker", detail: "Multi-arch image", icon: "container" },
  { id: "registry", label: "Docker Hub", detail: "Versioned artifacts", icon: "package" },
  { id: "k8s", label: "Kubernetes", detail: "K3s rolling update", icon: "hexagon" },
  { id: "aws", label: "AWS EC2", detail: "Cluster compute", icon: "cloud" },
  { id: "db", label: "MySQL", detail: "Application data", icon: "database" },
];
