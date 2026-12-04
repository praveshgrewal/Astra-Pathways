import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { db, initDatabase } from './index.js';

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
      'Foundational Computer Ops', 'Python Programming', 'NumPy & Pandas', 'Machine Learning Basics', 'Predictive Modeling', 'FastAPI', 'Certification Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'Jupyter Notebooks', 'Scikit-Learn', 'Pandas', 'FastAPI', 'Git & GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Python Basics',
        description: 'Start from essential computer workflows, terminal navigation, and Python fundamentals.',
        topics: ['Foundational Computer Operation Sessions', 'Setting Up Python & Jupyter Notebooks', 'Writing Clean Python Scripts', 'Working with Files, Folders & Git Basics']
      },
      {
        title: 'Module 2: Data Exploration & Cleaning with Python',
        description: 'Inspect tables, fix incomplete datasets, and build clear visual charts.',
        topics: ['Working with Tables using Pandas', 'Handling Missing Values & Outliers', 'Exploratory Data Analysis', 'Creating Clear Visuals with Seaborn']
      },
      {
        title: 'Module 3: Core Machine Learning Models',
        description: 'Learn how supervised algorithms find patterns and predict real outcomes.',
        topics: ['Supervised Learning Concepts', 'Linear & Logistic Regression', 'Decision Trees & Random Forests', 'Model Accuracy Testing & Validation']
      },
      {
        title: 'Module 4: Pattern Discovery & Neural Network Intro',
        description: 'Group unlabeled data, build basic neural networks, and explore pre-trained AI.',
        topics: ['Customer Clustering & Segmentation', 'Anomaly Detection Basics', 'Introduction to Neural Networks', 'Using Pre-trained AI Models']
      },
      {
        title: 'Module 5: Live Capstone Lab & Certification Prep',
        description: 'Publish a working AI service and complete certification readiness workshops.',
        topics: ['Saving & Serving Models with FastAPI', 'Building an Interactive Demo', 'Live Lab Walkthrough & Review', 'Industry Certification Exam Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Customer Trend & Retention Predictor',
        description: 'A practical model that identifies which customers are likely to cancel a subscription, helping teams intervene early.',
        tags: ['Python', 'Scikit-Learn', 'Pandas', 'FastAPI']
      },
      {
        title: 'Smart Product Categorization Assistant',
        description: 'An automated classification tool that reads product descriptions and assigns accurate catalog tags.',
        tags: ['Python', 'Text Analysis', 'Classification']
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
      'Python & Software Engineering', 'Supervised & Unsupervised ML', 'Deep Learning & PyTorch', 'Generative AI & LLMs / RAG', 'MLOps & Docker', 'FastAPI Production APIs', 'Interview & Career Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'Scikit-Learn', 'PyTorch', 'Hugging Face / LLMs', 'FastAPI', 'Docker', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Engineering Setup',
        description: 'Establish rock-solid computer operations, command-line workflows, Git versioning, and Python fundamentals.',
        topics: ['Foundational Computer Operation Sessions', 'Terminal & Environment Management', 'Python Programming Mastery', 'Git & GitHub Portfolio Workflows']
      },
      {
        title: 'Module 2: Applied Statistics, Data Engineering & Classical ML',
        description: 'Build reliable data pipelines and train high-accuracy supervised and unsupervised models.',
        topics: ['NumPy, Pandas & SQL Data Prep', 'Feature Engineering & Cross-Validation', 'Regression, Classification & Ensembles', 'Hyperparameter Tuning & Model Evaluation']
      },
      {
        title: 'Module 3: Deep Learning, Neural Networks & NLP',
        description: 'Architect neural networks for computer vision, text understanding, and sequence modeling.',
        topics: ['Neural Network Architectures in PyTorch', 'Natural Language Processing & Embeddings', 'Transfer Learning & Fine-Tuning', 'Evaluation Metrics & Error Analysis']
      },
      {
        title: 'Module 4: Generative AI, RAG Systems & Production MLOps',
        description: 'Build LLM-powered applications, vector search pipelines, and containerized APIs deployed to the cloud.',
        topics: ['Prompt Engineering & LLM APIs', 'Retrieval-Augmented Generation (RAG)', 'Containerizing AI Services with Docker', 'Deploying & Monitoring FastAPI Endpoints']
      },
      {
        title: 'Module 5: Career Transition Services & Job-Readiness Accelerator',
        description: 'Intensive job-readiness phase designed to showcase your projects and convert interviews.',
        topics: ['Resume & Cover Letter Writing Workshops', 'LinkedIn & GitHub Profile Optimization', 'Mock Interview Drills & Technical Screening Tests', 'Targeted Profile Marketing & Certification Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Enterprise Document RAG & Knowledge Assistant',
        description: 'A production-ready Retrieval-Augmented Generation AI application containerized with Docker and served over FastAPI.',
        tags: ['Python', 'LLMs / RAG', 'FastAPI', 'Docker']
      },
      {
        title: 'End-to-End Customer Churn & Revenue Prediction Platform',
        description: 'Complete ML training pipeline with automated evaluation, drift checks, and interactive analytics reporting.',
        tags: ['Scikit-Learn', 'PyTorch', 'MLOps', 'SQL']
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
      'Foundational Computer Ops', 'SQL Queries', 'Python for Analytics', 'Pandas', 'Data Cleaning', 'BI Dashboards', 'Certification Support'
    ]),
    tools_technologies: JSON.stringify([
      'PostgreSQL', 'Python', 'Pandas', 'Jupyter', 'Tableau / Looker Studio'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Spreadsheet Mastery',
        description: 'Start with core computer workflows, structured file handling, and modern analytical spreadsheet techniques.',
        topics: ['Foundational Computer Operation Sessions', 'Data Formatting & Pivot Tables', 'Analytical Formulas & Business KPIs', 'Preparing Clean Datasets']
      },
      {
        title: 'Module 2: Practical SQL for Business Databases',
        description: 'Pull, filter, join, and summarize exact company data directly from relational databases.',
        topics: ['Connecting to PostgreSQL Databases', 'Filtering, Sorting & Grouping', 'Combining Tables with JOINs', 'Summary Reports & KPIs']
      },
      {
        title: 'Module 3: Python Data Cleaning & Exploratory Analysis',
        description: 'Use Python and Pandas to clean real-world spreadsheets and uncover actionable business trends.',
        topics: ['Reading CSV & Excel Files in Python', 'Fixing Missing & Duplicate Records', 'Time-Series & Trend Breakdowns', 'Visual Charts with Matplotlib & Seaborn']
      },
      {
        title: 'Module 4: Applied Statistics, Dashboards & Certification Prep',
        description: 'Build interactive visual dashboards and prepare for industry analytics certifications.',
        topics: ['Averages, Distributions & A/B Testing', 'Interactive Dashboard Design Principles', 'Executive Storytelling with Data', 'Industry Certification Readiness']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Store Sales & Customer Loyalty Dashboard',
        description: 'An interactive sales dashboard displaying monthly revenue, top products, and repeat customer trends.',
        tags: ['SQL', 'Python', 'Dashboards', 'Analytics']
      },
      {
        title: 'Website Experiment & Conversion Review',
        description: 'An analytical study comparing two product variants using A/B testing to identify conversion drivers.',
        tags: ['A/B Testing', 'Pandas', 'Storytelling']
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
      'Advanced SQL & Data Modeling', 'Python & Statistical Modeling', 'Predictive Forecasting', 'Tableau / Power BI / Looker', 'A/B Experimentation', 'GitHub Analytics Portfolio', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'PostgreSQL', 'Python', 'Pandas & Scikit-Learn', 'Power BI / Tableau', 'Jupyter', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Analytics Toolkit',
        description: 'Master digital foundations, spreadsheet modeling, GitHub workflows, and structured problem solving.',
        topics: ['Foundational Computer Operation Sessions', 'Advanced Excel & Financial/Business KPIs', 'Version Control & Portfolio Setup', 'Business Metrics Frameworks']
      },
      {
        title: 'Module 2: Advanced SQL, Window Functions & Data Warehousing',
        description: 'Write production analytical queries using CTEs, window functions, and star-schema data models.',
        topics: ['Relational Schema & Joins', 'CTEs & Window Functions', 'Query Optimization for Large Tables', 'Cohort & Retention Queries']
      },
      {
        title: 'Module 3: Python Statistics, Experimentation & Predictive Modeling',
        description: 'Conduct statistical inference, forecasting, and machine learning predictions for revenue & growth.',
        topics: ['Pandas & NumPy Data Pipelines', 'Hypothesis Testing & A/B Experiment Design', 'Forecasting & Regression Models', 'Customer Segmentation Clustering']
      },
      {
        title: 'Module 4: Enterprise BI Dashboards & Data Storytelling',
        description: 'Deliver production BI dashboards connected to live queries with executive presentations.',
        topics: ['Dashboard UX & KPI Design', 'Calculated Fields & Dynamic Filters', 'Automated Data Refresh Pipelines', 'Stakeholder Presentation Capstones']
      },
      {
        title: 'Module 5: Career Transition Services & Interview Accelerator',
        description: 'Complete job-readiness services tailored for Data Analyst, BI, and Data Science roles.',
        topics: ['Resume & Cover Letter Writing', 'LinkedIn & GitHub Profile Optimization', 'SQL/Python Screening Tests & Mock Case Interviews', 'Profile Marketing & Certification Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Multi-Region Revenue Forecasting & Executive BI Suite',
        description: 'End-to-end SQL warehouse pipeline feeding a forecasting model and interactive multi-tab BI dashboard.',
        tags: ['SQL', 'Python', 'Forecasting', 'BI Dashboard']
      },
      {
        title: 'Product Funnel & Experimentation Case Study',
        description: 'Full statistical analysis of user onboarding funnels with SQL retention cohorts and A/B test validation.',
        tags: ['A/B Testing', 'PostgreSQL', 'Pandas', 'Storytelling']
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
      'Foundational Computer Ops', 'Networking & Traffic Analysis', 'Web Security (OWASP)', 'Encryption & Identity', 'Log Analysis', 'Certification Support'
    ]),
    tools_technologies: JSON.stringify([
      'Wireshark', 'Linux Terminal', 'Nmap', 'Burp Suite Basics', 'OpenSSL'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & OS Security Basics',
        description: 'Build core system fluency, Linux command-line basics, and safe virtual lab hygiene.',
        topics: ['Foundational Computer Operation Sessions', 'Windows & Linux User Permissions', 'Command Terminal Essentials', 'Virtual Lab Setup & Safety']
      },
      {
        title: 'Module 2: Network Protocols & Packet Inspection',
        description: 'Understand how internet traffic travels and use Wireshark to detect unusual activity.',
        topics: ['IP, TCP, DNS & HTTP Fundamentals', 'Inspecting Packets with Wireshark', 'Firewalls & Safe Network Zones', 'Recognizing Port Scanning with Nmap']
      },
      {
        title: 'Module 3: Web Vulnerabilities, Encryption & Identity Defense',
        description: 'Identify common web flaws and protect user logins, passwords, and communications.',
        topics: ['SQL Injection & XSS Defense', 'Password Salting, Hashing & MFA', 'SSL/TLS Certificates & Encryption', 'HTTP Security Headers']
      },
      {
        title: 'Module 4: Incident Monitoring & Certification Readiness',
        description: 'Read system logs, document security incidents, and prepare for foundational security certifications.',
        topics: ['Analyzing Auth & Server Logs', 'Incident Containment & Reporting', 'Security Hygiene Checklists', 'Certification Practice Assessments']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Network Traffic Investigation & Report',
        description: 'Analyze recorded network packet captures to trace unauthorized transfers and write a clear remediation summary.',
        tags: ['Wireshark', 'Network Defense', 'Investigation']
      },
      {
        title: 'Web Application Security Audit & Fix Lab',
        description: 'Inspect a demo web application, identify key OWASP gaps, and document defensive code patches.',
        tags: ['Web Security', 'OWASP', 'Remediation']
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
      'Network Forensics', 'SOC Operations & SIEM', 'OWASP AppSec Remediation', 'Cloud & IAM Security', 'Incident Response Playbooks', 'Threat Hunting', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Wireshark', 'Linux Hardening', 'Nmap & Burp Suite', 'SIEM / Splunk / Wazuh Concepts', 'OpenSSL', 'Cloud IAM'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations, Linux & Networking Core',
        description: 'Establish computer operation fundamentals, Linux administration, and TCP/IP networking.',
        topics: ['Foundational Computer Operation Sessions', 'Linux File Systems, Services & Firewalls', 'TCP/IP, DNS, Routing & Subnets', 'Packet Captures with Wireshark']
      },
      {
        title: 'Module 2: Defensive Web Security, Cryptography & IAM',
        description: 'Defend modern applications against exploitation and enforce zero-trust identity controls.',
        topics: ['OWASP Top 10 Exploitation & Patching', 'Auth, OAuth2, JWT & MFA Security', 'PKI, TLS & Cryptographic Best Practices', 'API Security & Rate Limiting']
      },
      {
        title: 'Module 3: SOC Operations, SIEM Monitoring & Threat Detection',
        description: 'Detect intrusions across endpoints and networks using structured SOC triage workflows.',
        topics: ['SIEM Log Ingestion & Correlation Rules', 'Alert Triage & False-Positive Filtering', 'Endpoint Detection & Malware Indicators', 'MITRE ATT&CK Defensive Mapping']
      },
      {
        title: 'Module 4: Incident Response, Cloud Security & Compliance',
        description: 'Execute containment playbooks and harden cloud infrastructure configurations.',
        topics: ['Incident Containment & Forensics Reports', 'Cloud IAM & Security Group Hardening', 'Container & Secrets Scanning', 'Security Governance & Risk Audits']
      },
      {
        title: 'Module 5: Career Transition Services & Security Interview Accelerator',
        description: 'Comprehensive job-readiness support tailored to cybersecurity hiring workflows.',
        topics: ['Resume & Cover Letter Writing', 'LinkedIn & GitHub Security Portfolio Optimization', 'SOC Scenario Mock Interviews & Screening Tests', 'Profile Marketing & Certification Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'SOC Incident Triage & Threat Detection Lab',
        description: 'Investigate a simulated multi-stage intrusion using SIEM alerts and Wireshark logs, producing an executive incident report.',
        tags: ['SIEM', 'Wireshark', 'Incident Response', 'MITRE ATT&CK']
      },
      {
        title: 'Hardened Cloud & Web Application Security Audit',
        description: 'Perform vulnerability scanning, patch OWASP weaknesses, and implement automated security checks and IAM rules.',
        tags: ['AppSec', 'Cloud IAM', 'Linux', 'Audit']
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
      'Foundational Computer Ops', 'Linux Commands', 'Docker Containers', 'GitHub Actions CI/CD', 'Cloud Fundamentals', 'Terraform Basics', 'Certification Support'
    ]),
    tools_technologies: JSON.stringify([
      'Linux', 'Docker', 'GitHub Actions', 'Terraform', 'Nginx', 'Cloud Virtual Machines'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Linux Terminal',
        description: 'Start from core computer workflows and build confidence navigating Linux servers.',
        topics: ['Foundational Computer Operation Sessions', 'Linux File System & Permissions', 'SSH Keys & Remote Server Access', 'Shell Scripting Essentials']
      },
      {
        title: 'Module 2: Containerization with Docker',
        description: 'Package software consistently so applications run cleanly everywhere.',
        topics: ['Containers vs. Virtual Machines', 'Writing Clean Dockerfiles', 'Managing Images & Volumes', 'Multi-Container Stacks with Docker Compose']
      },
      {
        title: 'Module 3: Automated CI/CD with GitHub Actions',
        description: 'Automate testing, building, and deploying updates on every code push.',
        topics: ['Git Branching & Pull Request Flows', 'Building GitHub Actions Workflows', 'Automated Testing & Linting Checks', 'Continuous Deployment to Cloud Servers']
      },
      {
        title: 'Module 4: Cloud Networking, Monitoring & Certification Prep',
        description: 'Configure virtual networks, reverse proxies, server alerts, and certification practice.',
        topics: ['VPCs, Subnets & Firewall Rules', 'Nginx Reverse Proxy & Free SSL', 'Intro to Terraform Infrastructure Files', 'Cloud Certification Exam Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Automated Web Deployment Pipeline',
        description: 'A GitHub Actions pipeline that automatically runs tests, builds a Docker image, and deploys to a cloud VM.',
        tags: ['GitHub Actions', 'Docker', 'CI/CD', 'Linux']
      },
      {
        title: 'Hardened Cloud Server with SSL & Monitoring',
        description: 'A cloud server hosting a containerized service behind Nginx HTTPS with automated health alerts.',
        tags: ['Cloud', 'Linux', 'Nginx', 'Monitoring']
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
      'Linux & Networking', 'Docker & Kubernetes', 'Terraform (IaC)', 'AWS / Cloud Architecture', 'CI/CD Automation', 'Observability & SRE', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS / Cloud VMs', 'Prometheus & Grafana'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations, Linux & Networking',
        description: 'Master operating system workflows, bash scripting, process management, and cloud networking.',
        topics: ['Foundational Computer Operation Sessions', 'Linux Administration & Shell Scripting', 'DNS, TCP/IP, Load Balancing & TLS', 'Git Workflows & SSH Hardening']
      },
      {
        title: 'Module 2: Containers & Production Kubernetes Orchestration',
        description: 'Build optimized multi-stage Docker images and deploy workloads on Kubernetes clusters.',
        topics: ['Production Dockerfile Optimization', 'Kubernetes Pods, Deployments & Services', 'Ingress Controllers & ConfigMaps/Secrets', 'Auto-Scaling & Rolling Updates']
      },
      {
        title: 'Module 3: Infrastructure as Code (Terraform) & Cloud Architecture',
        description: 'Automate cloud VPCs, compute clusters, managed databases, and IAM permissions via code.',
        topics: ['Terraform Modules, State & Workspaces', 'Designing Fault-Tolerant Cloud VPCs', 'IAM Least-Privilege & Secrets Management', 'Cloud Cost & Security Optimization']
      },
      {
        title: 'Module 4: CI/CD Pipelines & Observability (Monitoring / Logging)',
        description: 'Create end-to-end delivery automation with metrics, alerts, and incident recovery.',
        topics: ['Multi-Stage CI/CD with Automated Security Scans', 'Blue-Green & Canary Releases', 'Metrics & Dashboards with Prometheus & Grafana', 'Log Aggregation & SLO Alerting']
      },
      {
        title: 'Module 5: Career Transition Services & DevOps Interview Accelerator',
        description: 'Dedicated career coaching to position your cloud portfolio and pass engineering interviews.',
        topics: ['Resume & Cover Letter Writing', 'LinkedIn & GitHub Architecture Showcase Optimization', 'Technical Screening Tests & Mock System Design Interviews', 'Profile Marketing & Certification Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Terraform + Kubernetes Production Cluster Deployment',
        description: 'Provision cloud VPC infrastructure with Terraform and deploy auto-scaling microservices on Kubernetes with CI/CD.',
        tags: ['Terraform', 'Kubernetes', 'GitHub Actions', 'Cloud']
      },
      {
        title: 'Full-Observability DevOps Pipeline with Monitoring Alerts',
        description: 'Containerized service stack monitored by Prometheus & Grafana dashboards with automated pipeline verification.',
        tags: ['Docker', 'Prometheus', 'Grafana', 'CI/CD']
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
      'Foundational Computer Ops', 'Python & FastAPI', 'Prompt & Context Engineering', 'LLM APIs', 'RAG & Vector Search', 'AI Workflow Agents', 'Certification Readiness'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'FastAPI', 'OpenAI / Gemini APIs', 'Vector DBs', 'Docker Basics', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations & Python API Basics',
        description: 'Establish computer operation workflows, terminal essentials, Python scripting, and GitHub versioning.',
        topics: ['Foundational Computer Operation Sessions', 'Terminal Navigation & Environment Setup', 'Python Foundations & HTTP Requests', 'Building Your First FastAPI Endpoint']
      },
      {
        title: 'Module 2: Prompt Engineering & Structured LLM Applications',
        description: 'Build reliable LLM backends with schema-validated JSON responses and streaming UIs.',
        topics: ['System Prompts & Context Design', 'Structured Outputs & Tool Calling', 'Calling Foundation Model APIs in Python', 'Handling Rate Limits & Errors Cleanly']
      },
      {
        title: 'Module 3: Retrieval-Augmented Generation (RAG) & Vector Search',
        description: 'Connect AI models to custom documents so answers stay accurate and grounded.',
        topics: ['Document Chunking & Text Embeddings', 'Storing & Querying Vector Databases', 'Building Grounded Q&A Assistants', 'Reducing Hallucinations with Citations']
      },
      {
        title: 'Module 4: AI Agents, Evaluation & Certification Prep',
        description: 'Create multi-step tool-using agents and prepare for Applied AI industry certifications.',
        topics: ['Building Tool-Using AI Workflows', 'Testing Answer Quality & Latency', 'Deploying Live Demo Apps', 'Industry Certification Exam Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Company Knowledge Base RAG Assistant',
        description: 'An AI assistant that indexes PDFs and handbooks into a vector database to answer questions with exact page citations.',
        tags: ['Python', 'RAG', 'Vector DB', 'FastAPI']
      },
      {
        title: 'Automated Support Triage & Tool Agent',
        description: 'An LLM workflow that classifies customer tickets, drafts structured replies, and triggers API lookups safely.',
        tags: ['LLM APIs', 'Tool Calling', 'Agents', 'Python']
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
      'Production LLM Systems', 'Hybrid RAG & Reranking', 'Multi-Agent Orchestration', 'AI Evals & Guardrails', 'FastAPI & Docker Cloud Deploy', 'Tracing & Observability', 'Career Transition Services'
    ]),
    tools_technologies: JSON.stringify([
      'Python 3.12', 'Gemini / OpenAI APIs', 'FastAPI', 'pgvector / Qdrant', 'LangGraph', 'Docker & Cloud VMs', 'GitHub'
    ]),
    curriculum_modules: JSON.stringify([
      {
        title: 'Module 1: Foundational Computer Operations, Linux & Software Engineering Core',
        description: 'Build solid computer operation habits, terminal mastery, Git collaboration, and asynchronous Python backends.',
        topics: ['Foundational Computer Operation Sessions', 'Linux CLI & Environment Management', 'Async Python, Pydantic & Type Safety', 'FastAPI Production Services']
      },
      {
        title: 'Module 2: Foundation Model APIs, Tool Use & Context Engineering',
        description: 'Engineer resilient LLM gateways with structured schemas, function calling, caching, and fallback routing.',
        topics: ['Prompt Architecture & Context Windows', 'Deterministic JSON & Function Calling', 'Streaming Responses & Model Routing', 'Token Budgeting & Latency Optimization']
      },
      {
        title: 'Module 3: Production Hybrid RAG, Indexing & Semantic Search',
        description: 'Build high-precision enterprise retrieval systems with hybrid search, metadata filters, and reranking.',
        topics: ['Advanced Ingestion for PDFs, Tables & Code', 'Vector Databases (pgvector / Qdrant)', 'Hybrid Search (Dense + BM25) & Rerankers', 'Grounded Citations & Access-Controlled Search']
      },
      {
        title: 'Module 4: Multi-Agent Orchestration, Evals, Guardrails & Cloud Deploy',
        description: 'Orchestrate stateful AI agents backed by automated eval harnesses, guardrails, observability, and Docker CI/CD.',
        topics: ['Stateful Multi-Agent Graphs (LangGraph)', 'Automated LLM-as-a-Judge Evaluation Suites', 'Prompt Injection Defense & PII Guardrails', 'Tracing, Docker Containerization & Cloud Deploy']
      },
      {
        title: 'Module 5: Career Transition Services & Applied AI Interview Accelerator',
        description: 'Complete job-readiness services tailored for Applied AI Engineer and AI Product Engineer hiring.',
        topics: ['Resume & Cover Letter Writing', 'LinkedIn & GitHub AI Portfolio Optimization', 'AI System Design & Technical Screening Drills', 'Profile Marketing & Certification Support']
      }
    ]),
    sample_projects: JSON.stringify([
      {
        title: 'Production Multi-Agent Research & Operations Copilot',
        description: 'Stateful multi-agent system with hybrid RAG search, human-in-the-loop approval gates, tracing, and Dockerized FastAPI deployment.',
        tags: ['LangGraph', 'Hybrid RAG', 'FastAPI', 'Docker']
      },
      {
        title: 'LLM Evaluation Harness & Guardrailed Gateway',
        description: 'Automated test suite measuring groundedness, latency, and injection safety across model versions before CI/CD release.',
        tags: ['AI Evals', 'Guardrails', 'Python', 'CI/CD']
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
  }
];

export function ensureDualTrackPrograms() {
  initDatabase();
  const upsertProgram = db.prepare(`
    INSERT INTO programs (
      id, title, category, level, short_description, full_overview,
      who_is_it_for, prerequisites, learning_objectives, skills_covered,
      tools_technologies, curriculum_modules, sample_projects,
      learning_methodology, mentorship_support, assessment_approach,
      career_pathways, placement_support_info, learning_format, featured, published
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      category = excluded.category,
      level = excluded.level,
      short_description = excluded.short_description,
      full_overview = excluded.full_overview,
      who_is_it_for = excluded.who_is_it_for,
      prerequisites = excluded.prerequisites,
      learning_objectives = excluded.learning_objectives,
      skills_covered = excluded.skills_covered,
      tools_technologies = excluded.tools_technologies,
      curriculum_modules = excluded.curriculum_modules,
      sample_projects = excluded.sample_projects,
      learning_methodology = excluded.learning_methodology,
      mentorship_support = excluded.mentorship_support,
      assessment_approach = excluded.assessment_approach,
      career_pathways = excluded.career_pathways,
      placement_support_info = excluded.placement_support_info,
      learning_format = excluded.learning_format,
      featured = excluded.featured,
      published = excluded.published,
      updated_at = CURRENT_TIMESTAMP
  `);

  const migrateLegacy = db.transaction(() => {
    for (const p of programsData) {
      upsertProgram.run(
        p.id, p.title, p.category, p.level, p.short_description, p.full_overview,
        p.who_is_it_for, p.prerequisites, p.learning_objectives, p.skills_covered,
        p.tools_technologies, p.curriculum_modules, p.sample_projects,
        p.learning_methodology, p.mentorship_support, p.assessment_approach,
        p.career_pathways, p.placement_support_info, p.learning_format, p.featured, p.published
      );
    }

    const legacyMap: Record<string, string> = {
      'ai-and-machine-learning': 'ai-and-machine-learning-learners',
      'data-science-and-analytics': 'data-science-and-analytics-learners',
      'cybersecurity-fundamentals': 'cybersecurity-fundamentals-learners',
      'cloud-computing-and-devops': 'cloud-computing-and-devops-learners'
    };

    db.pragma('foreign_keys = OFF');
    for (const [oldId, newId] of Object.entries(legacyMap)) {
      db.prepare('UPDATE student_enrollments SET program_id = ? WHERE program_id = ?').run(newId, oldId);
      db.prepare('UPDATE student_assignments SET program_id = ? WHERE program_id = ?').run(newId, oldId);
      db.prepare('DELETE FROM programs WHERE id = ?').run(oldId);
    }
    db.pragma('foreign_keys = ON');
  });

  migrateLegacy();
}

export function seedDatabase(cleanExisting = false) {
  initDatabase();

  console.log('Seeding database with compliant, production-grade initial data...');

  // 1. Clean existing seed data if requested
  if (cleanExisting) {
    db.exec(`
      PRAGMA foreign_keys = OFF;
      DELETE FROM student_assignments;
      DELETE FROM student_enrollments;
      DELETE FROM leads;
      DELETE FROM testimonials;
      DELETE FROM announcements;
      DELETE FROM faqs;
      DELETE FROM blogs;
      DELETE FROM programs;
      DELETE FROM users;
      PRAGMA foreign_keys = ON;
    `);
  }

  // 2. Insert Users (Admin & Student)
  const salt = bcrypt.genSaltSync(10);
  const adminPasswordHash = bcrypt.hashSync('AdminPass123!', salt);
  const studentPasswordHash = bcrypt.hashSync('StudentPass123!', salt);

  const adminId = 'usr_admin_' + uuidv4().slice(0, 8);
  const studentId = 'usr_student_' + uuidv4().slice(0, 8);

  const insertUser = db.prepare(`
    INSERT INTO users (id, email, password_hash, name, role, bio, phone)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insertUser.run(
    adminId,
    'admin@madyanholdings.com',
    adminPasswordHash,
    'Madyan Administrator',
    'admin',
    'System Administrator & Operations Lead',
    '+1 (307) 317-7151'
  );

  insertUser.run(
    studentId,
    'student@madyanholdings.com',
    studentPasswordHash,
    'Alex Morgan',
    'student',
    'Learner focusing on Artificial Intelligence & Machine Learning',
    '+1 (307) 317-7151'
  );

  // 3. Insert Programs
  const insertProgram = db.prepare(`
    INSERT INTO programs (
      id, title, category, level, short_description, full_overview,
      who_is_it_for, prerequisites, learning_objectives, skills_covered,
      tools_technologies, curriculum_modules, sample_projects,
      learning_methodology, mentorship_support, assessment_approach,
      career_pathways, placement_support_info, learning_format, featured, published
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

for (const p of programsData) {
  insertProgram.run(
    p.id, p.title, p.category, p.level, p.short_description, p.full_overview,
    p.who_is_it_for, p.prerequisites, p.learning_objectives, p.skills_covered,
    p.tools_technologies, p.curriculum_modules, p.sample_projects,
    p.learning_methodology, p.mentorship_support, p.assessment_approach,
    p.career_pathways, p.placement_support_info, p.learning_format, p.featured, p.published
  );
}

// 4. Insert Educational Blogs & Resources
const insertBlog = db.prepare(`
  INSERT INTO blogs (id, slug, title, category, tags, read_time, summary, content, author_name, author_role, published)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const blogsData = [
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

for (const b of blogsData) {
  insertBlog.run(b.id, b.slug, b.title, b.category, b.tags, b.read_time, b.summary, b.content, b.author_name, b.author_role, b.published);
}

// 5. Insert FAQs (Compliant: NO pricing, NO placement guarantees, informative)
const insertFaq = db.prepare(`
  INSERT INTO faqs (id, category, question, answer, order_num)
  VALUES (?, ?, ?, ?, ?)
`);

const faqsData = [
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

for (const f of faqsData) {
  insertFaq.run(f.id, f.category, f.question, f.answer, f.order_num);
}

// 6. Insert Announcements
const insertAnnouncement = db.prepare(`
  INSERT INTO announcements (id, title, badge, link_url, is_active)
  VALUES (?, ?, ?, ?, ?)
`);

insertAnnouncement.run(
  'ann_1',
  'Advising Sessions Open: Explore our newly expanded practical tech curricula for 2026',
  'New Updates',
  '/programs',
  1
);

// 7. Insert Initial Leads / Enquiries (for Admin demonstration)
const insertLead = db.prepare(`
  INSERT INTO leads (id, name, email, phone, program_of_interest, current_experience, preferred_contact, message, status, notes)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const initialLeads = [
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

for (const l of initialLeads) {
  insertLead.run(l.id, l.name, l.email, l.phone, l.program_of_interest, l.current_experience, l.preferred_contact, l.message, l.status, l.notes);
}

// 8. Enroll student Alex Morgan into 'ai-and-machine-learning-learners'
const enrollmentId = 'enr_' + uuidv4().slice(0, 8);
db.prepare(`
  INSERT INTO student_enrollments (id, user_id, program_id, progress_percent)
  VALUES (?, ?, ?, ?)
`).run(enrollmentId, studentId, 'ai-and-machine-learning-learners', 42);

// 9. Insert Sample Assignment for Student
db.prepare(`
  INSERT INTO student_assignments (id, user_id, program_id, title, description, submission_link, notes, status, feedback, score)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`).run(
  'asg_' + uuidv4().slice(0, 8),
  studentId,
  'ai-and-machine-learning-learners',
  'Milestone 2: Scikit-Learn Model Pipeline & Feature Evaluation',
  'Implement an end-to-end classification pipeline evaluating accuracy, precision, and recall on customer data.',
  'https://github.com/example/ai-pipeline-submission',
  'Completed all stretch challenges including hyperparameter tuning.',
  'Reviewed',
  'Clean data preprocessing and modular model evaluation architecture. Excellent documentation.',
  '96 / 100'
);

db.prepare(`
  INSERT INTO student_assignments (id, user_id, program_id, title, description, submission_link, notes, status)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`).run(
  'asg_' + uuidv4().slice(0, 8),
  studentId,
  'ai-and-machine-learning-learners',
  'Milestone 3: FastAPI Model Serving & Containerized Endpoint',
  'Build and containerize an asynchronous REST API that loads the trained model and returns real-time predictions.',
  '',
  '',
  'Pending'
);

  console.log('Database seeded successfully with compliant, rich production data!');
  console.log('Admin account: admin@madyanholdings.com / AdminPass123!');
  console.log('Student account: student@madyanholdings.com / StudentPass123!');
}

// Auto-run if executed as script
const isMain = process.argv[1] && (
  process.argv[1].endsWith('seed.ts') || 
  process.argv[1].endsWith('seed.js') || 
  process.argv[1].includes('seed')
);

if (isMain) {
  seedDatabase(true);
}
