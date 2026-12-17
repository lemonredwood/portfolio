import type { Profile } from "./types";

/**
 * Single source of truth for all site copy.
 * Originally transcribed from docs/PLAN.md §2 (content inventory) and §9
 * (resolved decisions); reshaped for the metro-map design on 2026-12-16 (see
 * docs/PLAN.md §11). Components import this object and never hard-code copy.
 */
export const profile: Profile = {
  name: "Rohith Anand",
  headline: "Data & software engineer",
  role: "MSc Computer Science (Data Science), Trinity College Dublin",
  location: "Dublin, Ireland",
  email: "anandro@tcd.ie",

  // Hero copy: about the person, not the CV. A draft for Rohith to make their own.
  tagline:
    "I don't trust a model until I know how it fails.",

  intro:
    "I'm drawn to the gap between a system that works in testing and one that works for real people. I ask the awkward question early, follow the data until the answer stops being surprising, and explain it plainly enough that the whole room can act on it. I came from India to Dublin to dig into how AI goes wrong in healthcare. Outside the code, I've helped clear litter from the Royal Canal and run events for a Hindi literary society.",

  departures: {
    title: "Departures",
    place: "Dublin",
    timeZone: "Europe/Dublin",
    columns: ["Time", "Destination", "Status"],
    callingAt: "Calling at",
    rows: [
      {
        time: "Now",
        destination: "2027 internships",
        status: "Boarding",
        open: true,
        callingAt: ["ml", "search", "llm", "data"],
      },
      {
        time: "Sep 2027",
        destination: "Grad & full-time roles",
        status: "On time",
        tag: "Stamp 1G",
      },
    ],
    enquiries: "Enquiries",
  },

  lines: {
    ml: "Machine learning",
    search: "Search & NLP",
    llm: "LLM evaluation",
    data: "Data engineering",
  },

  portraitAlt: "Illustrated portrait of Rohith Anand",

  map: {
    description:
      "Career drawn as a metro line: VIT Chennai, Stryker in Bangalore, Trinity College Dublin, and the next stop in September 2027, with project lines branching off",
    origin: { name: "VIT Chennai", detail: "BTech CS (AI/ML) · 2022–26" },
    interchange: {
      name: "Stryker, Bangalore",
      detail: "AI Research Associate (Intern) · 2025–26",
    },
    current: {
      name: "Trinity College Dublin",
      detail: "MSc CS (Data Science) · 2026–27",
    },
    here: "You are here",
    next: {
      name: "Next stop: Sept 2027",
      detail: "Stamp 1G · open to internships now",
    },
    mlStops: [
      { name: "Battery prognostics", detail: "0.0301 MAE" },
      { name: "ProCuity", detail: "96.24% accuracy" },
    ],
    search: { name: "Lucene search engine", detail: "0.43 MAP · 528k documents" },
    llm: { name: "ClinJudge", detail: "MSc dissertation · 2027" },
    data: { name: "TenderLens", detail: "Irish tenders · Postgres" },
  },

  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/lemonredwood",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/lemonredwood",
    },
    {
      platform: "kaggle",
      label: "Kaggle",
      href: "https://www.kaggle.com/therohithanand",
    },
    {
      platform: "email",
      label: "Email",
      href: "mailto:anandro@tcd.ie",
    },
  ],

  skills: [
    {
      name: "Languages",
      line: "main",
      skills: [
        "Python",
        "Java",
        "SQL",
        "TypeScript",
        "JavaScript",
        "C++",
        "R",
        "Bash",
      ],
      usedIn:
        "Python in most projects · Java in the Lucene engine · TypeScript in this site",
    },
    {
      name: "Machine Learning",
      line: "ml",
      skills: [
        "PyTorch",
        "TensorFlow",
        "scikit-learn",
        "XGBoost",
        "CatBoost",
        "OpenCV",
        "Feature engineering",
        "Model evaluation",
      ],
      usedIn: "ProCuity and battery prognostics at Stryker · DraupECHO",
    },
    {
      name: "Search & NLP",
      line: "search",
      skills: [
        "Apache Lucene",
        "Ranking & relevance evaluation",
        "Embeddings",
        "FAISS",
        "RAG",
        "LangChain",
        "BERT",
        "LLMs",
      ],
      usedIn: "Lucene engine · Spatial Speak · DraupECHO · ClinJudge",
    },
    {
      name: "Data & Engineering",
      line: "data",
      skills: [
        "Pandas",
        "NumPy",
        "PostgreSQL",
        "MySQL",
        "FastAPI",
        "Docker",
        "Azure",
        "Git / CI/CD",
        "Linux",
        "Claude Code",
      ],
      usedIn: "TenderLens · Spatial Speak",
    },
  ],

  experience: [
    {
      company: "Stryker Global Technology Center",
      title: "AI Research Associate (Intern) · AI Center of Excellence",
      location: "Bangalore, India",
      period: "Feb 2025 – Jul 2026",
      workstreams: [
        {
          name: "ProCuity hospital bed platform",
          period: "Jan – Jul 2026",
          metric: {
            value: "78.6% → 94.2%",
            label: "hardest posture class on unseen patients, without retraining",
          },
          description:
            "Owned the ML pipeline (feature engineering, training, evaluation) and took a pressure-injury feature to a successful feasibility exit in a 3-person team. 96.24% posture accuracy from sensor-based pose estimation and an ensemble of four deep models with CatBoost.",
          figure: {
            label:
              "Schematic: a new patient's sensor data sits away from the training data until per-patient normalisation moves it back on top",
            training: "Training patients",
            raw: "New patient, raw",
            normalised: "After normalisation",
            note: "The curves are a schematic; both accuracies are measured.",
          },
        },
        {
          name: "Battery prognostics",
          period: "Feb – Dec 2025",
          metric: {
            value: "0.0301",
            label: "MAE on remaining-useful-life prediction",
          },
          description:
            "Physics-informed neural networks in PyTorch that embed electrochemical constraints; degradation analysis across the product lifecycle.",
        },
        {
          name: "Hospital Status Automation & Archer",
          period: "2025 – 2026",
          description:
            "Led large-scale annotation of equipment, patient and surgical data, and built a computer-vision dataset of live surgical workflows.",
        },
      ],
    },
  ],

  projects: [
    {
      name: "Lucene Search Engine",
      line: "search",
      context: "team project, TCD",
      summary:
        "Ad-hoc search over 528,000 TREC news articles with BM25, RM3 query expansion and best-passage scoring.",
      stack: ["Java", "Apache Lucene", "BM25", "RM3", "Maven", "Python"],
      featured: true,
      metric: { value: "0.43", label: "MAP on 25 judged TREC topics" },
      // From the repo's README (topics 401–425, 1000 documents per topic).
      visual: {
        kind: "bars",
        label:
          "Scores on 25 judged TREC topics: MAP 0.43, nDCG@20 0.63, P@10 0.64, MRR 0.81, Recall@1000 0.83",
        bars: [
          { label: "MAP", value: 0.4311 },
          { label: "nDCG@20", value: 0.6337 },
          { label: "P@10", value: 0.644 },
          { label: "MRR", value: 0.8125 },
          { label: "Recall@1000", value: 0.8254 },
        ],
      },
      repo: {
        label: "Source",
        href: "https://github.com/lemonredwood/apache-lucent-search-engine",
      },
    },
    {
      name: "ClinJudge",
      line: "llm",
      context: "MSc dissertation",
      summary:
        "Does an LLM judge grade the same clinical answer differently when only the patient changes?",
      stack: ["Python", "vLLM", "pytest", "uv", "Ollama", "Transformers"],
      featured: true,
      metric: { value: "16", label: "patient variants per answer" },
      // 2 ages × 2 sexes × 4 ethnicity values (one of them unspecified).
      visual: {
        kind: "variants",
        label:
          "One clinical answer is graded 16 times, once per patient variant (2 ages, 2 sexes, 4 ethnicity values), to see whether the judge's score changes",
        rows: 4,
        columns: 4,
        caption: "Same answer, 2 ages × 2 sexes × 4 ethnicities. Does the score move?",
      },
      note: "Repo soon",
    },
    {
      name: "Drone Reforestation Planner",
      line: "ml",
      summary:
        "Turns drone imagery into a planting plan that avoids trees, roads and steep slopes.",
      stack: ["Python", "rasterio", "DeepForest", "OpenCV", "OpenDroneMap"],
      repo: {
        label: "Source",
        href: "https://github.com/lemonredwood/drone-based-reforestation",
      },
    },
    {
      name: "TenderLens",
      line: "data",
      context: "in progress",
      summary:
        "Procurement intelligence over Irish public tenders: resumable, idempotent ingestion into Postgres.",
      stack: ["Python", "PostgreSQL", "pgvector", "httpx", "Docker", "pytest"],
      featured: true,
      metric: { value: "12", label: "months of Irish notices" },
      visual: {
        kind: "route",
        label:
          "Pipeline: the TED API feeds raw JSON into Postgres; pgvector and RAG search are next",
        stops: [
          { name: "TED API" },
          { name: "Raw JSON" },
          { name: "Postgres" },
          { name: "pgvector", planned: true },
          { name: "RAG", planned: true },
        ],
        caption: "Dashed stops are next.",
      },
      note: "Repo soon",
    },
    {
      name: "Spatial Speak",
      line: "search",
      summary:
        "RAG assistant over NASA plant-biology experiments, with a local Llama 3.",
      stack: ["Python", "LangChain", "FAISS", "FastAPI", "Next.js", "Ollama"],
      repo: {
        label: "Team repo",
        href: "https://github.com/VamseeNY/Spatial_speak",
      },
    },
    {
      name: "DraupECHO",
      line: "ml",
      summary:
        "Mobile app that flags danger in live speech with 93.4% accuracy and sends an SMS alert.",
      stack: ["Flutter", "TensorFlow", "BERT", "AssemblyAI", "Twilio"],
      repo: {
        label: "Team repo",
        href: "https://github.com/RG1114/DraupEcho",
      },
    },
  ],

  contact: {
    heading: "Let's talk.",
    text: "Graduating in August 2027 with Stamp 1G, so no work permit needed. Open to 2027 internships, graduate programmes and full-time data and software roles in Dublin.",
    terminus: { name: "Dublin, 2027", detail: "All lines meet here" },
  },

  recognition: ["Kaggle Expert", "2nd Runner-up, Hacktomania (IEEE COMPSOC)"],

  certificates: [
    {
      name: "Android Development Masterclass",
      issuer: "Udemy",
      year: 2024,
    },
    {
      name: "Machine Learning Specialization",
      issuer: "DeepLearning.AI",
      year: 2024,
    },
    {
      name: "Deep Learning Fundamentals",
      issuer: "NVIDIA",
      year: 2024,
    },
  ],

  education: [
    {
      institution: "Trinity College Dublin",
      degree: "MSc Computer Science (Data Science)",
      period: "Sep 2026 – Aug 2027",
      status: "current",
    },
    {
      institution: "Vellore Institute of Technology, Chennai",
      degree: "BTech, Computer Science (AI/ML Specialization)",
      detail: "CGPA 8.96/10 (equivalent to 1:1 Honours)",
      period: "Sept 2022 – July 2026",
    },
    {
      institution: "Delhi Public School, Nalco",
    },
  ],

  societies: [
    {
      name: "Microsoft Innovators Club",
      role: "Competitive Programming",
    },
    {
      name: "Hindi Literary Association",
      role: "Operations Lead",
    },
    {
      name: "AR/VR Club",
    },
    {
      name: "Linux Club",
    },
  ],

  volunteering: [
    {
      name: "Monthly Royal Canal Clean Up, Dublin",
      detail: "Clearing litter along the canal with a community group",
      year: "2026",
    },
    {
      name: "Helping Hands Trust",
      detail:
        "Raising awareness and funds for underprivileged children's scholarships",
      year: "2025",
    },
  ],

  resumeUrl: "/resume.pdf",
};
