export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalUrl: string;
  noindex?: boolean;
}

export const SITE_ORIGIN = 'https://madyanholdings.com';

export function truncateText(str: string, maxLen: number): string {
  const clean = (str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export const PROGRAM_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  'ai-and-machine-learning-learners': {
    title: 'AI & ML Fundamentals Program | Astra Pathways',
    description:
      'Build Python, statistical analysis, supervised ML, and neural network skills in live weekend labs with 1-on-1 reviews and cert prep.',
  },
  'ai-and-machine-learning-skill-to-scale': {
    title: 'AI & ML: Skill-to-Scale Program | Astra Pathways',
    description:
      'Complete 12–15 month AI & Machine Learning roadmap combining production models, mock interviews, resume coaching, and career transition support.',
  },
  'data-science-and-analytics-learners': {
    title: 'Data Science Fundamentals Program | Astra Pathways',
    description:
      'Master SQL, Python, statistics, Power BI, Tableau, and AI-assisted analytics in live weekend sessions with portfolio labs and cert prep.',
  },
  'data-science-and-analytics-skill-to-scale': {
    title: 'Data Science: Skill-to-Scale | Astra Pathways',
    description:
      'Advance from SQL and Python EDA to dimensional modeling, forecasting, AI Text-to-SQL copilots, and full career transition coaching.',
  },
  'cybersecurity-fundamentals-learners': {
    title: 'Cybersecurity Fundamentals Program | Astra Pathways',
    description:
      'Learn Linux hardening, packet forensics, OWASP web defense, encryption, and AI-assisted SIEM triage in weekend hands-on security labs.',
  },
  'cybersecurity-fundamentals-skill-to-scale': {
    title: 'Cybersecurity: Skill-to-Scale | Astra Pathways',
    description:
      'Full 12–15 month blue-team curriculum covering SIEM Sigma detection, MITRE ATT&CK, cloud IAM security, CySA+ prep, and interview coaching.',
  },
  'cloud-computing-and-devops-learners': {
    title: 'Cloud & DevOps Fundamentals | Astra Pathways',
    description:
      'Master Linux, Docker containers, GitHub Actions CI/CD, AWS networking, Terraform basics, and AIOps monitoring on weekends.',
  },
  'cloud-computing-and-devops-skill-to-scale': {
    title: 'Cloud & DevOps: Skill-to-Scale | Astra Pathways',
    description:
      'Build multi-AZ AWS Terraform infra, Kubernetes Helm clusters, ArgoCD GitOps, SRE observability, and prepare for AWS & CKA certifications.',
  },
  'applied-ai-engineer-learners': {
    title: 'Applied AI Engineer Fundamentals | Astra Pathways',
    description:
      'Build real-world LLM apps, citation-grounded RAG pipelines, tool-calling AI agents, and Dockerized FastAPI services on weekends.',
  },
  'applied-ai-engineer-skill-to-scale': {
    title: 'Applied AI: Skill-to-Scale | Astra Pathways',
    description:
      'Engineer production hybrid RAG, LangGraph agents, MCP integrations, automated RAGAS evals, safety guardrails, and interview readiness.',
  },
  'agentic-ai-learners': {
    title: 'Agentic AI Fundamentals Program | Astra Pathways',
    description:
      'Build autonomous tool-using AI agents, grounded RAG assistants, MCP servers, and n8n workflows across 12 modules and 8 live builds.',
  },
  'agentic-ai-skill-to-scale': {
    title: 'Agentic AI: Skill-to-Scale Program | Astra Pathways',
    description:
      'Master Agentic AI across 12 engineering modules, 8 evaluated portfolio builds, Career Transition Services, and post-placement support.',
  },
};

export function formatProgramSeo(program: {
  id?: string;
  title?: string;
  short_description?: string;
}): PageSeoConfig {
  const id = program.id || '';
  const override = PROGRAM_SEO_OVERRIDES[id];
  if (override) {
    return {
      title: override.title,
      description: override.description,
      canonicalUrl: `${SITE_ORIGIN}/programs/${id}`,
    };
  }
  const cleanTitle = (program.title || 'Training Program')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*—\s*Learner'?s Program/i, ' Fundamentals')
    .replace(/\s*—\s*Skill-to-Scale Program/i, ': Skill-to-Scale')
    .trim();
  const suffix = ' | Astra Pathways';
  const maxBase = 60 - suffix.length;
  const finalTitle = `${truncateText(cleanTitle, maxBase)}${suffix}`;
  const desc = truncateText(
    program.short_description ||
      'Hands-on technical training through live weekend labs, portfolio systems, and mentor feedback.',
    155
  );
  return {
    title: finalTitle,
    description: desc,
    canonicalUrl: `${SITE_ORIGIN}/programs/${id}`,
  };
}

export function formatBlogSeo(blog: {
  slug?: string;
  title?: string;
  summary?: string;
}): PageSeoConfig {
  const slug = blog.slug || '';
  const suffix = ' | Astra Pathways';
  const maxBase = 60 - suffix.length;
  const finalTitle = `${truncateText(blog.title || 'Technical Guide', maxBase)}${suffix}`;
  const desc = truncateText(
    blog.summary ||
      'Technical career guides, system design tutorials, and curriculum articles by Astra Pathways faculty.',
    155
  );
  return {
    title: finalTitle,
    description: desc,
    canonicalUrl: `${SITE_ORIGIN}/resources/${slug}`,
  };
}

const STATIC_ROUTES: Record<string, PageSeoConfig> = {
  '/': {
    title: 'Astra Pathways | Practical AI, Cloud & DevOps Labs',
    description:
      'Master AI, Cloud, Data Science, and Cybersecurity with live weekend labs, 1-on-1 mentor code reviews, and structured career preparation.',
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  '/programs': {
    title: 'Tech Programs & Tracks | Astra Pathways',
    description:
      'Explore 12 weekend programs across AI, Data Science, Cybersecurity, Cloud & DevOps, Applied AI, and Agentic AI.',
    canonicalUrl: `${SITE_ORIGIN}/programs`,
  },
  '/about': {
    title: 'About Astra Pathways | Live Technical Labs & Mentors',
    description:
      'Learn about Astra Pathways and Madyan Holdings: practical curriculum engineering, milestone code reviews, and transparent student outcomes.',
    canonicalUrl: `${SITE_ORIGIN}/about`,
  },
  '/learning-approach': {
    title: 'How You Learn: Labs & Mentorship | Astra Pathways',
    description:
      'Discover our six-step engineering pedagogy: weekend live classes, GitHub pull-request code reviews, deployed builds, and cert readiness.',
    canonicalUrl: `${SITE_ORIGIN}/learning-approach`,
  },
  '/career-support': {
    title: 'Career Support & Interview Prep | Astra Pathways',
    description:
      'Structured career transition support including resume writing, LinkedIn & GitHub audits, mock technical interviews, and screening prep.',
    canonicalUrl: `${SITE_ORIGIN}/career-support`,
  },
  '/resources': {
    title: 'Tech Career Guides & Articles | Astra Pathways',
    description:
      'Read engineering tutorials, AI system patterns, and career roadmaps authored by Astra Pathways technical instructors.',
    canonicalUrl: `${SITE_ORIGIN}/resources`,
  },
  '/faq': {
    title: 'FAQ: Enrollment, Refunds & Mentoring | Astra Pathways',
    description:
      'Clear answers on program tracks, weekend live schedule, computer prerequisites, tuition refunds, mentoring, and certification prep.',
    canonicalUrl: `${SITE_ORIGIN}/faq`,
  },
  '/contact': {
    title: 'Contact & Academic Advising | Astra Pathways',
    description:
      'Reach Astra Pathways academic advisors for syllabus walkthroughs, track selection, schedule flexibility, and enrollment questions.',
    canonicalUrl: `${SITE_ORIGIN}/contact`,
  },
  '/privacy': {
    title: 'Privacy Policy & Data Security | Astra Pathways',
    description:
      'How Madyan Holdings and Astra Pathways collect, store, protect, and govern student personal data and enrollment records.',
    canonicalUrl: `${SITE_ORIGIN}/privacy`,
  },
  '/terms': {
    title: 'Terms and Conditions | Astra Pathways',
    description:
      'Official enrollment agreement terms, educational transparency disclosures, payment plans, and governance for Astra Pathways students.',
    canonicalUrl: `${SITE_ORIGIN}/terms`,
  },
  '/cookies': {
    title: 'Cookie Policy | Astra Pathways',
    description:
      'Details on essential session storage and cookies used across the Astra Pathways website and student learning portal.',
    canonicalUrl: `${SITE_ORIGIN}/cookies`,
  },
  '/refunds': {
    title: 'Refund and Cancellation Policy | Astra Pathways',
    description:
      'Official 72-hour full refund window, pro-rated tuition formula, third-party finance terms, and cancellation steps for Astra Pathways.',
    canonicalUrl: `${SITE_ORIGIN}/refunds`,
  },
  '/dispute-resolution': {
    title: 'Dispute Resolution & Arbitration | Astra Pathways',
    description:
      'Formal 30-day informal resolution process, binding AAA arbitration terms in Wyoming, and 30-day opt-out instructions.',
    canonicalUrl: `${SITE_ORIGIN}/dispute-resolution`,
  },
  '/forms': {
    title: 'Student Forms & Requests Hub | Astra Pathways',
    description:
      'Submit official Astra Pathways student requests including enrollment, inquiry, support, cancellation, refund, and placement forms.',
    canonicalUrl: `${SITE_ORIGIN}/forms`,
    noindex: true,
  },
  '/forms/inquiry': {
    title: 'Program Inquiry Form | Astra Pathways',
    description:
      'Request syllabus guidance, cohort start dates, and advisor consultation for Astra Pathways engineering tracks.',
    canonicalUrl: `${SITE_ORIGIN}/forms/inquiry`,
    noindex: true,
  },
  '/forms/enrollment': {
    title: 'Student Enrollment Form | Astra Pathways',
    description:
      'Complete official Astra Pathways student registration, select program track and cohort, and review required disclosures.',
    canonicalUrl: `${SITE_ORIGIN}/forms/enrollment`,
    noindex: true,
  },
  '/forms/query': {
    title: 'General Support & Query Form | Astra Pathways',
    description:
      'Open an academic, technical, or billing support ticket with the Astra Pathways student helpdesk.',
    canonicalUrl: `${SITE_ORIGIN}/forms/query`,
    noindex: true,
  },
  '/forms/cancellation': {
    title: 'Program Cancellation Form | Astra Pathways',
    description:
      'Submit an official cohort seat withdrawal or recurring billing cancellation notice to Astra Pathways.',
    canonicalUrl: `${SITE_ORIGIN}/forms/cancellation`,
    noindex: true,
  },
  '/forms/refund': {
    title: 'Tuition Refund Request Form | Astra Pathways',
    description:
      'Submit transaction verification and payment details for an eligible Astra Pathways tuition refund.',
    canonicalUrl: `${SITE_ORIGIN}/forms/refund`,
    noindex: true,
  },
  '/forms/complaint': {
    title: 'Complaint & Dispute Form | Astra Pathways',
    description:
      'Initiate formal informal dispute resolution with Astra Pathways and Madyan Holdings administration.',
    canonicalUrl: `${SITE_ORIGIN}/forms/complaint`,
    noindex: true,
  },
  '/forms/placement-assistance': {
    title: 'Placement Assistance Form | Astra Pathways',
    description:
      'Request 1-on-1 resume reviews, GitHub critiques, LinkedIn polish, and mock interview drills.',
    canonicalUrl: `${SITE_ORIGIN}/forms/placement-assistance`,
    noindex: true,
  },
  '/student/login': {
    title: 'Student Portal Sign In | Astra Pathways',
    description:
      'Sign in or register for the Astra Pathways Student Learning Portal to access enrolled tracks and milestone assignments.',
    canonicalUrl: `${SITE_ORIGIN}/student/login`,
    noindex: true,
  },
  '/admin/login': {
    title: 'Admin Console Sign In | Astra Pathways',
    description:
      'Restricted administrative console access for Astra Pathways academic directors and operations managers.',
    canonicalUrl: `${SITE_ORIGIN}/admin/login`,
    noindex: true,
  },
};

const ALIAS_CANONICAL_MAP: Record<string, string> = {
  '/inquiry': '/forms/inquiry',
  '/enrollment': '/forms/enrollment',
  '/query': '/forms/query',
  '/cancellation': '/forms/cancellation',
  '/refund': '/forms/refund',
  '/refund-request': '/forms/refund',
  '/complaint': '/forms/complaint',
  '/dispute': '/forms/complaint',
  '/placement-assistance': '/forms/placement-assistance',
};

const CATEGORY_SEO: Record<string, { title: string; description: string }> = {
  'Agentic AI': {
    title: 'Agentic AI Programs & Tracks | Astra Pathways',
    description:
      'Compare Learner’s and Skill-to-Scale Agentic AI tracks covering LLMs, RAG, MCP servers, n8n workflows, and 8 portfolio builds.',
  },
  'Applied AI Engineer': {
    title: 'Applied AI Engineer Programs | Astra Pathways',
    description:
      'Explore weekend Applied AI Engineer programs covering FastAPI LLM gateways, hybrid RAG, LangGraph agents, RAGAS evals, and deployment.',
  },
  'Artificial Intelligence and Machine Learning': {
    title: 'AI & Machine Learning Programs | Astra Pathways',
    description:
      'Browse Learner’s and Skill-to-Scale AI & Machine Learning tracks with Python, scikit-learn, neural networks, and mentor code reviews.',
  },
  'Cloud Computing and DevOps': {
    title: 'Cloud & DevOps Programs | Astra Pathways',
    description:
      'Compare Cloud & DevOps tracks covering Linux, Docker, GitHub Actions CI/CD, AWS Terraform, Kubernetes, and AIOps monitoring.',
  },
  Cybersecurity: {
    title: 'Cybersecurity Programs | Astra Pathways',
    description:
      'Browse defensive Cybersecurity programs covering Linux hardening, packet forensics, OWASP defense, SIEM rules, and Security+ prep.',
  },
  'Data Science': {
    title: 'Data Science & Analytics Programs | Astra Pathways',
    description:
      'Explore Data Science & Business Analytics tracks with SQL, Python, dbt, A/B experimentation, Power BI, Tableau, and AI copilots.',
  },
};

export function resolveStaticRouteSeo(pathname: string, search = ''): PageSeoConfig {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const aliased = ALIAS_CANONICAL_MAP[cleanPath] || cleanPath;

  const rawCategory =
    aliased === '/programs' && search
      ? (new URLSearchParams(search).get('category') || '').trim()
      : '';
  if (rawCategory && rawCategory !== 'All') {
    const known = CATEGORY_SEO[rawCategory];
    if (known) {
      return {
        title: known.title,
        description: known.description,
        canonicalUrl: `${SITE_ORIGIN}/programs`,
        noindex: false,
      };
    }
    const suffix = ' Programs | Astra Pathways';
    return {
      title: `${truncateText(rawCategory, 60 - suffix.length)}${suffix}`,
      description: truncateText(
        `Explore Astra Pathways ${rawCategory} training tracks with live weekend classes, real labs, and certification support.`,
        155
      ),
      canonicalUrl: `${SITE_ORIGIN}/programs`,
      noindex: false,
    };
  }

  if (STATIC_ROUTES[aliased]) {
    return STATIC_ROUTES[aliased];
  }

  if (aliased.startsWith('/programs/')) {
    const slug = aliased.replace('/programs/', '');
    return formatProgramSeo({ id: slug });
  }

  if (aliased.startsWith('/resources/')) {
    const slug = aliased.replace('/resources/', '');
    return formatBlogSeo({ slug, title: slug.replace(/[-_]+/g, ' ') });
  }

  if (aliased.startsWith('/student/')) {
    return {
      title: 'Student Learning Portal | Astra Pathways',
      description: 'Access your Astra Pathways dashboard, active tracks, and project submissions.',
      canonicalUrl: `${SITE_ORIGIN}${aliased}`,
      noindex: true,
    };
  }

  if (aliased.startsWith('/admin/')) {
    return {
      title: 'Operations Console | Astra Pathways',
      description: 'Internal Astra Pathways administration and CRM portal.',
      canonicalUrl: `${SITE_ORIGIN}${aliased}`,
      noindex: true,
    };
  }

  return {
    title: 'Page Not Found | Astra Pathways',
    description: 'The requested page on Astra Pathways could not be found.',
    canonicalUrl: `${SITE_ORIGIN}${cleanPath}`,
    noindex: true,
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyDocumentSeo(seo: PageSeoConfig) {
  document.title = seo.title;
  upsertMetaTag('name', 'description', seo.description);
  upsertMetaTag('property', 'og:title', seo.title);
  upsertMetaTag('property', 'og:description', seo.description);
  upsertMetaTag('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');
  upsertCanonicalLink(seo.canonicalUrl);
}
