const experiences = [
  {
    period: "May 2025 – Aug 2025",
    role: "Data Scientist",
    company: "DBS Bank",
    location: "Singapore",
    logo: "https://res.cloudinary.com/dorg7gesr/image/upload/v1767961223/singapore-dbs-bank-logo-dbs-group-holdings-ltd-bank_t8yqfj.jpg",
    bullets: [
      "Built DBS's first vertical agentic AI use case: a multi-agent chatbot using LangGraph and RAG that synthesizes house views and generates tailored product recommendations for Relationship Managers, cutting research time by 40%; CEO-recognised.",
      "Developed and deployed Brand Health Co-pilot, a GenAI tool that benchmarks DBS against competitors by classifying 10,000+ monthly social media and news posts at 90%+ F1 (sentiment, topic) and synthesizing brand insights; validated via LLM-as-a-judge, saving an estimated $1M+ in annual manpower costs.",
    ],
  },
  {
    period: "May 2024 – Aug 2024",
    role: "Data Scientist",
    company: "Elevarm",
    location: "Indonesia",
    logo: "https://res.cloudinary.com/dorg7gesr/image/upload/v1715161931/elevarm_logo_db7s3k.jpg",
    bullets: [
      "Replaced intuition-based loan approvals with the company's first data-driven credit scoring model (Random Forest, 82% F1) to predict farmer loan repayment.",
      "Developed a price prediction engine using LSTM, achieving ~10% MAPE for weekly commodity forecasting, a key feature of the credit risk model.",
      "Overcame data scarcity by building automated web scraping pipelines to retrieve historical commodity prices for a proprietary training dataset.",
      "Deployed the models as a Flask API on a cloud-hosted VM, called by an AppSheet interface used by non-technical staff.",
    ],
  },
  {
    period: "Aug 2023 – Dec 2025",
    role: "Teaching Assistant",
    company: "NUS Computing",
    location: "Singapore",
    subtitle: "IS3106 · IS2102 · CS1010J",
    logo: "https://res.cloudinary.com/dorg7gesr/image/upload/v1715162634/420941674_770595455104734_9001455890992117025_n_wceal2.jpg",
    bullets: [
      "Delivered weekly tutorial content, provided consultations, and graded assignments across three modules — IS3106, IS2102, and CS1010J.",
      "Consistently received student feedback above the faculty average across all teaching stints.",
    ],
  },
  {
    period: "Apr 2024 – May 2024",
    role: "Mathematics Tutor",
    company: "NUS SCALE",
    location: "Singapore",
    logo: "https://res.cloudinary.com/dorg7gesr/image/upload/v1715162634/294195731_457548479709135_2751005594326992428_n_r8wzzc.jpg",
    bullets: [
      "Taught prospective BComp. students in their Mathematics Bridging course.",
    ],
  },
  {
    period: "Dec 2020",
    role: "Engineer Intern",
    company: "Land Transport Authority",
    location: "Singapore",
    logo: "https://res.cloudinary.com/dorg7gesr/image/upload/v1715163000/LTA-logo-1_rljf28.jpg",
    bullets: [
      "Attached to Sengkang MRT/LRT Depot under a Rolling Stock Engineer as part of the Youth Transport Engineer Program.",
      "Successfully collaborated with two other students to complete a project on reducing sound pollution generated from train horns.",
    ],
  },
];

export { experiences };
