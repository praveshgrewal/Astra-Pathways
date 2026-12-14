// Pure catalog & starter seed data for 100% EspoCRM backend (zero SQLite dependency)

// Programs Catalog: Dual Track (Learner's Program 6–9 Months & Skill-to-Scale Program 12–15 Months) per Core Domain
export const programsData = [
  // ============================================================================
  // 1. ARTIFICIAL INTELLIGENCE & MACHINE LEARNING (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'ai-and-machine-learning-learners',
    title: "AI & Machine Learning — Learner's Program (6–9 Months)",
    category: 'Artificial Intelligence and Machine Learning',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Build practical AI & Machine Learning skills and earn industry certifications at a manageable weekend pace—from foundational computer operations to Python, ML models, and live labs.',
    full_overview: "Designed for beginners and working professionals, this 6–9 month Learner's Program breaks down artificial intelligence into clear, practical steps via live weekend classes (Saturday & Sunday, 1.5–2 hours per session). Starting with foundational computer operation sessions, you progress through Python, data exploration, supervised and unsupervised machine learning, and practical AI deployments—with recordings, transcripts, lifetime access, and certification support.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals looking to build practical AI & ML skills at a manageable pace',
      'Learners starting from foundational computer operation sessions progressing to machine learning',
      'Professionals aiming to earn recognized AI & Machine Learning industry certifications'
    ]),
    prerequisites: JSON.stringify([
      'No prior coding experience required — starts with foundational computer operation sessions',
      'Laptop or desktop computer with reliable internet connection for weekend live sessions'
    ]),
    learning_objectives: JSON.stringify([
      'Master essential computer operations, file workflows, and development environment setup',
      'Write clean, readable Python code to analyze, clean, and visualize data',
      'Train and evaluate machine learning models to recognize patterns and make predictions',
      'Build interactive AI services and deploy practical models using FastAPI',
      'Prepare for industry certifications with guided practice assessments'
    ]),
    skills_covered: JSON.stringify([
      'Foundational Computer Ops', 'Python & CLI', 'NumPy & Pandas', 'Supervised & Unsupervised ML', 'Feature Engineering & PCA', 'FastAPI & Docker Serving', 'Certification Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'NumPy & Pandas', 'Scikit-Learn', 'PyTorch Intro', 'FastAPI & Pydantic', 'Docker', 'Streamlit / Gradio', 'Git & GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01: Foundational Computer Operations & Python Launchpad',
        description: 'Weeks 1–5 (5 Weeks) • 35 Hours — Zero-prerequisite onboarding into modern OS, terminal navigation, IDE workflows, GitHub version control, and beginner Python programming.',
        topics: [
          'Computer Operations Essentials: OS file architecture, terminal basics, package and environment setup',
          'Command Line & Git Basics: Version control discipline, commits, and GitHub repositories',
          'Python Fundamentals: Variables, control flow, functions, file handling, and error safety',
          'Clean Coding Habits: Modular scripts, logging, and reproducible workflows',
          'Hands-On Lab: Set up isolated Python workspace, 3 CLI utilities, and CSV Expense Classifier script'
        ]
      },
      {
        title: 'MOD 02: Scientific Python, Data Preprocessing & Visual Intuition',
        description: 'Weeks 6–10 (5 Weeks) • 38 Hours — Transform raw, messy business records into clean numerical matrices ready for machine learning algorithms.',
        topics: [
          'NumPy Array Computing: Vectorized math, indexing, and matrix operations',
          'Pandas Data Manipulation: Cleaning missing records, merges, groupings, and reshaping',
          'Visual Pattern Discovery: Diagnostic distributions, correlation checks, and exploratory plots',
          'Applied ML Math Intuition: Linear algebra, probability, and distance metrics intuition',
          'Hands-On Lab: Clean noisy 50,000-row US housing/retail dataset and compute engineered features'
        ]
      },
      {
        title: 'MOD 03: Supervised Machine Learning — Regression & Classification',
        description: 'Weeks 11–17 (7 Weeks) • 52 Hours — Predictive modeling: splitting data cleanly, preventing data leakage, training regression and classification models, and scoring business impact.',
        topics: [
          'ML Workflow & Leakage Prevention: Train/validation/test splits, cross-validation, preprocessing pipelines',
          'Regression Algorithms: Linear, Ridge/Lasso regularization, tree regression, and RMSE/MAE metrics',
          'Classification Algorithms: Logistic regression, Decision Trees, Random Forests, and ROC-AUC scoring',
          'Imbalanced Data Handling: Stratified sampling, precision/recall tradeoffs, and threshold tuning',
          'Hands-On Lab: End-to-end Scikit-Learn pipeline predicting customer subscription churn with cross-validated ROC-AUC'
        ]
      },
      {
        title: 'MOD 04: Unsupervised Learning, Clustering & Feature Engineering',
        description: 'Weeks 18–22 (5 Weeks) • 38 Hours — Discover hidden structure without labels: customer segmentation, anomaly detection, dimensionality reduction, and high-signal feature design.',
        topics: [
          'Clustering Techniques: K-Means, hierarchical clustering, and DBSCAN segmentation',
          'Anomaly & Outlier Detection: Isolation Forests and z-score outlier diagnostics',
          'Dimensionality Reduction: Principal Component Analysis (PCA) for high-dimensional feature spaces',
          'Domain Feature Engineering: Target encoding, cyclical date features, and RFM behavior signals',
          'Hands-On Lab: Segment an e-commerce customer base using K-Means and PCA'
        ]
      },
      {
        title: 'MOD 05: Introduction to Neural Networks & Model Serving with FastAPI',
        description: 'Weeks 23–28 (6 Weeks) • 45 Hours — Bridge foundational neural networks with modern software engineering by packaging trained models into validated REST APIs.',
        topics: [
          'Neural Network Building Blocks: Perceptrons, activations, loss functions, and backpropagation',
          'Intro to PyTorch Tensors: Autograd mechanics, datasets, and feedforward training loops',
          'Serving Models via FastAPI: Pydantic schema validation, /predict endpoints, and OpenAPI docs',
          'Intro to Container Packaging: Packaging ML APIs reliably with Docker',
          'Hands-On Lab: Serialize churn predictor and expose validated /predict FastAPI endpoint in Docker'
        ]
      },
      {
        title: "MOD 06: Learner's Industry Capstone & Entry-Level Certification Prep",
        description: 'Weeks 29–34 (6 Weeks) • 42 Hours — Synthesize Pathway A skills into a polished capstone project and build readiness for Azure AI-900 & AWS AI Practitioner credentials.',
        topics: [
          'End-to-End Capstone Build: Clean pipeline, trained ML model, FastAPI backend & Streamlit/Gradio UI',
          'Responsible & Ethical AI: Bias auditing, transparency, and model card documentation',
          'Certification Practice Labs: Guided drills for Azure AI Fundamentals (AI-900) & AWS AI Practitioner (AIF-C01)',
          'Hands-On Lab: Complete ML app with interactive UI, documented GitHub repo, and 5-min walkthrough'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Retail Data Cleaner & Visual Diagnostic Toolkit',
        description: 'Automated Pandas/NumPy cleaning utility and exploratory chart suite transforming noisy raw retail records into ML-ready datasets.',
        tags: ['Python', 'NumPy', 'Pandas', 'Visualization']
      },
      {
        title: 'Customer Churn & Retention Prediction Engine',
        description: 'End-to-end Scikit-Learn classification pipeline handling imbalanced classes with cross-validated ROC-AUC scoring and RFM features.',
        tags: ['Scikit-Learn', 'Classification', 'Cross-Validation', 'Feature Engineering']
      },
      {
        title: 'Real-Time Credit Risk Scoring Microservice',
        description: 'Serialized risk model exposed via a schema-validated FastAPI /predict endpoint packaged in Docker with an interactive demo interface.',
        tags: ['FastAPI', 'Pydantic', 'Docker', 'ML Serving']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, starting with foundational computer operation sessions paired with live projects, labs, and hands-on exercises.',
    mentorship_support: 'Live weekend mentor guidance, Q&A troubleshooting, code walkthroughs, and certification exam preparation support.',
    assessment_approach: 'Hands-on lab checkpoints, notebook submissions, practical prediction challenges, and capstone showcase.',
    career_pathways: JSON.stringify([
      'Junior AI Associate', 'Python Data Specialist', 'ML Operations Trainee', 'AI Certification Candidate'
    ]),
    placement_support_info: "Includes lifetime access to class recordings and study materials, plus industry certification support. (Need full job-readiness services like resume writing, LinkedIn/GitHub optimization, mock interviews, and profile marketing? Explore our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • Lifetime Access',
    featured: 1,
    published: 1
  },
  {
    id: 'ai-and-machine-learning-skill-to-scale',
    title: "AI & Machine Learning — Skill-to-Scale Program (12–15 Months)",
    category: 'Artificial Intelligence and Machine Learning',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'Full basic-to-advanced AI & ML roadmap plus structured career transition services—including resume writing, LinkedIn & GitHub optimization, mock interviews, and profile marketing.',
    full_overview: 'Built for career switchers and job seekers, this 12–15 month Skill-to-Scale Program delivers our complete basic-to-advanced Artificial Intelligence & Machine Learning curriculum alongside dedicated Career Transition Services. Starting from foundational computer operation sessions in live weekend classes (Saturday & Sunday, 1.5–2 hours/session), you master ML, Deep Learning, Generative AI/LLMs, and production MLOps—followed by resume & cover letter writing, LinkedIn & GitHub optimization, mock interview drills, screening tests, and profile marketing support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers wanting the full basic-to-advanced AI & Machine Learning roadmap',
      'Beginners starting with foundational computer operations who want structured job-readiness support',
      'Candidates seeking resume/cover letter writing, LinkedIn & GitHub optimization, mock interviews & profile marketing'
    ]),
    prerequisites: JSON.stringify([
      'No prior coding experience required — begins with foundational computer operation sessions',
      'Commitment to live weekend sessions plus weekly hands-on labs and interview preparation drills'
    ]),
    learning_objectives: JSON.stringify([
      'Build end-to-end proficiency from foundational computer operations through advanced deep learning & LLMs',
      'Architect production-grade ML pipelines, RAG workflows, and containerized FastAPI microservices',
      'Earn industry certifications with structured prep and lifetime access to recordings & transcripts',
      'Optimize your technical resume, cover letters, LinkedIn presence, and GitHub portfolio',
      'Pass technical screening tests and behavioral interviews through structured mock interview drills'
    ]),
    skills_covered: JSON.stringify([
      'Python & Software Engineering', 'XGBoost / LightGBM & SHAP', 'Deep Learning & PyTorch', 'Computer Vision & NLP Transformers', 'MLflow & Drift MLOps', 'FastAPI & AWS Deployment', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'Scikit-Learn', 'XGBoost / LightGBM / Optuna', 'PyTorch', 'Hugging Face & ONNX', 'MLflow & Evidently AI', 'FastAPI & Docker', 'AWS SageMaker / GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01–03: Accelerated Foundations: Computer Ops, Python Engineering & Classical ML',
        description: 'Months 1–4 (16 Weeks) • 115 Hours — Beginner onboarding (Foundational Computer Operations, CLI, Git), clean Python software design, NumPy/Pandas, and complete Scikit-Learn supervised and unsupervised modeling.',
        topics: [
          'Computer Ops & Modular Python: Terminal workflows, OOP software design, pytest, and structured logging',
          'Feature Engineering & Pipelines: Reproducible preprocessing pipelines with NumPy, Pandas, and Scikit-Learn',
          'Core ML & Clustering: Supervised regression/classification, K-Means/DBSCAN segmentation, and PCA'
        ]
      },
      {
        title: 'MOD 04: Gradient Boosting, Hyperparameter Optimization & Model Explainability',
        description: 'Months 5–6 (8 Weeks) • 62 Hours — Master enterprise tabular machine learning algorithms, automated tuning, and explainable model auditing.',
        topics: [
          'Advanced Tree Ensembles: XGBoost, LightGBM, and CatBoost for tabular scoring systems',
          'Automated Tuning: Hyperparameter search with Optuna and nested cross-validation',
          'Explainable AI (XAI): Global and local prediction explanations using SHAP'
        ]
      },
      {
        title: 'MOD 05: Deep Learning Engineering with PyTorch',
        description: 'Months 7–8 (8 Weeks) • 65 Hours — Architect and debug custom deep neural networks in PyTorch: autograd, training loops, regularization, and GPU acceleration.',
        topics: [
          'PyTorch Core & Training Loops: Tensors, custom Datasets/DataLoaders, autograd, and optimizers',
          'Stabilizing Deep Nets: BatchNorm, LayerNorm, residual connections, and Automatic Mixed Precision (AMP)',
          'Debugging Neural Models: Diagnosing vanishing gradients, overfitting curves, and loss convergence'
        ]
      },
      {
        title: 'MOD 06: Computer Vision & Classical/Transformer NLP Modeling',
        description: 'Months 9–10 (9 Weeks) • 70 Hours — Build transfer-learning vision classifiers, fine-tune transformer encoders for text & NER, and compress models for production latency.',
        topics: [
          'Computer Vision Pipelines: Transfer learning with ResNet, ConvNeXt, and Vision Transformers (ViT)',
          'NLP & Transformer Encoders: Fine-tuning BERT and DeBERTa via Hugging Face for classification & NER',
          'Model Compression Basics: Exporting models to ONNX Runtime and applying quantization'
        ]
      },
      {
        title: 'MOD 07: Production MLOps, Experiment Tracking & Cloud Deployment',
        description: 'Months 11–12 (8 Weeks) • 62 Hours — Operationalize ML pipelines with experiment lineage, model registries, drift monitoring, and containerized AWS serving.',
        topics: [
          'MLflow Lifecycle: Experiment tracking, parameter/artifact logging, and model registry staging',
          'Data & Concept Drift: Evidently AI monitoring, PSI/KS drift checks, and canary traffic routing',
          'Scalable Cloud Serving: FastAPI endpoints, Docker containers, GitHub Actions CI/CD, and AWS SageMaker'
        ]
      },
      {
        title: 'MOD 08: Capstone Portfolio Studio, AWS ML Prep & Career Transition',
        description: 'Months 13–15 (10 Weeks) • 66 Hours — Deliver a flagship multi-service ML capstone, complete AWS ML (MLA-C01) / Azure AI-102 drills, and graduate with Career Transition Services.',
        topics: [
          'Production Capstone Architecture: End-to-end training, tracking, drift telemetry, and containerized API',
          'Vendor Cert Readiness: Practice scenarios for AWS ML Engineer (MLA-C01) & Azure AI-102',
          'US Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub optimization, mock interviews & profile marketing'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Explainable Healthcare Readmission & Triage Predictor',
        description: 'Gradient-boosted tabular risk model tuned with Optuna and audited with SHAP feature explanations for clinical decision support.',
        tags: ['XGBoost', 'LightGBM', 'Optuna', 'SHAP']
      },
      {
        title: 'Visual Quality Inspection Classifier (CNN + ONNX)',
        description: 'Transfer-learned PyTorch ResNet/ViT defect detector exported and benchmarked via quantized ONNX Runtime for low-latency inference.',
        tags: ['PyTorch', 'ResNet / ViT', 'Computer Vision', 'ONNX']
      },
      {
        title: 'Financial News Sentiment & Entity Classifier',
        description: 'Fine-tuned Hugging Face DeBERTa transformer extracting market sentiment and named entities behind an API endpoint.',
        tags: ['Hugging Face', 'DeBERTa', 'NLP', 'PyTorch']
      },
      {
        title: 'Full-Lifecycle MLOps Dynamic Pricing & Demand Platform',
        description: 'Production ML pipeline tracked in MLflow with Evidently AI drift alerts, FastAPI/Docker serving, and automated GitHub Actions deployment.',
        tags: ['MLflow', 'Evidently AI', 'FastAPI', 'AWS / Docker']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, full basic-to-advanced curriculum starting with foundational computer operation sessions, backed by live projects, labs, and structured career transition coaching.',
    mentorship_support: 'Dedicated technical mentors for lab reviews plus career coaches guiding resume crafting, LinkedIn/GitHub branding, mock interview drills, screening test prep, and profile marketing.',
    assessment_approach: 'Technical coding labs, production capstone reviews, timed technical screening tests, and scored mock interviews.',
    career_pathways: JSON.stringify([
      'AI / Machine Learning Engineer', 'Applied AI Developer', 'Data Scientist', 'MLOps Associate'
    ]),
    placement_support_info: 'Includes Lifetime Access to recordings & study materials, Certification Support, and complete Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, and profile marketing support. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition Services • Lifetime Access',
    featured: 1,
    published: 1
  },

  // ============================================================================
  // 2. DATA SCIENCE & BUSINESS ANALYTICS (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'data-science-and-analytics-learners',
    title: "Data Science & Business Analytics — Learner's Program (6–9 Months)",
    category: 'Data Science',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Build practical SQL, Python, statistics, and dashboarding skills on weekends—starting from foundational computer operations to live analytics projects and certification support.',
    full_overview: "Ideal for beginners and working professionals, this 6–9 month Learner's Program teaches practical Data Science & Business Analytics through live weekend classes (Saturday & Sunday, 1.5–2 hours per session). Beginning with foundational computer operation sessions, you build fluency in Excel/spreadsheets, SQL, Python data cleanup, practical statistics, and visual dashboards—backed by lifetime access to recordings, transcripts, and certification support.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals wanting practical analytics & BI skills at a manageable pace',
      'Professionals moving beyond spreadsheets into SQL, Python, and interactive dashboards',
      'Learners seeking industry certification readiness with lifetime access to recordings'
    ]),
    prerequisites: JSON.stringify([
      'Basic familiarity with everyday computer use — includes foundational computer operation sessions',
      'No prior coding or advanced math background required'
    ]),
    learning_objectives: JSON.stringify([
      'Build digital fluency starting from foundational computer operations and structured data handling',
      'Write clean SQL queries to retrieve, filter, and aggregate business datasets',
      'Automate data cleaning and exploration in Python using Pandas',
      'Perform practical statistical checks and evaluate A/B experiment outcomes',
      'Design executive-ready visual dashboards and earn industry certifications'
    ]),
    skills_covered: JSON.stringify([
      'Foundational Computer Ops', 'Excel & Power Query Modeling', 'PostgreSQL & CTEs', 'Python & Pandas EDA', 'Applied Statistics & A/B Tests', 'Power BI & Tableau Dashboards', 'AI-Assisted Analytics & Copilot BI', 'PL-300 Certification Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Excel / Power Query', 'PostgreSQL', 'Python & Pandas', 'Seaborn & Plotly', 'Power BI (DAX & Copilot)', 'Tableau', 'AI SQL & Narrative Copilots'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01: Foundational Computer Operations & Business Spreadsheet Modeling',
        description: 'Weeks 1–5 (5 Weeks) • 34 Hours — Zero-background onboarding into digital file workflows, spreadsheet logic, KPI math, and structured analytical thinking.',
        topics: [
          'Computer Operations Basics: File organization, CSV/XLSX formats, cloud workspaces, and version discipline',
          'Business Spreadsheet Fluency: XLOOKUP, INDEX/MATCH, dynamic PivotTables, and conditional KPI formulas',
          'Power Query Foundations: Automating repeatable table cleanup steps without manual copy-paste',
          'Business Metrics 101: Revenue, Gross Margin, CAC, LTV, and customer churn mechanics'
        ]
      },
      {
        title: 'MOD 02: Practical SQL for Relational Business Databases',
        description: 'Weeks 6–12 (7 Weeks) • 50 Hours — Write accurate SQL queries to extract, join, and summarize company database records cleanly.',
        topics: [
          'Relational Database Basics: Primary/foreign keys, entity schemas, and PostgreSQL databases',
          'Filtering & Aggregations: SELECT, WHERE, GROUP BY, HAVING, and CASE WHEN logic',
          'Multi-Table Joins: INNER, LEFT, and SELF joins across orders, customers, and billing tables',
          'SQL Subqueries & Date Math: Readable CTEs, cohort date truncation, and period summaries'
        ]
      },
      {
        title: 'MOD 03: Python & Pandas for Automated Data Preparation',
        description: 'Weeks 13–18 (6 Weeks) • 44 Hours — Move beyond manual spreadsheets using Python and Pandas to clean datasets, detect anomalies, and automate analysis.',
        topics: [
          'Beginner Python for Analysts: Variables, collections, functions, and clean Jupyter notebooks',
          'Pandas DataFrames: Reading CSV/Excel tables, handling missing values, deduplication, and merges',
          'Connecting Python to SQL: Querying PostgreSQL directly from Python scripts',
          'Exploratory Charts: Visualizing distributions, trends, and anomalies with Seaborn & Plotly'
        ]
      },
      {
        title: 'MOD 04: Applied Business Statistics & A/B Experiment Basics',
        description: 'Weeks 19–23 (5 Weeks) • 36 Hours — Separate genuine performance shifts from random noise using practical business statistics.',
        topics: [
          'Descriptive & Diagnostic Stats: Mean vs. median skew, standard deviation, percentiles, and IQR',
          'Probability & Confidence: Sampling variation, confidence intervals, and p-value intuition',
          'A/B Testing Basics: Null hypotheses, conversion lift validation, and avoiding early stopping errors',
          'Correlation vs. Causation: Spotting confounding variables before presenting recommendations'
        ]
      },
      {
        title: 'MOD 05: Interactive BI Dashboards & AI-Assisted Business Intelligence',
        description: 'Weeks 24–29 (6 Weeks) • 44 Hours — Design self-service executive dashboards backed by star schemas, interactive slicers, AI-assisted SQL/DAX generation, and clear visual storytelling.',
        topics: [
          'Visual Design & Chart Choice: Matching bars, lines, scatter plots, and KPI cards to business questions',
          'Power BI Modeling & Intro DAX: Star-schema relationships, CALCULATE, and YoY growth measures',
          'Tableau Interactive Views: Calculated fields, parameters, filters, and drilldown actions',
          'AI-Assisted Analytics Workflows: Using LLM copilots safely for SQL validation, DAX debugging, and automated executive KPI narratives'
        ]
      },
      {
        title: 'MOD 06: Analytics Capstone & Entry-Level Certification Prep',
        description: 'Weeks 30–34 (5 Weeks) • 36 Hours — Complete an end-to-end SQL-to-Dashboard analytics capstone and build readiness for Microsoft PL-300.',
        topics: [
          'End-to-End Business Case: Live SQL extraction, Python cleaning, and interactive BI dashboard',
          'SQL Interview Drills: Timed practical query challenges modeled on US Junior Analyst screens',
          'Certification Review: Guided exam prep for Microsoft Power BI Data Analyst (PL-300)'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'US E-Commerce Finance & Margin Workbook',
        description: 'Automated Excel & Power Query workbook tracking gross margin, category profitability, and CAC/LTV KPIs.',
        tags: ['Excel', 'Power Query', 'PivotTables', 'KPI Math']
      },
      {
        title: 'SaaS Subscription Cohort & Retention SQL Audit',
        description: 'PostgreSQL CTE and cohort query audit diagnosing monthly churn drivers paired with automated Python EDA visuals.',
        tags: ['PostgreSQL', 'SQL CTEs', 'Python', 'Pandas']
      },
      {
        title: 'Executive Revenue & AI-Assisted Narrative BI Dashboard',
        description: 'Interactive multi-page Power BI & Tableau dashboard backed by star-schema modeling, DAX time intelligence, and verified AI-generated executive insight summaries.',
        tags: ['Power BI', 'Tableau', 'DAX', 'AI Analytics Copilot']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, basic-to-advanced progression starting with foundational computer operation sessions, and hands-on dataset labs.',
    mentorship_support: 'Live weekend mentor Q&A, analytical project feedback, SQL troubleshooting, and certification guidance.',
    assessment_approach: 'Hands-on SQL challenges, Python analytics notebooks, dashboard reviews, and capstone presentation.',
    career_pathways: JSON.stringify([
      'Junior Data Analyst', 'Business Intelligence Associate', 'Reporting Specialist', 'Operations Analyst'
    ]),
    placement_support_info: "Includes lifetime access to class recordings and study materials plus certification support. (For full job-readiness training including resume writing, LinkedIn/GitHub optimization, mock interviews, and profile marketing, choose our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • Lifetime Access',
    featured: 1,
    published: 1
  },
  {
    id: 'data-science-and-analytics-skill-to-scale',
    title: "Data Science & Business Analytics — Skill-to-Scale Program (12–15 Months)",
    category: 'Data Science',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'Complete basic-to-advanced Data Science & Business Analytics track with enterprise BI, predictive modeling, and full Career Transition Services for job seekers and career switchers.',
    full_overview: 'Tailored for career switchers and active job seekers, this 12–15 month Skill-to-Scale Program covers the entire spectrum of Data Science & Business Analytics—from foundational computer operation sessions and SQL/Python analytics to predictive modeling, executive BI systems, and end-to-end Career Transition Services including resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills, screening tests, and profile marketing support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers wanting a full basic-to-advanced Data Science & BI roadmap',
      'Professionals aiming to combine SQL, Python, Predictive Analytics & BI dashboards for analyst/scientist roles',
      'Candidates seeking structured resume, LinkedIn/GitHub, mock interview drills, and profile marketing support'
    ]),
    prerequisites: JSON.stringify([
      'No prior technical experience required — begins with foundational computer operation sessions',
      'Dedication to weekend live sessions, hands-on analytics projects, and structured career drills'
    ]),
    learning_objectives: JSON.stringify([
      'Progress from foundational computer operations to advanced SQL, Python analytics, and predictive modeling',
      'Design automated ETL/reporting workflows and multi-page enterprise BI dashboards',
      'Apply statistical hypothesis testing, forecasting, and regression/classification techniques to business cases',
      'Build a standout analytics portfolio on GitHub and earn industry certifications',
      'Ace analytics screening tests and case-study interviews via mock drills and career coaching'
    ]),
    skills_covered: JSON.stringify([
      'Advanced SQL & Window Functions', 'Dimensional Modeling & dbt', 'Experimentation & Causal Impact', 'Time-Series Forecasting & CLV', 'Enterprise Power BI (DAX) & Tableau', 'AI Text-to-SQL & NLQ Copilots', 'Cloud Data Warehouses', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'PostgreSQL / Snowflake / BigQuery', 'dbt', 'Python & SciPy / Prophet', 'Power BI (Advanced DAX)', 'Tableau (LOD)', 'OpenAI / LangChain Text-to-SQL', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01–03: Foundations: Computer Ops, Excel Modeling, Core SQL & Python Analytics',
        description: 'Months 1–4 (16 Weeks) • 115 Hours — Complete beginner ramp from Foundational Computer Operations through Excel automation, relational SQL joins, and Python Pandas analytics.',
        topics: [
          'Computer Ops & Excel BI: File hygiene, Power Query automation, financial/revenue KPI modeling',
          'Core SQL & Joins: Relational PostgreSQL queries, aggregations, CTEs, and cohort date math',
          'Python EDA Workflows: Pandas cleaning pipelines, SQL queries from Python, and exploratory charts'
        ]
      },
      {
        title: 'MOD 04: Advanced SQL, Window Functions & Analytics Engineering (dbt)',
        description: 'Months 5–6 (9 Weeks) • 68 Hours — Master senior analytical SQL and modern data-stack engineering with Kimball star schemas, dbt transformations, and cloud warehouses.',
        topics: [
          'Window Functions Mastery: ROW_NUMBER, RANK, LAG/LEAD, and rolling 7/30-day revenue calculations',
          'Dimensional Data Modeling: Kimball fact/dimension star schemas and SCD Type 2 history tables',
          'Analytics Engineering with dbt: Modular SQL models, schema YAML tests, and lineage documentation',
          'Cloud Warehouse Concepts: Columnar storage, partitioning, and query cost hygiene in Snowflake / BigQuery'
        ]
      },
      {
        title: 'MOD 05: Statistical Inference, Experimentation & Causal Impact',
        description: 'Months 7–8 (8 Weeks) • 60 Hours — Design rigorous product and marketing experiments with power sizing, statistical tests, variance reduction, and causal baselines.',
        topics: [
          'Experimental Design: Minimum Detectable Effect (MDE), power analysis, and peeking pitfalls',
          "Parametric & Non-Parametric Tests: Welch's t-test, Chi-Square, Mann-Whitney U, and CUPED variance reduction",
          'Product Funnel & Guardrails: Primary success metrics balanced against latency and churn guardrails',
          'Quasi-Experimental Basics: Difference-in-Differences (DiD) impact analysis for non-randomized rollouts'
        ]
      },
      {
        title: 'MOD 06: Business Forecasting, Segmentation & Churn Econometrics',
        description: 'Months 9–10 (8 Weeks) • 62 Hours — Build predictive commercial models for revenue forecasting, Customer Lifetime Value (CLV), retention survival, and pricing elasticity.',
        topics: [
          'Time-Series Forecasting: Trend/seasonality decomposition, ARIMA/SARIMAX, Prophet, and backtesting',
          'Customer Lifetime Value (CLV): Probabilistic CLV, cohort survival analysis, and RFM segmentation',
          'Pricing & Elasticity Basics: Modeling price sensitivity and promotional ROI safely'
        ]
      },
      {
        title: 'MOD 07: Enterprise BI Engineering & AI-Powered Analytics Automation',
        description: 'Months 11–12 (8 Weeks) • 60 Hours — Architect governed enterprise semantic layers with advanced DAX patterns, Row-Level Security, Tableau LOD calculations, and governed Text-to-SQL / LLM insight pipelines.',
        topics: [
          'Advanced DAX Modeling: Evaluation context, CALCULATE, iterators, and time-intelligence formulas',
          'Enterprise Governance: Row-Level Security (RLS), incremental refresh, and semantic layer optimization',
          'Advanced Tableau Design: FIXED/INCLUDE/EXCLUDE LOD expressions and dynamic parameter controls',
          'Applied AI in BI Operations: Building schema-aware Text-to-SQL query assistants, anomaly explainer prompts, and automated weekly briefing bots'
        ]
      },
      {
        title: 'MOD 08: Analytics Capstone, Vendor Certs & US Career Transition Services',
        description: 'Months 13–15 (9 Weeks) • 65 Hours — Deliver an enterprise dbt-to-BI capstone, complete PL-300/Tableau/SnowPro prep, and finish US Career Transition Services.',
        topics: [
          'Full-Stack Analytics Capstone: Cloud SQL/dbt warehouse → Python forecasting → executive BI readout',
          'Certification Prep Workshops: Exam drills for Microsoft PL-300, Tableau, and Snowflake SnowPro Core',
          'Career Transition Accelerator: Resume & cover letter writing, LinkedIn/GitHub optimization, SQL/case mock interviews & profile marketing'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Modern Data Stack Warehouse with dbt & Automated Quality Tests',
        description: 'Dimensional Kimball star-schema warehouse built in dbt with window-function marts, YAML freshness tests, and documentation lineage.',
        tags: ['dbt', 'SQL', 'Snowflake / PostgreSQL', 'Data Modeling']
      },
      {
        title: 'Growth Experimentation & Causal Funnel Audit',
        description: 'Statistical evaluation of onboarding funnels using power sizing, CUPED variance reduction, and Difference-in-Differences modeling.',
        tags: ['A/B Testing', 'SciPy', 'CUPED / DiD', 'Python']
      },
      {
        title: 'Multi-Region Revenue Forecasting & What-If Scenario Model',
        description: 'SARIMAX and Prophet backtested revenue forecasting pipeline feeding interactive executive scenario dashboards.',
        tags: ['Prophet', 'SARIMAX', 'Pandas', 'Power BI']
      },
      {
        title: 'Enterprise Customer 360, CLV & AI Text-to-SQL Intelligence Platform',
        description: 'End-to-end dbt-to-BI platform combining probabilistic CLV survival scoring, Advanced DAX time intelligence, RLS governance, and a natural-language SQL analytics assistant.',
        tags: ['CLV', 'Advanced DAX', 'Tableau / Power BI', 'AI Text-to-SQL']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, full basic-to-advanced technical curriculum starting with foundational computer operation sessions, backed by live projects, labs, and structured career transition services.',
    mentorship_support: 'Weekly technical mentorship, portfolio project reviews, and 1-on-1 career transition coaching including mock interviews, screening tests, and profile marketing.',
    assessment_approach: 'Real-world analytics capstones, timed SQL & Python screening simulations, and graded mock case interviews.',
    career_pathways: JSON.stringify([
      'Data Analyst', 'Senior Business Intelligence Analyst', 'Product / Growth Analyst', 'Junior Data Scientist'
    ]),
    placement_support_info: 'Includes Lifetime Access to recordings & study materials, Certification Support, and complete Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, and profile marketing support. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition Services • Lifetime Access',
    featured: 1,
    published: 1
  },

  // ============================================================================
  // 3. CYBERSECURITY & DEFENSIVE ENGINEERING (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'cybersecurity-fundamentals-learners',
    title: "Cybersecurity & Defensive Engineering — Learner's Program (6–9 Months)",
    category: 'Cybersecurity',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Learn practical network defense, OWASP web security, encryption, and incident response in live weekend sessions—from foundational computer operations to certification readiness.',
    full_overview: "Designed for beginners and IT/tech professionals, this 6–9 month Learner's Program provides hands-on Cybersecurity & Defensive Engineering training via live weekend classes (Saturday & Sunday, 1.5–2 hours per session). Beginning with foundational computer operation sessions, you explore networking protocols, packet inspection, web application defense, encryption, and log analysis—with lifetime access to recordings, transcripts, and certification support.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals looking to build practical cybersecurity defense skills',
      'IT staff and developers seeking hands-on network defense and OWASP security foundations',
      'Learners preparing for industry security certifications at a manageable weekend pace'
    ]),
    prerequisites: JSON.stringify([
      'No prior security or coding background required — starts with foundational computer operation sessions',
      'General interest in computer systems, networking, and digital safety'
    ]),
    learning_objectives: JSON.stringify([
      'Master foundational computer operations, OS administration, and safe virtual lab setup',
      'Inspect network traffic and spot suspicious scanning or unauthorized transfers',
      'Identify and remediate common web security flaws (OWASP Top 10)',
      'Implement strong authentication, password hashing, and TLS/encryption protections',
      'Analyze security logs, respond to incidents, and prepare for industry certifications'
    ]),
    skills_covered: JSON.stringify([
      'Foundational Computer Ops & Linux', 'Packet Forensics (Wireshark / Nmap)', 'OWASP Top 10 & LLM AppSec', 'PKI, TLS & Identity MFA', 'Log Analysis & AI-Assisted SIEM Triage', 'NIST Incident Lifecycle', 'CompTIA Security+ Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Linux Terminal', 'Wireshark & tcpdump', 'Nmap', 'Burp Suite Community & OWASP ZAP', 'OpenSSL', 'Wazuh / Splunk Intro', 'AI SOC Triage Copilots', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01: Foundational Computer Operations & Operating System Security Basics',
        description: 'Weeks 1–5 (5 Weeks) • 35 Hours — Zero-prerequisite start covering computer architecture basics, Linux/Windows user permissions, virtual lab setup, and defensive system hygiene.',
        topics: [
          'Computer Operations Essentials: Filesystems, processes, services, ports, and safe virtual machine lab setup',
          'Linux Terminal Essentials: Navigation, chmod/chown least-privilege permissions, users & sudo',
          'Windows & Active Directory Intro: Registry/services awareness, user groups, and Event Viewer basics',
          'Security Principles (CIA Triad): Confidentiality, Integrity, Availability, defense-in-depth, least privilege',
          'Hands-On Lab: Locked-down Linux lab account with SSH key-only access and UFW host firewall'
        ]
      },
      {
        title: 'MOD 02: Networking Foundations & Packet Traffic Inspection',
        description: 'Weeks 6–12 (7 Weeks) • 50 Hours — Inspect corporate network traffic and use Wireshark and Nmap to uncover unauthorized port scanning and data exfiltration.',
        topics: [
          'TCP/IP & DNS Mechanics: IP addressing, subnets, TCP 3-way handshake, DNS lookups, HTTP/HTTPS headers',
          'Packet Forensics with Wireshark: Display filters, following TCP streams, spotting plaintext creds & beacons',
          'Network Discovery & Attack Surface: Ethical Nmap auditing of open ports, services, and exposure',
          'Perimeter & Firewall Defense: Stateful firewalls, NAT, DMZ segmentation, and VPN tunnel basics',
          'Hands-On Lab: Multi-host PCAP investigation tracing brute-force logins and stolen file transfers'
        ]
      },
      {
        title: 'MOD 03: Web Application Vulnerabilities & OWASP Remediation',
        description: 'Weeks 13–18 (6 Weeks) • 44 Hours — Understand prevalent web vulnerabilities and engineer exact parameterized code fixes and HTTP security headers.',
        topics: [
          'Injection & Input Flaws: SQL Injection mechanics, parameterized queries, and command injection prevention',
          'Client-Side & Session Risks: Cross-Site Scripting (XSS), CSRF tokens, HttpOnly/SameSite cookies',
          'Broken Access Control (IDOR): Server-side authorization checks, SSRF basics, and API rate limiting',
          'Defensive Inspection Tools: Intercepting HTTP requests in Burp Suite Community & CSP/HSTS headers',
          'Hands-On Lab: Audit vulnerable demo portal in Burp Suite and submit verified OWASP Top 10 patches'
        ]
      },
      {
        title: 'MOD 04: Cryptography, Passwords & Identity Security',
        description: 'Weeks 19–23 (5 Weeks) • 36 Hours — Master modern password hashing, TLS certificate chains, symmetric/asymmetric cryptography, and multi-factor identity protection.',
        topics: [
          'Password & Hash Defense: Salting, bcrypt/Argon2 adaptive hashing vs. weak MD5/SHA1',
          'Symmetric & Asymmetric Crypto: AES-GCM encryption, RSA/ECC key pairs, and digital signatures',
          'PKI, SSL/TLS & Certificates: HTTPS handshakes, Certificate Authorities, inspecting certs with OpenSSL',
          'Authentication & MFA: Phishing-resistant MFA (FIDO2/WebAuthn), RBAC, and SSO/OAuth2 basics',
          'Hands-On Lab: Generate internal root CA & TLS certificate chain with OpenSSL and audit auth hashing'
        ]
      },
      {
        title: 'MOD 05: Log Analysis, Intro SIEM & AI-Assisted SOC Triage',
        description: 'Weeks 24–29 (6 Weeks) • 42 Hours — Step into Tier-1 SOC triage: parse authentication/server logs, inspect phishing headers, apply AI-assisted alert summarization, and execute NIST incident workflows.',
        topics: [
          'Security Telemetry & Logs: Parsing Linux auth.log, Nginx access logs, and Windows security events',
          'Intro to SIEM Alert Triage: Searching Wazuh/Splunk indexed logs, filtering false positives, IP correlation',
          'Phishing & Social Engineering: Email header inspection (SPF/DKIM/DMARC), AI-generated phishing detection, and attachment triage',
          'AI-Assisted Defense Workflows: Using private LLMs to summarize alert timelines and draft sanitized incident tickets safely (zero secret leakage)',
          'Hands-On Lab: Triage simulated phishing and credential compromise incident from raw telemetry logs'
        ]
      },
      {
        title: 'MOD 06: Defensive Security Capstone & CompTIA Security+ Readiness',
        description: 'Weeks 30–34 (5 Weeks) • 38 Hours — Synthesize packet, log, and web-defense skills into an audit capstone aligned directly to CompTIA Security+ (SY0-701).',
        topics: [
          'Full Audit & Forensics Capstone: Network PCAP trace + web audit remediation report + executive summary',
          'GRC & Risk Fundamentals: NIST CSF 2.0 overview, SOC 2 / HIPAA awareness, CVSS scoring',
          'Security+ Exam Readiness: Timed scenario drills across Threats, Architecture, Operations & Governance',
          'Hands-On Lab: Timed Security+ simulation & sanitized Blue-Team investigation portfolio on GitHub'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Linux Host Hardening & Attack-Surface Baseline',
        description: 'SSH key-only hardening, least-privilege permissions, UFW firewall policy, and automated before/after Nmap exposure verification.',
        tags: ['Linux', 'SSH', 'UFW', 'Nmap']
      },
      {
        title: 'PCAP Network Intrusion Investigation Report',
        description: 'Deep packet forensic timeline tracing unauthorized port scanning, cleartext leaks, and lateral movement inside recorded traffic.',
        tags: ['Wireshark', 'tcpdump', 'OpenSSL', 'Forensics']
      },
      {
        title: 'Web Application Vulnerability Audit & Patch Guide',
        description: 'Hands-on audit identifying SQLi, XSS, and weak session headers in a test application with verified remediation code.',
        tags: ['Burp Suite', 'OWASP ZAP', 'AppSec', 'Remediation']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, structured basic-to-advanced labs starting with foundational computer operation sessions.',
    mentorship_support: 'Live security mentor office hours, guided virtual lab walkthroughs, and certification exam support.',
    assessment_approach: 'Hands-on defense lab exercises, packet analysis reports, and practical security assessments.',
    career_pathways: JSON.stringify([
      'Junior Security Associate', 'IT Security Support Specialist', 'SOC Support Trainee', 'Security Certification Candidate'
    ]),
    placement_support_info: "Includes lifetime access to class recordings and study materials plus certification support. (Need complete Career Transition Services—resume writing, LinkedIn/GitHub optimization, mock interviews, screening tests, and profile marketing? Choose our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • Lifetime Access',
    featured: 1,
    published: 1
  },
  {
    id: 'cybersecurity-fundamentals-skill-to-scale',
    title: "Cybersecurity & Defensive Engineering — Skill-to-Scale Program (12–15 Months)",
    category: 'Cybersecurity',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'End-to-end defensive cybersecurity roadmap—covering SOC operations, threat hunting, cloud security labs, certification support, and full Career Transition Services.',
    full_overview: 'Designed for career switchers and job seekers targeting cybersecurity roles, this 12–15 month Skill-to-Scale Program pairs a full basic-to-advanced defensive engineering curriculum with complete Career Transition Services. Starting with foundational computer operation sessions in live weekend classes (Saturday & Sunday, 1.5–2 hours/session), you advance through network forensics, SIEM monitoring, vulnerability remediation, cloud security, and job-readiness services including resume & cover letter writing, LinkedIn & GitHub optimization, mock interview drills, screening tests, and profile marketing support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers targeting SOC Analyst, Security Analyst, or Defensive Engineering roles',
      'Learners starting from foundational computer operations seeking a complete technical + career roadmap',
      'Candidates wanting resume writing, LinkedIn/GitHub optimization, mock interview drills, and profile marketing'
    ]),
    prerequisites: JSON.stringify([
      'No prior cybersecurity experience required — starts with foundational computer operation sessions',
      'Commitment to weekend live classes, blue-team labs, and mock technical drills'
    ]),
    learning_objectives: JSON.stringify([
      'Progress from foundational computer operations and Linux hardening to enterprise network & SOC defense',
      'Conduct vulnerability assessments, packet forensics, and web application remediation',
      'Operate SIEM dashboards, write detection rules, and lead structured incident response playbooks',
      'Secure cloud workloads, IAM policies, and containerized services',
      'Excel in security interviews, technical screening tests, and profile branding'
    ]),
    skills_covered: JSON.stringify([
      'Linux Hardening & Packet Forensics', 'Zero-Trust Auth & OWASP API Security', 'SIEM & Sigma Detection Engineering', 'MITRE ATT&CK Threat Hunting', 'AI-Driven SOC Automation & LLM Security', 'Cloud IAM & Container Security (Trivy / Prowler)', 'CySA+ / BTL1 Prep', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Linux & Wireshark / Nmap', 'Burp Suite & Semgrep / Trivy', 'Splunk / Wazuh / Elastic SIEM & Sigma', 'MITRE ATT&CK Navigator & YARA', 'AI Security Copilots & OWASP LLM Top 10', 'AWS CloudTrail / IAM & Prowler', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01–03: Foundations: Computer Ops, Linux Hardening, Forensics & AppSec Core',
        description: 'Months 1–4 (16 Weeks) • 115 Hours — Complete beginner ramp starting with Foundational Computer Operations, Linux administration, Wireshark/Nmap packet forensics, and OWASP Top 10 remediation.',
        topics: [
          'Computer Ops & Linux Hardening: System filesystems, auditd logging, SSH/firewall lockdowns, Bash scripting',
          'Network Protocol Forensics: TCP/UDP/DNS analysis, Wireshark & tcpdump filtering, suspicious C2 beaconing',
          'AppSec & TLS Foundations: SQLi/XSS/IDOR remediation, OpenSSL PKI, bcrypt/Argon2 auth controls'
        ]
      },
      {
        title: 'MOD 04: Advanced Identity, Zero-Trust Auth & API Security Engineering',
        description: 'Months 5–6 (8 Weeks) • 60 Hours — Defend modern cloud-native APIs and enterprise single-sign-on flows against token abuse, privilege escalation, and BOLA.',
        topics: [
          'Modern Auth Protocols: OAuth 2.0, OpenID Connect (OIDC), JWT validation pitfalls, and SAML security',
          'OWASP API Security Top 10: Broken Object Level Authorization (BOLA), mass assignment, SSRF, schema checks',
          'Automated Security Gates: SAST (Semgrep), Trivy dependency/CVE scanning, and secret-leak checks in GitHub CI'
        ]
      },
      {
        title: 'MOD 05: SOC Operations, SIEM Engineering & Detection Rules',
        description: 'Months 7–9 (10 Weeks) • 75 Hours — Operate enterprise SIEM stacks (Splunk / Wazuh / Elastic): ingest telemetry, tune alerts, and author Sigma detection rules.',
        topics: [
          'Telemetry Ingestion: Sysmon Windows telemetry, Linux auditd, Zeek network metadata, and log normalization',
          'SIEM Querying & Dashboards: SPL / KQL search syntax, correlation alerts, visualizing brute-force & lateral movement',
          'Detection-as-Code (Sigma): Authoring vendor-agnostic Sigma rules, reducing false positives & alert enrichment'
        ]
      },
      {
        title: 'MOD 06: MITRE ATT&CK Threat Hunting, Incident Response & AI SecOps',
        description: 'Months 10–11 (9 Weeks) • 68 Hours — Move from reactive alert triage to hypothesis-driven threat hunting mapped across MITRE ATT&CK, augmented with AI-assisted SOC playbooks and OWASP LLM defense.',
        topics: [
          'MITRE ATT&CK Mapping: Persistence, credential dumping, lateral movement, and C2 TTP analysis',
          'Threat Hunting Playbooks: Hypothesis formulation, process-tree inspection (LOLBins), and memory triage basics',
          'AI-Augmented SecOps & OWASP LLM Top 10: Automating alert enrichment & IOC extraction with LLMs while defending AI apps against prompt injection and data exfiltration',
          'Containment & Post-Incident Review: Host isolation, artifact preservation, root-cause timelines & executive briefs'
        ]
      },
      {
        title: 'MOD 07: Cloud Security Posture, Container Defense & IAM Governance',
        description: 'Months 12–13 (8 Weeks) • 62 Hours — Secure AWS/Cloud workloads, IAM roles, S3 policies, and Kubernetes/Docker containers against modern cloud misconfigurations.',
        topics: [
          'Cloud IAM Hardening: Least-privilege JSON policies, cross-account roles, preventing privilege escalation',
          'Cloud Telemetry & Posture (CSPM): AWS CloudTrail auditing, VPC Flow Logs, GuardDuty & Prowler/ScoutSuite scans',
          'Container & Secret Security: Scanning images for CVEs (Trivy), non-root containers, KMS & secrets vaults'
        ]
      },
      {
        title: 'MOD 08: Blue-Team Capstone, CySA+ / BTL1 Prep & Career Transition',
        description: 'Months 14–15 (9 Weeks) • 60 Hours — Deliver an end-to-end SOC + Cloud Defense capstone, prepare for CompTIA CySA+ / BTL1 credentials, and complete US Career Transition Services.',
        topics: [
          'SOC & Cloud Defense Capstone: Multi-stage attack simulation → SIEM Sigma detections → cloud audit → executive briefing',
          'Advanced Cert Prep: Exam scenario drills for CompTIA CySA+ (CS0-003) and Security Blue Team Level 1 (BTL1)',
          'US Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub portfolio polish, live SOC triage mock interviews & profile marketing'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Zero-Trust API & Automated DevSecOps Scanner Suite',
        description: 'Secured REST API implementing OAuth2/JWT hardening and BOLA authorization checks paired with Semgrep SAST and Trivy CI gates.',
        tags: ['Burp Suite', 'Semgrep', 'Trivy', 'GitHub Actions']
      },
      {
        title: 'Enterprise SIEM Telemetry & Custom Sigma Rule Pack',
        description: 'Wazuh/Elastic SIEM ingestion pipeline monitoring Linux/Windows endpoints with 5 custom low-noise Sigma detection rules.',
        tags: ['Wazuh / Elastic SIEM', 'Sysmon', 'Sigma', 'SOC']
      },
      {
        title: 'MITRE ATT&CK Threat Hunt & AI SOC Triage Assistant',
        description: 'Full investigation tracing initial phishing payload, credential access, and C2 traffic mapped to ATT&CK Navigator with automated LLM IOC summary reports.',
        tags: ['Wireshark', 'SIEM', 'MITRE ATT&CK', 'AI SecOps']
      },
      {
        title: 'Cloud IAM & Container Security Posture Audit Platform',
        description: 'Capstone auditing CloudTrail logs, IAM least-privilege JSON policies, S3 rules, and Docker image CVEs with automated remediation.',
        tags: ['AWS CloudTrail', 'IAM', 'Prowler', 'Trivy']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, full basic-to-advanced defensive engineering labs starting with foundational computer operation sessions, plus career transition coaching.',
    mentorship_support: 'Practitioner-led lab reviews, blue-team incident coaching, and dedicated career transition mentors for resume, LinkedIn/GitHub, mock interview drills, screening tests, and profile marketing.',
    assessment_approach: 'Simulated SOC incident investigations, security audit portfolios, timed screening tests, and scenario-based mock interviews.',
    career_pathways: JSON.stringify([
      'SOC Analyst (Tier 1 / Tier 2)', 'Cybersecurity Analyst', 'Junior Security Engineer', 'Application Security Associate'
    ]),
    placement_support_info: 'Includes Lifetime Access to recordings & study materials, Certification Support, and complete Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, and profile marketing support. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition Services • Lifetime Access',
    featured: 1,
    published: 1
  },

  // ============================================================================
  // 4. CLOUD COMPUTING & DEVOPS ENGINEERING (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'cloud-computing-and-devops-learners',
    title: "Cloud Computing & DevOps Engineering — Learner's Program (6–9 Months)",
    category: 'Cloud Computing and DevOps',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Master Linux, Docker containers, CI/CD pipelines, and cloud infrastructure on weekends—starting from foundational computer operations with lifetime access and certification support.',
    full_overview: "Built for beginners and working IT professionals, this 6–9 month Learner's Program teaches practical Cloud Computing & DevOps Engineering in live weekend classes (Saturday & Sunday, 1.5–2 hours per session). Beginning with foundational computer operation sessions, you master Linux essentials, Docker containers, GitHub Actions CI/CD, and cloud virtual infrastructure—supported by recordings, transcripts, lifetime access, and certification readiness.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals wanting practical Cloud & DevOps skills on a weekend schedule',
      'IT support professionals transitioning into cloud infrastructure and container deployments',
      'Learners targeting industry Cloud & DevOps certifications with hands-on lab mastery'
    ]),
    prerequisites: JSON.stringify([
      'No prior cloud or DevOps experience needed — begins with foundational computer operation sessions',
      'Curiosity about servers, automation, and cloud architecture'
    ]),
    learning_objectives: JSON.stringify([
      'Build comfort from foundational computer operations to confident Linux terminal usage',
      'Package applications into portable Docker containers and run multi-service stacks',
      'Set up automated testing and release pipelines with GitHub Actions',
      'Configure cloud virtual servers, firewalls, SSL domains, and Terraform basics',
      'Monitor system health and prepare for entry-level Cloud & DevOps certifications'
    ]),
    skills_covered: JSON.stringify([
      'Foundational Computer Ops & Linux', 'Docker & Compose Containers', 'GitHub Actions CI/CD', 'AWS Cloud & VPC Networking', 'Terraform IaC Intro', 'AIOps Log Triage & Health Monitoring', 'AWS CLF-C02 Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Linux CLI & Bash', 'Docker & Docker Compose', 'GitHub Actions', 'AWS (EC2/VPC/S3/IAM)', 'Terraform Basics', 'Nginx & OpenSSL', 'Prometheus / Grafana & AI Ops Tools'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01: Foundational Computer Operations & Linux System Essentials',
        description: 'Weeks 1–5 (5 Weeks) • 36 Hours — Zero-prerequisite ramp covering computer architecture fundamentals, terminal fluency, Linux administration, and SSH server access.',
        topics: [
          'Computer Operations Essentials: OS processes, memory, storage paths, IP/DNS basics, local vs. cloud servers',
          'Linux Command Line Mastery: Filesystem navigation, grep/awk/sed pipelines, systemd services, journalctl logs',
          'Permissions & Remote Access: Users, groups, chmod/chown, generating Ed25519 SSH keys safely',
          'Bash Scripting Basics: Variables, loops, cron scheduled backups, exit codes for automation'
        ]
      },
      {
        title: 'MOD 02: Containerization Mastery with Docker & Compose',
        description: 'Weeks 6–11 (6 Weeks) • 44 Hours — Package applications cleanly into lightweight, portable Docker containers and multi-service Compose stacks.',
        topics: [
          'Containers vs. Virtual Machines: Namespaces, cgroups, image layers, and registries (Docker Hub / GHCR)',
          'Production Dockerfiles: FROM, COPY, RUN layer caching, and multi-stage builds shrinking image sizes',
          'Networking & Storage: Bridge networks, port mapping, bind mounts vs. persistent Docker volumes',
          'Multi-Container Stacks: Orchestrating app + PostgreSQL database + reverse proxy via docker compose.yml'
        ]
      },
      {
        title: 'MOD 03: Version Control Workflows & Automated CI/CD (GitHub Actions)',
        description: 'Weeks 12–17 (6 Weeks) • 44 Hours — Automate software testing, container image builds, and continuous server releases whenever engineers merge code.',
        topics: [
          'Collaborative Git Flows: Feature branches, pull requests, semantic tags, resolving merge conflicts',
          'GitHub Actions Pipelines: YAML workflows, triggers, matrix jobs, and GitHub Secrets management',
          'Continuous Integration: Automated linting, unit testing, and pushing tagged Docker images on merge',
          'Continuous Deployment: Automated deployments over SSH/registries with fast rollback tags'
        ]
      },
      {
        title: 'MOD 04: AWS Cloud Infrastructure, Networking & Intro Terraform',
        description: 'Weeks 18–24 (7 Weeks) • 52 Hours — Launch, network, and automate core AWS cloud environments using architectural fundamentals and declarative Terraform HCL.',
        topics: [
          'AWS Core Services: EC2 compute, S3 object storage, RDS managed databases, IAM roles & policies',
          'Cloud Networking (VPC): Public vs. private subnets, Internet Gateways, Route Tables, Security Groups',
          "Reverse Proxy & HTTPS: Nginx reverse proxy routing and automated Let's Encrypt SSL TLS",
          'Terraform Intro (IaC): Defining cloud VMs, security groups, and S3 buckets declaratively in HCL'
        ]
      },
      {
        title: 'MOD 05: Server Health Monitoring, Logging & AI-Assisted Incident Triage',
        description: 'Weeks 25–29 (5 Weeks) • 36 Hours — Maintain 24/7 uptime by collecting metrics, inspecting container logs, using AI copilots for root-cause diagnostics, and executing safe rollbacks.',
        topics: [
          'System & Container Telemetry: Tracking CPU, memory, disk I/O, HTTP 5xx rates, and docker logs',
          'Uptime & Alerting Basics: Healthcheck endpoints (/healthz), uptime monitors, Slack/email alerts',
          'AI-Assisted DevOps & Root-Cause Triage: Leveraging LLM assistants to summarize error spikes, generate Terraform/Dockerfile fixes cleanly, and draft incident runbooks'
        ]
      },
      {
        title: 'MOD 06: Cloud Capstone & AWS Cloud Practitioner Readiness',
        description: 'Weeks 30–34 (5 Weeks) • 38 Hours — Complete a full CI/CD-to-Cloud capstone deployment and prepare for AWS Certified Cloud Practitioner (CLF-C02).',
        topics: [
          'End-to-End Cloud Capstone: Terraform-provisioned VM + Nginx HTTPS + GitHub Actions CI/CD + health dashboard',
          'Cloud Economics & FinOps: Right-sizing compute instances, S3 lifecycle tiers, and billing alarms',
          'Certification Prep Drills: Exam scenarios for AWS Certified Cloud Practitioner (CLF-C02) & Linux Essentials'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Automated Linux Server Maintenance & Backup Toolkit',
        description: 'Bash automation utility configuring host hygiene, disk-threshold alerts, and cron-scheduled encrypted backups on Linux VMs.',
        tags: ['Linux', 'Bash', 'Cron', 'SSH']
      },
      {
        title: 'Multi-Stage Dockerized App + Automated GitHub Actions Pipeline',
        description: 'Slim multi-stage containerized web + PostgreSQL application automatically built, tested, and published to GHCR on PR merge.',
        tags: ['Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD']
      },
      {
        title: 'Terraform-Provisioned Secure HTTPS Cloud Deployment',
        description: 'AWS cloud VM and security group declared cleanly in Terraform serving a containerized app behind Nginx TLS with uptime checks.',
        tags: ['Terraform', 'AWS', 'Nginx TLS', 'Monitoring']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, structured basic-to-advanced labs starting with foundational computer operation sessions.',
    mentorship_support: 'Weekly cloud mentor hours, live pipeline debugging, infrastructure troubleshooting, and certification exam support.',
    assessment_approach: 'Hands-on Linux & Docker labs, CI/CD deployment checks, and capstone cloud setup.',
    career_pathways: JSON.stringify([
      'Cloud Support Associate', 'Junior DevOps Trainee', 'Linux Operations Specialist', 'Cloud Certification Candidate'
    ]),
    placement_support_info: "Includes lifetime access to class recordings and study materials plus certification support. (Want full Career Transition Services including resume writing, LinkedIn/GitHub optimization, mock interviews, screening tests, and profile marketing? Choose our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • Lifetime Access',
    featured: 1,
    published: 1
  },
  {
    id: 'cloud-computing-and-devops-skill-to-scale',
    title: "Cloud Computing & DevOps Engineering — Skill-to-Scale Program (12–15 Months)",
    category: 'Cloud Computing and DevOps',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'Comprehensive Cloud & DevOps engineering track—covering Kubernetes, Terraform, multi-cloud architecture, certification support, and full Career Transition Services.',
    full_overview: 'Built for career switchers and job seekers aiming for Cloud Engineer, DevOps, or SRE positions, this 12–15 month Skill-to-Scale Program combines basic-to-advanced cloud automation with full Career Transition Services. Starting with foundational computer operation sessions in live weekend classes (Saturday & Sunday, 1.5–2 hours/session), you progress through Linux, Docker, Kubernetes orchestration, Terraform IaC, AWS/Cloud architecture, and observability—plus resume & cover letter writing, LinkedIn & GitHub optimization, mock interview drills, screening tests, and profile marketing support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers targeting DevOps Engineer, Cloud Engineer, or SRE roles',
      'Learners starting with foundational computer operations who want an end-to-end technical + career track',
      'Candidates seeking structured resume, LinkedIn/GitHub, mock interview drills, and profile marketing support'
    ]),
    prerequisites: JSON.stringify([
      'No prior cloud or scripting background required — begins with foundational computer operation sessions',
      'Dedication to weekend live workshops, cloud infrastructure labs, and interview drills'
    ]),
    learning_objectives: JSON.stringify([
      'Progress from foundational computer operations and Linux networking to production cloud architecture',
      'Orchestrate scalable microservices using Docker and Kubernetes clusters',
      'Provision repeatable multi-tier cloud infrastructure using Terraform Infrastructure as Code',
      'Implement full observability stacks (Prometheus, Grafana, structured logging) and zero-downtime CI/CD',
      'Clear technical DevOps screening tests, architecture whiteboards, and hiring interviews'
    ]),
    skills_covered: JSON.stringify([
      'Linux & Docker CI/CD Core', 'Multi-AZ AWS & Modular Terraform', 'Kubernetes & Helm Orchestration', 'ArgoCD GitOps & DevSecOps', 'SRE Observability & AIOps Incident Copilots', 'AWS SAA-C03 & CKA Prep', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Linux, Bash & Python', 'Docker & GitHub Actions (OIDC)', 'AWS (VPC/ALB/RDS/IAM)', 'Terraform', 'Kubernetes & Helm', 'ArgoCD, Trivy & Checkov', 'Prometheus, Grafana, Loki & AIOps'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01–03: Foundations: Computer Ops, Linux Systems, Docker & CI/CD Core',
        description: 'Months 1–4 (16 Weeks) • 115 Hours — Complete beginner ramp from Foundational Computer Operations through Linux administration, Bash/Python ops automation, multi-stage Docker builds, and GitHub Actions CI.',
        topics: [
          'Computer Ops & Linux Admin: Processes, systemd, networking CLI (ss, dig, curl), Bash & Python ops scripting',
          'Production Containers: Multi-stage Dockerfiles, Compose stacks, non-root container hardening',
          'CI/CD Pipelines: Automated test gates, container builds, semantic versioning via GitHub Actions'
        ]
      },
      {
        title: 'MOD 04: AWS Production Cloud Architecture & Modular Terraform (IaC)',
        description: 'Months 5–7 (10 Weeks) • 76 Hours — Architect fault-tolerant multi-AZ AWS networks and manage them declaratively with reusable Terraform modules and remote state.',
        topics: [
          'Multi-AZ AWS Architecture: VPC design, NAT Gateways, Application Load Balancers (ALB), Auto Scaling, RDS Multi-AZ',
          'IAM & Secrets Management: Least-privilege IAM roles, OIDC keyless GitHub-to-AWS auth, AWS Secrets Manager',
          'Production Terraform: Remote S3 state locking, reusable modules, workspaces (dev/staging/prod), plan/apply CI',
          'AWS SAA-C03 Alignment: Well-Architected Framework pillars (reliability, security, performance, cost)'
        ]
      },
      {
        title: 'MOD 05: Kubernetes Container Orchestration & Helm Packaging',
        description: 'Months 8–10 (10 Weeks) • 76 Hours — Master Kubernetes orchestration: workloads, service networking, auto-scaling, persistent storage, and parameterized Helm charts.',
        topics: [
          'Kubernetes Core Architecture: Control plane vs. worker nodes, Pods, ReplicaSets, Deployments, rolling updates',
          'Traffic, Config & Storage: Services (ClusterIP/NodePort/LB), Ingress controllers, ConfigMaps, Secrets, PVCs',
          'Resilience & Auto-Scaling: Liveness/readiness probes, ResourceRequests/Limits, HorizontalPodAutoscaler (HPA)',
          'Helm & Managed K8s: Parameterized Helm charts and EKS/GKE production cluster design'
        ]
      },
      {
        title: 'MOD 06: GitOps Delivery, Progressive Rollouts & DevSecOps',
        description: 'Months 11–12 (7 Weeks) • 55 Hours — Adopt declarative GitOps pipelines where Git drives cluster deployments, paired with progressive rollouts and supply-chain security.',
        topics: [
          'GitOps with ArgoCD: Pull-based continuous sync, drift detection, and instant Git-revert rollbacks',
          'Progressive Delivery: Blue-Green & Canary deployment strategies minimizing production blast radius',
          'Supply Chain Security: Container CVE scanning (Trivy) and IaC policy linting (tfsec/Checkov) in CI'
        ]
      },
      {
        title: 'MOD 07: SRE Observability & AIOps — Prometheus, Grafana, Logs & AI Incident Copilots',
        description: 'Months 13 (5 Weeks) • 45 Hours — Engineer full-stack observability across metrics, logs, and traces while building AIOps automated root-cause summarizers and Site Reliability Engineering (SRE) SLOs.',
        topics: [
          'Metrics & Alerting: Prometheus scraping, PromQL queries, and Alertmanager routing rules',
          'Dashboards & Logs: Grafana Golden Signals dashboards (Latency, Traffic, Errors, Saturation) & Loki logs',
          'AIOps & Automated Runbooks: Wiring LLM diagnostics webhooks to summarize Kubernetes pod crashes, Terraform diffs, and PagerDuty/Slack alert threads'
        ]
      },
      {
        title: 'MOD 08: Cloud/DevOps Capstone, CKA/SAA-C03 Prep & Career Transition',
        description: 'Months 14–15 (9 Weeks) • 78 Hours — Build a flagship Terraform + Kubernetes + Observability capstone, prepare for AWS SAA-C03 & CKA, and complete US Career Transition Services.',
        topics: [
          'Production DevOps Capstone: Terraform multi-tier infra → GitOps K8s deploy → Prometheus/Grafana → outage drill',
          'Certification Prep Workshops: Timed kubectl drills (CKA) & architecture scenarios (AWS SAA-C03 / Terraform)',
          'US Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub showcase, live architecture mock interviews & profile marketing'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Multi-AZ AWS Infrastructure Platform via Modular Terraform',
        description: 'Reusable Terraform modules provisioning private/public VPC subnets, ALB, Auto Scaling compute, S3 remote state, and GitHub OIDC auth.',
        tags: ['Terraform', 'AWS Multi-AZ', 'GitHub OIDC', 'IaC']
      },
      {
        title: 'Kubernetes Microservices Cluster with Custom Helm & HPA',
        description: 'Containerized API + Redis/PostgreSQL microservices deployed via custom Helm charts with Ingress TLS and HPA autoscaling.',
        tags: ['Kubernetes', 'Helm', 'NGINX Ingress', 'HPA']
      },
      {
        title: 'Automated ArgoCD GitOps Pipeline with DevSecOps Gates',
        description: 'Git-triggered CI pipeline running Trivy CVE and Checkov IaC scans before ArgoCD auto-syncs declarative manifests.',
        tags: ['ArgoCD', 'GitHub Actions', 'Trivy', 'Checkov']
      },
      {
        title: 'Full-Observability Cloud & AIOps SRE Production Platform',
        description: 'Capstone uniting Terraform infrastructure, Kubernetes microservices, Prometheus/Grafana Golden Signals dashboards, and an AI incident triage bot.',
        tags: ['Prometheus', 'Grafana', 'Kubernetes', 'AIOps']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, full basic-to-advanced cloud & DevOps labs starting with foundational computer operation sessions, plus career transition coaching.',
    mentorship_support: 'Weekly DevOps lab reviews, live architecture troubleshooting, and dedicated career coaches for resume crafting, LinkedIn/GitHub branding, mock interview drills, screening tests, and profile marketing.',
    assessment_approach: 'Automated infrastructure provisioning labs, Kubernetes deployment capstones, timed technical screening tests, and mock system-design interviews.',
    career_pathways: JSON.stringify([
      'Cloud Engineer', 'DevOps Engineer', 'Site Reliability Associate (SRE)', 'Infrastructure Automation Engineer'
    ]),
    placement_support_info: 'Includes Lifetime Access to recordings & study materials, Certification Support, and complete Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, and profile marketing support. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition Services • Lifetime Access',
    featured: 1,
    published: 1
  },

  // ============================================================================
  // 5. APPLIED AI ENGINEER (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'applied-ai-engineer-learners',
    title: "Applied AI Engineer — Learner's Program (6–9 Months)",
    category: 'Applied AI Engineer',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Build real-world LLM applications, RAG knowledge assistants, tool-using agents, and AI APIs on weekends—starting from foundational computer operations to live labs and certification support.',
    full_overview: "Designed for beginners and working tech professionals, this 6–9 month Applied AI Engineer Learner's Program focuses on hands-on generative AI and LLM software building via live weekend classes (Saturday & Sunday, 1.5–2 hours per session). Beginning with foundational computer operation sessions, you progress through Python & FastAPI integration, structured prompting, Retrieval-Augmented Generation (RAG), vector databases, and workflow AI agents—backed by recordings, transcripts, lifetime access, and certification support.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals looking to build practical Generative AI & LLM applications',
      'Learners starting from foundational computer operation sessions progressing into Applied AI engineering',
      'Professionals aiming to earn industry AI certifications at a manageable weekend pace'
    ]),
    prerequisites: JSON.stringify([
      'No prior AI or coding background required — starts with foundational computer operation sessions',
      'Curiosity about modern AI apps, chatbots, automation workflows, and APIs'
    ]),
    learning_objectives: JSON.stringify([
      'Build solid digital & terminal fluency starting from foundational computer operation sessions',
      'Call modern LLM APIs reliably with structured JSON outputs and Python FastAPI services',
      'Construct Retrieval-Augmented Generation (RAG) assistants connected to private PDFs & docs',
      'Build tool-calling AI agents that automate repetitive tasks safely',
      'Earn industry certifications with guided prep and lifetime access to class recordings'
    ]),
    skills_covered: JSON.stringify([
      'Foundational Computer Ops & FastAPI', 'Structured Prompts & Tool Calling', 'RAG & Vector Search (pgvector / Qdrant)', 'Single-Flow AI Agents & SSE', 'Golden Eval Sets & Guardrails', 'Docker Compose Packaging', 'AIF-C01 / AI-900 Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'FastAPI & Pydantic', 'Gemini / OpenAI APIs', 'pgvector / Qdrant', 'PyMuPDF & Streamlit / Gradio', 'pytest & Docker Compose', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01: Foundational Computer Operations & Python API Launchpad',
        description: 'Weeks 1–5 (5 Weeks) • 35 Hours — Zero-prerequisite start covering computer operations, terminal workflows, .env API secrets hygiene, GitHub, and Python FastAPI.',
        topics: [
          'Computer Operations & API Safety: OS file workflows, .env credential hygiene, and JSON data formats',
          'Python Fundamentals: Functions, dictionaries, try/except error handling, HTTP requests with httpx',
          'FastAPI Quickstart: Clean REST endpoints, Pydantic validation models, interactive Swagger UI',
          'Git & GitHub Discipline: Clean repositories, .gitignore safeguards, and clear AI documentation'
        ]
      },
      {
        title: 'MOD 02: Foundation Model APIs, Prompt & Context Engineering',
        description: 'Weeks 6–11 (6 Weeks) • 44 Hours — Move beyond casual chat prompts to deterministic engineering: system instructions, strict JSON schemas, and validated tool calling.',
        topics: [
          'LLM Mechanics for Builders: Tokens, context windows, temperature, latency vs. cost tradeoffs',
          'Structured Prompt Engineering: System vs. developer vs. user roles, few-shot rubrics, chain-of-thought clarity',
          'Guaranteed JSON Schemas: Enforcing Pydantic response contracts so downstream software never crashes',
          'Function / Tool Calling: Allowing LLMs to invoke validated Python lookup and triage functions safely'
        ]
      },
      {
        title: 'MOD 03: Retrieval-Augmented Generation (RAG) & Vector Search',
        description: 'Weeks 12–18 (7 Weeks) • 52 Hours — Eliminate hallucinations by indexing private PDFs, policies, and handbooks into vector databases for citation-backed answers.',
        topics: [
          'Document Ingestion & Chunking: Parsing PDF/Markdown/HTML cleanly, chunk sizing, overlap & metadata preservation',
          'Embeddings & Vector Databases: Semantic vector representations; storing & querying in pgvector / Qdrant',
          'Grounded Generation: Instructing models to answer solely from retrieved chunks with explicit source citations',
          "Handling Unanswerable Queries: Returning reliable 'Not found in docs' fallbacks instead of guessing"
        ]
      },
      {
        title: 'MOD 04: Single-Flow AI Agents & Interactive User Interfaces',
        description: 'Weeks 19–24 (6 Weeks) • 44 Hours — Build practical multi-step AI workflows combining knowledge lookup tools, conversation memory, and streaming web demos.',
        topics: [
          'Agentic Workflow Patterns: Conditional routing, bounded tool-use loops, and max-step safeguards',
          'Conversational Memory Basics: Session history windows and summarizing multi-turn context cleanly',
          'Streaming & Frontend Demos: Server-Sent Events (SSE) token streaming and interactive Streamlit/Gradio UIs'
        ]
      },
      {
        title: 'MOD 05: Quality Testing, Safety Basics & Docker Packaging',
        description: 'Weeks 25–29 (5 Weeks) • 35 Hours — Ensure AI applications behave reliably and safely via golden evaluation suites, cost logging, and Docker containers.',
        topics: [
          'Golden Evaluation Sets: Automated pytest scoring across 30+ real Q&A scenarios before changing prompts',
          'Basic Guardrails & Cost Control: Prompt-injection detection, PII redaction basics, token usage logging',
          'Docker Packaging: Containerizing FastAPI AI backends with vector databases via Docker Compose'
        ]
      },
      {
        title: 'MOD 06: Applied AI Capstone & Entry-Level AI Certification Prep',
        description: 'Weeks 30–34 (5 Weeks) • 36 Hours — Ship a live documented Applied AI capstone and build domain readiness for AWS AIF-C01 & Azure AI-900.',
        topics: [
          'End-to-End Applied AI Capstone: Ingestion pipeline + grounded RAG + tool agent + streaming UI + golden tests',
          'Certification Prep Drills: Guided review for AWS Certified AI Practitioner (AIF-C01) & Azure AI-900'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Structured JSON Customer Support Triage API',
        description: 'FastAPI service transforming unstructured customer emails into strict Pydantic JSON routing payloads with fallback handling.',
        tags: ['Python 3.12', 'FastAPI', 'Pydantic', 'LLM Tool Calling']
      },
      {
        title: 'Citation-Grounded Enterprise Handbook RAG Assistant',
        description: 'PDF ingestion & vector search assistant indexing company handbooks and returning accurate answers with verified page citations.',
        tags: ['pgvector / Qdrant', 'Embeddings', 'RAG', 'FastAPI']
      },
      {
        title: 'Containerized Tool-Using AI Research Copilot',
        description: 'Dockerized streaming AI agent combining knowledge retrieval, structured lookup tools, and an interactive Streamlit web interface.',
        tags: ['FastAPI SSE', 'Docker Compose', 'Streamlit', 'AI Agents']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, structured basic-to-advanced labs starting with foundational computer operation sessions.',
    mentorship_support: 'Live weekend mentor guidance, AI workflow debugging, code reviews, and certification exam support.',
    assessment_approach: 'Hands-on AI app checkpoints, RAG accuracy evaluations, and live weekend capstone showcase.',
    career_pathways: JSON.stringify([
      'Junior Applied AI Associate', 'AI Integration Specialist', 'LLM App Builder', 'AI Certification Candidate'
    ]),
    placement_support_info: "Includes lifetime access to class recordings and study materials plus certification support. (Looking for full job-readiness services including resume writing, LinkedIn/GitHub optimization, mock interviews, screening tests, and profile marketing? Explore our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • Lifetime Access',
    featured: 1,
    published: 1
  },
  {
    id: 'applied-ai-engineer-skill-to-scale',
    title: "Applied AI Engineer — Skill-to-Scale Program (12–15 Months)",
    category: 'Applied AI Engineer',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'Complete basic-to-advanced Applied AI Engineering track—covering production LLMs, multi-agent systems, RAG evals, guardrails, cloud deploy, certification support, and full Career Transition Services.',
    full_overview: 'Tailored for career switchers and job seekers targeting Applied AI Engineer roles, this 12–15 month Skill-to-Scale Program combines full basic-to-advanced AI software engineering with structured Career Transition Services. Starting from foundational computer operation sessions in live weekend classes (Saturday & Sunday, 1.5–2 hours/session), you build production LLM gateways, hybrid semantic RAG pipelines, multi-agent orchestration, automated evals & safety guardrails, and containerized cloud deployments—followed by resume & cover letter writing, LinkedIn & GitHub optimization, mock interview drills, screening tests, and profile marketing support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers targeting Applied AI Engineer or GenAI Platform roles',
      'Learners starting from foundational computer operations seeking the full production AI engineering + career roadmap',
      'Candidates wanting structured resume writing, LinkedIn/GitHub optimization, mock interview drills, and profile marketing'
    ]),
    prerequisites: JSON.stringify([
      'No prior AI or coding background required — begins with foundational computer operation sessions',
      'Dedication to weekend live workshops, production AI system builds, and interview drills'
    ]),
    learning_objectives: JSON.stringify([
      'Progress from foundational computer operations and Python APIs to production Generative AI engineering',
      'Architect hybrid RAG pipelines combining dense vector search, BM25 keyword ranking, and rerankers',
      'Orchestrate stateful multi-agent workflows with human-in-the-loop approvals and memory',
      'Implement automated LLM evaluation suites, prompt safety guardrails, tracing, and cost controls',
      'Deploy scalable Dockerized AI backends and convert Applied AI technical interviews cleanly'
    ]),
    skills_covered: JSON.stringify([
      'Async FastAPI & LLM Gateways', 'Enterprise Hybrid RAG & Reranking', 'LangGraph Multi-Agent & MCP', 'RAGAS Evals & Tracing (LangSmith)', 'Guardrails & Prompt-Injection Defense', 'Redis Semantic Caching & Cloud Deploy', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12 & Async FastAPI', 'Gemini / OpenAI / Anthropic APIs', 'PostgreSQL + pgvector / Qdrant / BM25', 'LangGraph & MCP', 'RAGAS / DeepEval & LangSmith / Arize', 'Presidio & Redis Cache', 'Docker & AWS'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01–03: Foundations: Computer Ops, Async FastAPI, Structured LLMs & Core RAG',
        description: 'Months 1–4 (16 Weeks) • 115 Hours — Zero-to-ready foundation covering Computer Ops, async Python/FastAPI, Pydantic schema enforcement, tool calling, and baseline vector RAG.',
        topics: [
          'Computer Ops & Async Python: OS/CLI fluency, async httpx/asyncio, Pydantic v2, API secret & retry resilience',
          'LLM Gateway Patterns: Structured JSON contracts, multi-provider fallbacks, and SSE token streaming',
          'Core Vector RAG: Document parsing, chunking, embeddings, and pgvector / Qdrant indexing with citations'
        ]
      },
      {
        title: 'MOD 04: Enterprise Hybrid RAG, Reranking & Complex Document Ingestion',
        description: 'Months 5–6 (9 Weeks) • 68 Hours — Solve complex enterprise retrieval: multi-column PDF tables, exact SKUs, hybrid dense+BM25 fusion, cross-encoder reranking, and RBAC security.',
        topics: [
          'Layout-Aware Ingestion: Extracting complex PDF tables/charts via Docling/PyMuPDF and contextual enrichment',
          'Hybrid Retrieval (Dense + BM25): Reciprocal Rank Fusion (RRF) uniting semantic vectors and exact lexical match',
          'Two-Stage Reranking: Cross-encoder rerankers boosting top-k precision before LLM context synthesis',
          'Access-Controlled RAG: Metadata filtering by tenant and user role (RBAC) preventing cross-team leaks'
        ]
      },
      {
        title: 'MOD 05: Stateful Multi-Agent Orchestration (LangGraph) & MCP',
        description: 'Months 7–9 (10 Weeks) • 76 Hours — Architect reliable, bounded multi-agent state machines with human-in-the-loop approvals, persistent memory, and Model Context Protocol (MCP) tools.',
        topics: [
          'LangGraph State Machines: Nodes, conditional edges, typed state schemas, supervisor/worker delegation',
          'Human-in-the-Loop (HITL): PostgreSQL state checkpoints before high-risk email or database actions',
          'Tool Standards & MCP: Designing clean, idempotent tool contracts aligned with Model Context Protocol concepts',
          'Long-Term Agent Memory: Episodic and semantic preference persistence across multi-session workflows'
        ]
      },
      {
        title: 'MOD 06: Automated LLM Evals, Tracing & Safety Guardrails',
        description: 'Months 10–11 (9 Weeks) • 68 Hours — Turn prompt iteration into engineering discipline with RAGAS eval harnesses, distributed tracing, and active security guardrails.',
        topics: [
          'RAGAS & Eval Frameworks: Measuring Context Recall, Context Precision, Faithfulness, and Answer Relevance',
          'LLM-as-a-Judge CI Gates: Automated regression suites in GitHub Actions blocking drops below threshold',
          'AI Tracing & Cost Telemetry: End-to-end span tracing in LangSmith / Arize Phoenix (latency, tokens, errors)',
          'Guardrails & Prompt Defense: Input/output PII redaction (Presidio), prompt-injection defense & topical bounds'
        ]
      },
      {
        title: 'MOD 07: Production AI Deployment, Caching, Optimization & Cloud Scale',
        description: 'Months 12–13 (7 Weeks) • 55 Hours — Optimize unit economics and p95 latency at scale using Redis semantic caching, smart model routing, async workers, and Docker cloud deployment.',
        topics: [
          'Latency & Cost Engineering: Semantic caching with Redis and routing tasks across mini vs. frontier models',
          'Async Background Pipelines: Decoupling heavy document indexing from user-facing FastAPI request threads',
          'Cloud Container Deployment: Docker multi-stage builds, health checks, secret vaults, and cloud deployment'
        ]
      },
      {
        title: 'MOD 08: Applied AI Capstone Studio, GenAI Certs & Career Transition',
        description: 'Months 14–15 (9 Weeks) • 63 Hours — Ship a flagship evaluated multi-agent & hybrid RAG platform, complete GenAI cert prep (AWS GenAI / Azure AI-102), and finish US Career Transition Services.',
        topics: [
          'Flagship Applied AI Capstone: Hybrid RAG + LangGraph multi-agent + RAGAS CI evals + guardrails + Docker deploy',
          'US GenAI Cert Readiness: Aligned engineering prep for AWS Certified Generative AI & Azure AI-102',
          'US Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub showcase, AI system-design mock interviews & profile marketing'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Enterprise Hybrid RAG Engine with Reranking & Tenant RBAC',
        description: 'Combines pgvector dense search, BM25 lexical matching, cross-encoder rerankers, and tenant RBAC filtering achieving >20% Precision@5 lift.',
        tags: ['pgvector', 'BM25 Hybrid', 'Rerankers', 'FastAPI']
      },
      {
        title: 'Stateful Multi-Agent Operations Copilot with Human Approval',
        description: 'LangGraph supervisor-worker state machine with MCP tool contracts, PostgreSQL checkpoints, and human-in-the-loop pause/resume approval.',
        tags: ['LangGraph', 'MCP', 'PostgreSQL Checkpoints', 'Pydantic']
      },
      {
        title: 'Automated RAGAS CI Evaluation & Prompt-Safety Guardrail Suite',
        description: 'GitHub Actions CI pipeline grading faithfulness and context recall paired with Arize/LangSmith tracing and PII/injection guardrails.',
        tags: ['RAGAS / DeepEval', 'LangSmith / Arize', 'Guardrails', 'GitHub Actions']
      },
      {
        title: 'Production Multi-Agent Knowledge & Workflow Platform',
        description: 'Flagship capstone merging Hybrid RAG, LangGraph agents, Redis semantic caching, safety guardrails, and containerized FastAPI cloud serving.',
        tags: ['FastAPI', 'LangGraph', 'Redis Cache', 'Docker']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, full basic-to-advanced Applied AI engineering labs starting with foundational computer operation sessions, plus career transition coaching.',
    mentorship_support: 'Weekly Applied AI architecture reviews, live agent debugging, and dedicated career coaches for resume crafting, LinkedIn/GitHub optimization, mock interview drills, screening tests, and profile marketing.',
    assessment_approach: 'Production RAG & agent system builds, automated evaluation benchmarks, timed screening tests, and mock AI system-design interviews.',
    career_pathways: JSON.stringify([
      'Applied AI Engineer', 'Generative AI Engineer', 'AI Solutions Engineer', 'LLM Platform Developer'
    ]),
    placement_support_info: 'Includes Lifetime Access to recordings & study materials, Certification Support, and complete Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, and profile marketing support. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition Services • Lifetime Access',
    featured: 1,
    published: 1
  },

  // ============================================================================
  // 6. AGENTIC AI (Learner's + Skill-to-Scale)
  // ============================================================================
  {
    id: 'agentic-ai-learners',
    title: "Agentic AI — Learner's Program (6–9 Months)",
    category: 'Agentic AI',
    level: "Learner's Program (6–9 Months)",
    short_description: 'Build production tool-using AI agents, grounded RAG assistants, MCP servers, and n8n human-in-the-loop automations on weekends—from foundational computer operations to live projects and certification support.',
    full_overview: "Designed for beginners and working tech professionals, this 6–9 month Agentic AI Learner's Program guides you through live weekend classes (Saturday & Sunday, 1.5–2 hours per session) starting from basic computer operation classes. Progress step-by-step through Python & APIs, LLM engineering, structured outputs, citation-backed RAG, automated evals, tool calling, multi-agent orchestration with MCP, n8n workflow automation, multimodal AI, and cloud observability.",
    who_is_it_for: JSON.stringify([
      'Beginners and working professionals wanting to build autonomous, reliable Agentic AI workflows',
      'Engineers, analysts, and operators learning tool calling, RAG, MCP servers, and workflow automation on weekends',
      'Learners seeking 8 portfolio-ready deliverables, live recordings, transcripts, and international certification support'
    ]),
    prerequisites: JSON.stringify([
      'No prior AI or coding background required — starts with foundational computer operation sessions',
      'Curiosity about autonomous AI workflows, business automation, and software APIs'
    ]),
    learning_objectives: JSON.stringify([
      'Master Python project setup, Git/GitHub, HTTP REST APIs, JSON, and SQL foundations',
      'Integrate OpenAI, Anthropic, and open-weight LLMs with strict JSON schemas and scored prompt eval sets',
      'Build hybrid-search RAG document assistants grounded with traceable source citations',
      'Engineer reliable tool-calling pipelines, multi-agent MCP orchestration, and n8n human-in-the-loop workflows',
      'Deploy monitored multimodal and agentic systems to Azure/AWS and prepare for international AI certifications'
    ]),
    skills_covered: JSON.stringify([
      'Python, APIs & SQL Basics', 'LLMs & Prompt Behavior Labs', 'Hybrid RAG & Vector Search', 'Eval Sets & Responsible AI', 'Tool Calling & Audit Trails', 'Agent Orchestration & MCP', 'n8n Human-in-the-Loop', 'Multimodal & Cloud Deploy'
    ]),
    tools_technologies: JSON.stringify([
      'Python & FastAPI', 'OpenAI / Anthropic / Open Models', 'Vector Databases & Hybrid Search', 'Model Context Protocol (MCP)', 'n8n Workflows', 'Azure & AWS', 'Git & GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01 (Weeks 01–02): Engineering foundations for AI',
        description: 'Weeks 01–02 • 20 hrs — Set up your Python workspace, terminal discipline, version control, and core web/data APIs.',
        topics: [
          'Python refresher: functions, data types, errors, environments',
          'Git, GitHub and the terminal',
          'HTTP, REST APIs, JSON and SQL basics',
          'You build: Set up a Python project, call an API and explain the data path.'
        ]
      },
      {
        title: 'MOD 02 (Weeks 03–04): LLMs, model APIs & app patterns',
        description: 'Weeks 03–04 • 20 hrs — Understand transformer context, compare frontier and open models, and stream responses.',
        topics: [
          'How large language models work, tokens and context',
          'Calling OpenAI, Anthropic and open models',
          'Cost, latency and choosing a model',
          'You build: A small chat app with streaming and usage tracking.'
        ]
      },
      {
        title: 'MOD 03 (Weeks 05–06): Prompt design & structured outputs',
        description: 'Weeks 05–06 • 20 hrs — Enforce reliable JSON structures and test prompts systematically against benchmark cases.',
        topics: [
          'Prompt patterns that hold up',
          'JSON schemas and validation',
          'Testing prompts against examples',
          'You build: Prompt behavior lab with a scored test set.'
        ]
      },
      {
        title: 'MOD 04 (Weeks 07–08): Retrieval-augmented generation',
        description: 'Weeks 07–08 • 20 hrs — Index proprietary documents with chunking, hybrid retrieval, reranking, and strict source citations.',
        topics: [
          'Chunking, embeddings and vector databases',
          'Hybrid search and reranking',
          'Citations and grounded answers',
          'You build: A document assistant that cites its sources.'
        ]
      },
      {
        title: 'MOD 05 (Weeks 09–10): Evaluation, quality & responsible AI',
        description: 'Weeks 09–10 • 20 hrs — Quantify model faithfulness, catch hallucinations, and enforce privacy & bias safeguards.',
        topics: [
          'Building evaluation sets',
          'Measuring accuracy and hallucination',
          'Safety, privacy and bias basics',
          'You build: An evaluation report for your RAG assistant.'
        ]
      },
      {
        title: 'MOD 06 (Weeks 11–12): Tool use & reliable AI workflows',
        description: 'Weeks 11–12 • 20 hrs — Wire external functions cleanly with automated retries, fallback paths, and compliance audit logs.',
        topics: [
          'Function and tool calling',
          'Retries, fallbacks and error handling',
          'Logging and audit trails',
          'You build: Support-ticket triage with a human handoff.'
        ]
      },
      {
        title: 'MOD 07 (Weeks 13–14): Agent orchestration, state & MCP',
        description: 'Weeks 13–14 • 20 hrs — Design stateful planning loops, multi-agent collaboration, and permission-scoped MCP servers.',
        topics: [
          'Agent loops, planning and memory',
          'Multi-agent patterns',
          'Model Context Protocol servers and clients',
          'You build: A research agent that tracks its sources.'
        ]
      },
      {
        title: 'MOD 08 (Weeks 15–16): Automation & human-in-the-loop',
        description: 'Weeks 15–16 • 20 hrs — Connect CRMs, email, and chat via n8n workflows with mandatory approval escalation gates.',
        topics: [
          'Workflow tools such as n8n',
          'Approval steps and escalation',
          'Connecting CRMs, email and chat',
          'You build: An approved, logged business workflow.'
        ]
      },
      {
        title: 'MOD 09 (Weeks 17–18): Multimodal AI & model adaptation',
        description: 'Weeks 17–18 • 20 hrs — Process images, audio, and documents alongside open-source models and targeted fine-tuning.',
        topics: [
          'Vision, speech and document AI',
          'Fine-tuning and when not to',
          'Open-source models',
          'You build: A multimodal intake assistant.'
        ]
      },
      {
        title: 'MOD 10 (Weeks 19–20): Production, cloud & observability',
        description: 'Weeks 19–20 • 20 hrs — Ship secure cloud AI services on Azure and AWS with request tracing, monitoring, and cost caps.',
        topics: [
          'Deploying on Azure and AWS',
          'Monitoring, tracing and cost control',
          'Security for AI apps',
          'You build: Deploy a project with monitoring. Cert prep begins.'
        ]
      },
      {
        title: 'MOD 11 (Weeks 21–22): Capstone studio',
        description: 'Weeks 21–22 • 20 hrs — Architect, evaluate, document, and review an end-to-end production agent system with mentors.',
        topics: [
          'Scope a real problem in your track',
          'Build, evaluate and document',
          'Production review with a mentor',
          'You build: Your capstone: deployed, evaluated, explained.'
        ]
      },
      {
        title: 'MOD 12 (Weeks 23–24): Interview practice & career launch',
        description: 'Weeks 23–24 • 20 hrs — Present architecture demos and practice AI system design walkthroughs.',
        topics: [
          'System design for AI apps',
          'Demo and storytelling practice',
          'Mock technical interviews',
          'You build: A polished portfolio and a job-search plan.'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: '01 · Foundations — Prompt behavior lab',
        description: 'Turn an open-ended task into a reliable structured response, tested against real examples.',
        tags: ['Prompts', 'Eval set', 'Python']
      },
      {
        title: '02 · Applications — Structured extraction API',
        description: 'Pull clean fields from messy input, validate them and return useful errors.',
        tags: ['LLM API', 'JSON schema', 'FastAPI']
      },
      {
        title: '03 · Retrieval — Grounded document assistant',
        description: 'Answer from a document set with traceable sources and a clear "I don\'t know".',
        tags: ['RAG', 'Vector search', 'Citations']
      },
      {
        title: '04 · Workflows — Support triage with handoff',
        description: 'Classify requests, gather context, draft replies and hand off to a person for approval.',
        tags: ['Tool calling', 'Approval', 'Audit trail']
      },
      {
        title: '05 · Agents — Research assistant with receipts',
        description: 'A research agent that tracks sources and separates facts from guesses.',
        tags: ['Orchestration', 'Sources', 'Guardrails']
      },
      {
        title: '06 · MCP — MCP tool connection',
        description: 'Expose a permission-scoped tool through an MCP server and use it from a client.',
        tags: ['MCP', 'Tool schemas', 'Permissions']
      },
      {
        title: '07 · Multimodal — Multimodal intake assistant',
        description: 'Turn an image, audio clip or document into a structured summary, with privacy built in.',
        tags: ['Vision', 'Audio', 'Privacy']
      },
      {
        title: '08 · Capstone — Your end-to-end system',
        description: 'One deployed system in your track, evaluated and explained in a demo you can show in interviews.',
        tags: ['Deployed demo', 'Quality report', 'Architecture']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, structured basic-to-advanced labs starting with basic computer operating classes.',
    mentorship_support: 'Weekly agent-architecture office hours, code & eval reviews, and international certification prep guidance.',
    assessment_approach: 'Eight verified portfolio builds with runnable code, demo videos, design notes, and automated evaluation reports.',
    career_pathways: JSON.stringify([
      'Agentic AI Developer', 'AI Workflow Automation Specialist', 'MCP & Tooling Engineer', 'Applied LLM Associate'
    ]),
    placement_support_info: "Includes access to live recordings and study material plus International Certification Support. (Looking for full Career Transition Services and up to 6 months post-placement support? Explore our 12–15 Month Skill-to-Scale Program.)",
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Recordings & Transcripts • 8 Portfolio Projects',
    featured: 1,
    published: 1
  },
  {
    id: 'agentic-ai-skill-to-scale',
    title: "Agentic AI — Skill-to-Scale Program (12–15 Months)",
    category: 'Agentic AI',
    level: "Skill-to-Scale Program (12–15 Months)",
    short_description: 'Complete basic-to-advanced Agentic AI track—12 intensive engineering modules, 8 evaluated portfolio projects, MCP & n8n workflows, International Certification Support, Career Transition Services, and up to 6 months post-placement support.',
    full_overview: 'Tailored for career switchers and active job seekers targeting Agentic AI Developer, AI Automation, or Applied AI roles, this 12–15 month Skill-to-Scale Program pairs all 12 Agentic AI modules and 8 portfolio builds with full Career Transition Services—Mock Interview Drills, Screening Tests, Profile Marketing, LinkedIn & GitHub optimization, Resume & Cover Letter writing—plus International Certification Support and up to 6 months of post-placement support.',
    who_is_it_for: JSON.stringify([
      'Career switchers and job seekers targeting Agentic AI Developer, RAG/AI Platform, or AI Automation roles',
      'Learners starting with basic computer operating classes who want an end-to-end 8-project Agentic AI portfolio',
      'Candidates seeking full Career Transition Services and post-placement support up to 6 months'
    ]),
    prerequisites: JSON.stringify([
      'No prior AI or coding background required — starts with basic computer operating classes',
      'Commitment to weekend live training, 8 hands-on portfolio deliverables, and interview drills'
    ]),
    learning_objectives: JSON.stringify([
      'Progress from Python/API/SQL basics to production multi-agent orchestration and MCP server development',
      'Build and benchmark citation-grounded hybrid RAG systems and automated evaluation harnesses',
      'Automate business workflows using n8n, CRM/email hooks, and human-in-the-loop approval gates',
      'Ship 8 documented, tested portfolio systems deployed on Azure and AWS with cost and tracing controls',
      'Complete Career Transition Services, international certification support, and post-placement guidance'
    ]),
    skills_covered: JSON.stringify([
      'Python, FastAPI & Structured LLMs', 'Hybrid RAG & Reranking', 'Evaluation & Guardrails', 'Tool Calling & Audit Trails', 'Multi-Agent State & MCP', 'n8n Business Automation', 'Multimodal AI & Azure/AWS Deploy', 'Career Transition & Post-Placement Support'
    ]),
    tools_technologies: JSON.stringify([
      'Python & FastAPI', 'OpenAI / Anthropic / Open Models', 'Vector Search & Hybrid RAG', 'MCP Servers & Clients', 'n8n Workflows', 'Azure & AWS', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'MOD 01 (Weeks 01–02): Engineering foundations for AI',
        description: 'Weeks 01–02 • 20 hrs — Set up your Python workspace, terminal discipline, version control, and core web/data APIs.',
        topics: [
          'Python refresher: functions, data types, errors, environments',
          'Git, GitHub and the terminal',
          'HTTP, REST APIs, JSON and SQL basics',
          'You build: Set up a Python project, call an API and explain the data path.'
        ]
      },
      {
        title: 'MOD 02 (Weeks 03–04): LLMs, model APIs & app patterns',
        description: 'Weeks 03–04 • 20 hrs — Understand transformer context, compare frontier and open models, and stream responses.',
        topics: [
          'How large language models work, tokens and context',
          'Calling OpenAI, Anthropic and open models',
          'Cost, latency and choosing a model',
          'You build: A small chat app with streaming and usage tracking.'
        ]
      },
      {
        title: 'MOD 03 (Weeks 05–06): Prompt design & structured outputs',
        description: 'Weeks 05–06 • 20 hrs — Enforce reliable JSON structures and test prompts systematically against benchmark cases.',
        topics: [
          'Prompt patterns that hold up',
          'JSON schemas and validation',
          'Testing prompts against examples',
          'You build: Prompt behavior lab with a scored test set.'
        ]
      },
      {
        title: 'MOD 04 (Weeks 07–08): Retrieval-augmented generation',
        description: 'Weeks 07–08 • 20 hrs — Index proprietary documents with chunking, hybrid retrieval, reranking, and strict source citations.',
        topics: [
          'Chunking, embeddings and vector databases',
          'Hybrid search and reranking',
          'Citations and grounded answers',
          'You build: A document assistant that cites its sources.'
        ]
      },
      {
        title: 'MOD 05 (Weeks 09–10): Evaluation, quality & responsible AI',
        description: 'Weeks 09–10 • 20 hrs — Quantify model faithfulness, catch hallucinations, and enforce privacy & bias safeguards.',
        topics: [
          'Building evaluation sets',
          'Measuring accuracy and hallucination',
          'Safety, privacy and bias basics',
          'You build: An evaluation report for your RAG assistant.'
        ]
      },
      {
        title: 'MOD 06 (Weeks 11–12): Tool use & reliable AI workflows',
        description: 'Weeks 11–12 • 20 hrs — Wire external functions cleanly with automated retries, fallback paths, and compliance audit logs.',
        topics: [
          'Function and tool calling',
          'Retries, fallbacks and error handling',
          'Logging and audit trails',
          'You build: Support-ticket triage with a human handoff.'
        ]
      },
      {
        title: 'MOD 07 (Weeks 13–14): Agent orchestration, state & MCP',
        description: 'Weeks 13–14 • 20 hrs — Design stateful planning loops, multi-agent collaboration, and permission-scoped MCP servers.',
        topics: [
          'Agent loops, planning and memory',
          'Multi-agent patterns',
          'Model Context Protocol servers and clients',
          'You build: A research agent that tracks its sources.'
        ]
      },
      {
        title: 'MOD 08 (Weeks 15–16): Automation & human-in-the-loop',
        description: 'Weeks 15–16 • 20 hrs — Connect CRMs, email, and chat via n8n workflows with mandatory approval escalation gates.',
        topics: [
          'Workflow tools such as n8n',
          'Approval steps and escalation',
          'Connecting CRMs, email and chat',
          'You build: An approved, logged business workflow.'
        ]
      },
      {
        title: 'MOD 09 (Weeks 17–18): Multimodal AI & model adaptation',
        description: 'Weeks 17–18 • 20 hrs — Process images, audio, and documents alongside open-source models and targeted fine-tuning.',
        topics: [
          'Vision, speech and document AI',
          'Fine-tuning and when not to',
          'Open-source models',
          'You build: A multimodal intake assistant.'
        ]
      },
      {
        title: 'MOD 10 (Weeks 19–20): Production, cloud & observability',
        description: 'Weeks 19–20 • 20 hrs — Ship secure cloud AI services on Azure and AWS with request tracing, monitoring, and cost caps.',
        topics: [
          'Deploying on Azure and AWS',
          'Monitoring, tracing and cost control',
          'Security for AI apps',
          'You build: Deploy a project with monitoring. Cert prep begins.'
        ]
      },
      {
        title: 'MOD 11 (Weeks 21–22): Capstone studio',
        description: 'Weeks 21–22 • 20 hrs — Architect, evaluate, document, and review an end-to-end production agent system with mentors.',
        topics: [
          'Scope a real problem in your track',
          'Build, evaluate and document',
          'Production review with a mentor',
          'You build: Your capstone: deployed, evaluated, explained.'
        ]
      },
      {
        title: 'MOD 12 (Weeks 23–24 + Skill-to-Scale Career Accelerator): Interview practice, certs & career launch',
        description: 'Extended Skill-to-Scale Mastery — System design storytelling, international certification prep, Mock Interview Drills, Screening Tests, Profile Marketing, and up to 6 months Post-Placement support.',
        topics: [
          'System design for AI apps',
          'Demo and storytelling practice',
          'Mock technical interviews & screening tests',
          'You build: A polished 8-project portfolio, optimized LinkedIn/GitHub, resume & cover letter, and post-placement onboarding plan.'
        ]
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: '01 · Foundations — Prompt behavior lab',
        description: 'Turn an open-ended task into a reliable structured response, tested against real examples.',
        tags: ['Prompts', 'Eval set', 'Python']
      },
      {
        title: '02 · Applications — Structured extraction API',
        description: 'Pull clean fields from messy input, validate them and return useful errors.',
        tags: ['LLM API', 'JSON schema', 'FastAPI']
      },
      {
        title: '03 · Retrieval — Grounded document assistant',
        description: 'Answer from a document set with traceable sources and a clear "I don\'t know".',
        tags: ['RAG', 'Vector search', 'Citations']
      },
      {
        title: '04 · Workflows — Support triage with handoff',
        description: 'Classify requests, gather context, draft replies and hand off to a person for approval.',
        tags: ['Tool calling', 'Approval', 'Audit trail']
      },
      {
        title: '05 · Agents — Research assistant with receipts',
        description: 'A research agent that tracks sources and separates facts from guesses.',
        tags: ['Orchestration', 'Sources', 'Guardrails']
      },
      {
        title: '06 · MCP — MCP tool connection',
        description: 'Expose a permission-scoped tool through an MCP server and use it from a client.',
        tags: ['MCP', 'Tool schemas', 'Permissions']
      },
      {
        title: '07 · Multimodal — Multimodal intake assistant',
        description: 'Turn an image, audio clip or document into a structured summary, with privacy built in.',
        tags: ['Vision', 'Audio', 'Privacy']
      },
      {
        title: '08 · Capstone — Your end-to-end system',
        description: 'One deployed system in your track, evaluated and explained in a demo you can show in interviews.',
        tags: ['Deployed demo', 'Quality report', 'Architecture']
      }
    ]),
    learning_methodology: 'Live weekend classes (Saturday & Sunday, 1.5–2 hours/session) with recordings & transcripts, complete basic-to-advanced labs starting with basic computer operating classes, plus Career Transition Services.',
    mentorship_support: 'Weekly agentic system reviews, evaluation critiques, mock technical interviews, and post-placement support up to 6 months.',
    assessment_approach: 'Eight runnable portfolio builds with demos, design notes, test results, screening simulations, and live capstone architecture defense.',
    career_pathways: JSON.stringify([
      'Agentic AI Developer', 'Applied AI Engineer', 'RAG & AI Platform Engineer', 'AI Automation Specialist'
    ]),
    placement_support_info: 'Includes Access to Live recordings and other study material, International Certification Support, Career Transition Services (Mock Interview Drills, Screening Tests, Profile Marketing, LinkedIn & GitHub optimization, Resume & Cover Letter writing), and Post-Placement support up to 6 months. Placement assistance is a structured support service; employment outcomes are not guaranteed.',
    learning_format: 'Sat & Sun Live Classes (1.5–2 hrs) • Career Transition + 6 Mo Post-Placement Support',
    featured: 1,
    published: 1
  }
];

export const blogsData = [
  {
    id: 'blog_1',
    slug: 'navigating-your-tech-learning-pathway',
    title: 'Navigating Your Modern Tech Pathway: Focus, Practice, and Momentum',
    category: 'Career Guidance',
    tags: JSON.stringify(['Learning Strategy', 'Skill Development', 'Career Growth']),
    read_time: '6 min read',
    summary: 'How structured milestones, deliberate practice, and project building outperform passive tutorial consumption.',
    content: `When beginning a transition into technology or advancing existing capabilities, learners frequently confront an overwhelming landscape of frameworks, buzzwords, and conflicting advice. 

### 1. Moving Beyond Tutorial Inertia
The single most prevalent obstacle for modern learners is passive content consumption. Watching video tutorials produces a cognitive illusion of competence. However, true mastery only solidifies when you encounter syntax errors, structural roadblocks, and debugging puzzles.

### 2. The Power of Project Artifacts
Rather than memorizing abstract syntax, anchor your study in concrete deliverables:
- Build a working REST API that validates input data.
- Construct a responsive UI component library with accessible keyboard navigation.
- Implement a predictive classification model using a real dataset.

### 3. Deliberate Feedback Loops
Progress accelerates when you expose your work to structured review. Code reviews and mentor feedback identify architectural blindspots that self-directed learning often overlooks.

*At Astra Pathways, our curriculum is engineered around practical projects and continuous mentorship to ensure your study translates into demonstrable capability.*`,
    author_name: 'Academic Strategy Team',
    author_role: 'Curriculum & Pedagogy Group',
    published: 1
  },
  {
    id: 'blog_2',
    slug: 'essential-skills-for-cloud-and-devops-engineers',
    title: 'Core Architectural Concepts Every Modern Cloud & DevOps Engineer Needs',
    category: 'Technology Explainers',
    tags: JSON.stringify(['Cloud Computing', 'DevOps', 'Containers', 'Infrastructure as Code']),
    read_time: '8 min read',
    summary: 'A breakdown of container orchestration, automated CI/CD pipelines, and infrastructure observability in modern cloud systems.',
    content: `Building resilient software today requires balancing rapid deployment velocity with rock-solid operational stability. Here are the core architectural pillars every cloud practitioner should master:

### 1. Infrastructure as Code (IaC)
Treating infrastructure declarations with the same rigor as application source code guarantees deterministic, repeatable environments across testing, staging, and production clusters.

### 2. Automated CI/CD and Containerization
Packaging applications into lightweight Docker containers and deploying them via automated verification pipelines ensures defects are caught early before touching production environments.

### 3. Observability and Proactive Monitoring
Modern distributed services require metrics, structured logging, and distributed tracing to monitor latency, error budgets, and availability SLAs in real time.`,
    author_name: 'Engineering Faculty',
    author_role: 'Cloud Systems Architecture Lead',
    published: 1
  },
  {
    id: 'blog_3',
    slug: 'demystifying-machine-learning-pipelines',
    title: 'From Raw Data to Inference: Understanding the Machine Learning Pipeline',
    category: 'Tutorials',
    tags: JSON.stringify(['AI & ML', 'Python', 'Data Science', 'Pipelines']),
    read_time: '7 min read',
    summary: 'Understand the systematic stages of machine learning engineering, from feature preparation to serving real-time predictions.',
    content: `Machine learning is frequently portrayed as mysterious, yet in practice it is an orderly, disciplined engineering workflow.

### The Five Essential Stages
1. **Problem Formulation**: Translating business questions into measurable statistical objectives (e.g., classification vs. regression).
2. **Exploratory Data Analysis**: Identifying distributions, missing values, outliers, and class imbalances.
3. **Feature Engineering**: Creating informative mathematical representations from raw signals.
4. **Model Training & Cross-Validation**: Testing hypotheses and guarding against overfitting using stratified validation splits.
5. **Inference Serving**: Wrapping models into lightweight, containerized microservices capable of processing real-time payloads.

Structured project work reinforces each of these phases, giving learners confidence in both the theory and the operational implementation.`,
    author_name: 'AI Research Group',
    author_role: 'Data Science Instructor',
    published: 1
  }
];

export const faqsData = [
  {
    id: 'faq_1',
    category: 'Programs',
    question: 'Who are the Astra Pathways learning programs designed for?',
    answer: 'Our programs are designed for motivated learners, career changers, and working professionals who want to build practical, industry-relevant technical skills through structured project work and guided mentorship.',
    order_num: 1
  },
  {
    id: 'faq_2',
    category: 'Admissions',
    question: 'What are the general prerequisites to enroll in a program?',
    answer: 'Prerequisites vary depending on the level of the program. Foundational tracks require no prior coding experience, only comfort with basic computer operations and analytical thinking. Intermediate and advanced tracks recommend prior familiarity with fundamental programming or mathematics.',
    order_num: 2
  },
  {
    id: 'faq_3',
    category: 'Curriculum',
    question: 'How are the program curricula structured?',
    answer: 'Every curriculum is organized into sequential modules combining conceptual lectures, live guided coding labs, hands-on milestone assignments, and capstone project builds that reinforce real-world engineering standards.',
    order_num: 3
  },
  {
    id: 'faq_4',
    category: 'Projects',
    question: 'Are practical projects included in every program?',
    answer: 'Yes. Practical, portfolio-ready projects are central to our learning philosophy. Learners build functional applications, analytical pipelines, or infrastructure configurations rather than solely answering theoretical quizzes.',
    order_num: 4
  },
  {
    id: 'faq_5',
    category: 'Learning Support',
    question: 'What kind of learning mentorship and support is provided?',
    answer: 'Learners have access to regular mentor office hours, asynchronous Q&A forums, structured code reviews on milestone submissions, and collaborative peer learning environments.',
    order_num: 5
  },
  {
    id: 'faq_6',
    category: 'Career Guidance',
    question: 'What does placement assistance include?',
    answer: 'Placement assistance is provided as a supportive career service. It includes professional resume reviews, LinkedIn profile refinement, mock technical and behavioral interviews, portfolio presentation coaching, and job-search strategy sessions. Please note that employment outcomes depend on individual skills, preparation, eligibility, and employer criteria; we do not promise or guarantee jobs.',
    order_num: 6
  },
  {
    id: 'faq_7',
    category: 'General Queries',
    question: 'How can I speak with an educational advisor?',
    answer: 'You can submit an inquiry through our Contact page or schedule a consultation by clicking "Talk to an Advisor" on any page. An educational advisor will reach out to discuss your background, goals, and suitable learning paths.',
    order_num: 7
  },
  {
    id: 'faq_8',
    category: 'Curriculum',
    question: 'How can I request detailed syllabus documentation?',
    answer: 'You can request the detailed curriculum syllabus by submitting an enquiry form on the specific program detail page or by contacting our academic advisory team.',
    order_num: 8
  }
];

export const initialLeads = [
  {
    id: 'lead_1',
    name: 'Samantha Vance',
    email: 'samantha.vance@example.com',
    phone: '+1 (555) 234-5678',
    program_of_interest: 'Data Science & Business Analytics',
    current_experience: 'Beginner (Spreadsheets & SQL)',
    preferred_contact: 'Email',
    message: 'I am interested in learning data analytics and business intelligence dashboards.',
    status: 'New',
    notes: 'Inquiry received via homepage CTA.'
  },
  {
    id: 'lead_2',
    name: 'David Chen',
    email: 'david.chen@example.com',
    phone: '+1 (555) 876-5432',
    program_of_interest: 'Artificial Intelligence & Machine Learning',
    current_experience: 'Intermediate (2 years Python experience)',
    preferred_contact: 'Phone',
    message: 'Looking to understand model deployment workflows and practical deep learning labs.',
    status: 'Contacted',
    notes: 'Scheduled initial advisory discussion for Thursday.'
  },
  {
    id: 'lead_3',
    name: 'Elena Rostova',
    email: 'elena.rostova@example.com',
    phone: '+1 (555) 432-1098',
    program_of_interest: 'Cloud Computing & DevOps Engineering',
    current_experience: 'System Administrator',
    preferred_contact: 'Email',
    message: 'Seeking hands-on experience with Terraform and container orchestration.',
    status: 'Follow-up',
    notes: 'Shared syllabus document. Following up on lab scheduling.'
  }
];

export const announcementsSeedData = [
  {
    id: 'ann_1',
    title: 'Advising Sessions Open: Explore our newly expanded practical tech curricula for 2026',
    badge: 'New Updates',
    link_url: '/programs',
    is_active: 1,
  },
];

