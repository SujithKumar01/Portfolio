/* ============================================================================
   PROJECTS

   SOURCES — everything below traces to something checkable:
   • repo URLs      → github.com/SujithKumar01 (public repo list)
   • descriptions   → each repo's own README where one exists, otherwise the
                      repo name + primary language only.
   • H1N1, Medicare → wording from the CV's "Selected Projects".

   NOTHING here invents metrics, accuracy figures, dates or outcomes.
   `repo: null` means no matching repository was found — the UI hides the
   button rather than linking somewhere that doesn't exist.
   ============================================================================ */

export type Category = "AI" | "ML" | "Data" | "DevOps";
export type ProjectAccent = "cloud" | "ai" | "vision" | "data" | "ml";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Category;
  visual: "infrastructure" | "neural" | "chart" | "pipeline";
  accent: ProjectAccent;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  repo: string | null;
  demo: string | null;
}

const GH = "https://github.com/SujithKumar01";

export const projects: Project[] = [
  /* ───────────────────────────── DevOps ───────────────────────────── */
  {
    id: "cloudnotes",
    index: "01",
    title: "CloudNotes",
    subtitle: "End-to-end DevOps on AWS",
    category: "DevOps",
    visual: "infrastructure",
    accent: "cloud",
    problem:
      "A note-taking app is trivial to run locally and hard to run for other people — it needs somewhere to live, a real database, and a way to ship changes without hand-editing a server.",
    solution:
      "A full-stack Flask + MySQL application deployed to AWS: containerised with a multi-arch Docker build, published to Docker Hub by GitHub Actions, and rolled out to a K3s Kubernetes cluster on EC2 via `kubectl set image`.",
    features: [
      "Flask + MySQL application, containerised end to end",
      "Multi-architecture Docker image build",
      "GitHub Actions CI/CD from git push to running container",
      "K3s Kubernetes cluster running on AWS EC2",
      "Rolling image updates over SSH from the pipeline",
      "Documented architecture, secrets handling and cost projection",
    ],
    stack: [
      "Flask",
      "MySQL",
      "Docker",
      "Docker Hub",
      "GitHub Actions",
      "Kubernetes (K3s)",
      "AWS EC2",
    ],
    repo: `${GH}/cloudnotes`,
    demo: null,
  },

  /* ───────────────────────────── AI ───────────────────────────── */
  {
    id: "local-rag",
    index: "02",
    title: "Local RAG Chatbot",
    subtitle: "Ask questions of your own PDFs",
    category: "AI",
    visual: "neural",
    accent: "ai",
    problem:
      "A language model only knows its training data. Ask it about a specific document and it will confidently invent an answer.",
    solution:
      "A Retrieval-Augmented Generation pipeline that runs entirely locally: PDFs are chunked, embedded with HuggingFace embeddings and stored in ChromaDB; the most relevant chunks are retrieved and passed as context to Llama 3 running under Ollama, so answers stay grounded in the document.",
    features: [
      "PDF loading and chunking pipeline",
      "HuggingFace embeddings stored in a ChromaDB vector database",
      "Semantic retrieval of the most relevant context per question",
      "Llama 3 inference locally via Ollama — no external API",
      "Grounded answers, reducing hallucination",
    ],
    stack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "HuggingFace",
      "Ollama",
      "Llama 3",
    ],
    repo: `${GH}/Local-RAG-Chatbot-Ask-Questions-from-PDFs-using-ChromaDB-and-Llama3`,
    demo: null,
  },
  {
    id: "ai-assistant",
    index: "03",
    title: "AI Assistant with Web Search",
    subtitle: "Local LLM, live information",
    category: "AI",
    visual: "pipeline",
    accent: "ai",
    problem:
      "A local model is private and cheap to run, but its knowledge is frozen at training time — it cannot answer anything about the present.",
    solution:
      "A Streamlit assistant that answers from live information: a question triggers a DuckDuckGo search, the results are fed through a LangChain prompt template, and Llama 3 running under Ollama produces a concise grounded answer.",
    features: [
      "Real-time web search via DuckDuckGo",
      "LangChain tool and prompt-template pipeline",
      "Local Llama 3 inference through Ollama",
      "Context-aware question answering",
      "Streamlit web interface",
    ],
    stack: ["Python", "LangChain", "Ollama", "Llama 3", "Streamlit", "DuckDuckGo"],
    repo: `${GH}/AI-Assistant-with-Web-Search-LangChain-Ollama-Streamlit-`,
    demo: null,
  },

  /* ───────────────────────────── ML ───────────────────────────── */
  {
    id: "audio-classification",
    index: "04",
    title: "Audio Classification",
    subtitle: "Clean vs. noisy detection",
    category: "ML",
    visual: "neural",
    accent: "ml",
    problem:
      "In an audio intelligence pipeline, feeding degraded recordings to downstream models quietly poisons everything after them. Bad audio has to be caught first.",
    solution:
      "A binary classifier that labels an audio file as clean or noisy — the quality gate for the audio processing work carried out at Pinaca Technologies, trained on open-source datasets from the University of Edinburgh repository.",
    features: [
      "Binary clean/noisy audio classification",
      "Trained on open University of Edinburgh datasets",
      "Acts as a quality-assessment gate ahead of downstream models",
    ],
    stack: ["Python", "TensorFlow", "Signal Processing", "Jupyter"],
    repo: `${GH}/Audio-Classification`,
    demo: null,
  },
  {
    id: "h1n1",
    index: "05",
    title: "H1N1 Vaccine Prediction",
    subtitle: "Imbalanced classification",
    category: "ML",
    visual: "pipeline",
    accent: "ml",
    problem:
      "Vaccination survey data is heavily imbalanced. A model can score well on accuracy while failing completely on the minority class that actually matters.",
    solution:
      "Applied SMOTE to correct class imbalance, then evaluated on Precision, Recall and F1 Score — achieving improved minority-class prediction compared to the unbalanced baseline.",
    features: [
      "SMOTE oversampling to correct class imbalance",
      "Evaluated on Precision, Recall and F1 rather than accuracy",
      "Improved minority-class prediction over the baseline",
    ],
    stack: ["Python", "Scikit-learn", "SMOTE", "Pandas"],
    repo: `${GH}/Flu-Vaccine-Prediction-Machine-Learning`,
    demo: null,
  },

  /* ───────────────────────────── Data ───────────────────────────── */
  {
    id: "hr-analytics",
    index: "06",
    title: "HR Analytics",
    subtitle: "Promotion prediction & workforce insight",
    category: "Data",
    visual: "chart",
    accent: "data",
    problem:
      "Promotion decisions are made on incomplete signals, and the factors that correlate with advancement are rarely visible to the people making the call.",
    solution:
      "A machine learning model predicting employee promotion from HR data, paired with a Power BI layer that puts the drivers in front of non-technical stakeholders.",
    features: [
      "Supervised classification over structured HR data",
      "Feature engineering across employee attributes",
      "Power BI reporting for non-technical audiences",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Power BI"],
    repo: `${GH}/HR-Analytics-Is_promoted-Machine-Learning-and-PowerBI`,
    demo: null,
  },
  {
    id: "medicare-nlp",
    index: "07",
    title: "Medicare Data Analysis",
    subtitle: "NLP with statistical methods",
    category: "Data",
    visual: "neural",
    accent: "data",
    problem:
      "Medicare data mixes free text with structured fields, and neither on its own explains what is happening.",
    solution:
      "Built ML models integrating TF-IDF text vectorisation with statistical methods, performing EDA, correlation analysis and inferential statistics to surface actionable insights.",
    features: [
      "TF-IDF vectorisation over free-text fields",
      "EDA and correlation analysis",
      "Inferential statistics to support the findings",
    ],
    stack: ["Python", "NLTK", "TF-IDF", "SciPy"],
    repo: `${GH}/Medicare-Data-with-NLP`,
    demo: null,
  },
];

/* ---------------------------------------------------------------------------
   ADDITIONAL WORK — shown as a compact grid under the featured panels.
   Descriptions come from each repo's own GitHub description where one exists;
   otherwise they state only what the repo name and language establish.
   --------------------------------------------------------------------------- */

export interface MiniProject {
  name: string;
  category: Category;
  blurb: string;
  stack: string[];
  repo: string;
}

export const moreProjects: MiniProject[] = [
  {
    name: "Superstore Sales Dashboard",
    category: "Data",
    blurb:
      "Power BI dashboard surfacing total sales, profit and quantity across the Superstore dataset.",
    stack: ["Power BI"],
    repo: `${GH}/Superstore-Sales-Power-BI`,
  },
  {
    name: "HR Analytics — Attrition",
    category: "Data",
    blurb:
      "Power BI report covering attrition, job role and employee detail.",
    stack: ["Power BI"],
    repo: `${GH}/HR-Analytics-POWERBI`,
  },
  {
    name: "Los Angeles Airbnb EDA",
    category: "Data",
    blurb:
      "Exploratory data analysis of the Los Angeles Airbnb listings dataset.",
    stack: ["Python", "Pandas", "Jupyter"],
    repo: `${GH}/LosAngeles-AirBnb-EDA`,
  },
  {
    name: "Telecom Churn Prediction",
    category: "ML",
    blurb: "Machine learning on telecom customer data to predict churn.",
    stack: ["Python", "Scikit-learn", "Jupyter"],
    repo: `${GH}/Telecom-Churn-data-Machine-learning`,
  },
  {
    name: "Movie Recommendation System",
    category: "ML",
    blurb: "A recommender built over a movie dataset.",
    stack: ["Python", "Pandas", "Jupyter"],
    repo: `${GH}/Movie-Recommendation-System`,
  },
  {
    name: "House Price Prediction",
    category: "ML",
    blurb: "Regression modelling over housing data.",
    stack: ["Python", "Scikit-learn", "Jupyter"],
    repo: `${GH}/House-Price-Prediction`,
  },
];

export const categories: Category[] = ["AI", "ML", "Data", "DevOps"];
