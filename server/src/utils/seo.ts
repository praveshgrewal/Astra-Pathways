import { blogsData, programsData } from '../data/seedCatalog.js';
import { espoGetAll } from '../services/espocrm.js';
import { mapBlogFromEspo, mapProgramFromEspo, resolveProgramSlug } from '../services/espoStore.js';

export interface ServerSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  noindex?: boolean;
}

export const SITE_ORIGIN = (
  process.env.PUBLIC_SITE_URL || 'https://madyanholdings.com'
).replace(/\/+$/, '');

function escapeHtmlAttr(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateText(str: string, maxLen: number): string {
  const clean = (str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

const PROGRAM_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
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

function formatProgramSeo(program: {
  id: string;
  title?: string;
  short_description?: string;
}): ServerSeoMeta {
  const override = PROGRAM_SEO_OVERRIDES[program.id];
  if (override) {
    return {
      title: override.title,
      description: override.description,
      canonicalUrl: `${SITE_ORIGIN}/programs/${program.id}`,
    };
  }
  const cleanTitle = (program.title || 'Training Program')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*—\s*Learner'?s Program/i, ' Fundamentals')
    .replace(/\s*—\s*Skill-to-Scale Program/i, ': Skill-to-Scale')
    .trim();
  const suffix = ' | Astra Pathways';
  const finalTitle = `${truncateText(cleanTitle, 60 - suffix.length)}${suffix}`;
  const desc = truncateText(
    program.short_description ||
      'Hands-on technical training through live weekend labs, portfolio systems, and mentor feedback.',
    155
  );
  return {
    title: finalTitle,
    description: desc,
    canonicalUrl: `${SITE_ORIGIN}/programs/${program.id}`,
  };
}

function formatBlogSeo(blog: {
  slug: string;
  title?: string;
  summary?: string;
}): ServerSeoMeta {
  const suffix = ' | Astra Pathways';
  const finalTitle = `${truncateText(blog.title || 'Technical Guide', 60 - suffix.length)}${suffix}`;
  const desc = truncateText(
    blog.summary ||
      'Technical career guides, system design tutorials, and curriculum articles by Astra Pathways faculty.',
    155
  );
  return {
    title: finalTitle,
    description: desc,
    canonicalUrl: `${SITE_ORIGIN}/resources/${blog.slug}`,
  };
}

const INDEXABLE_STATIC_ROUTES: Record<string, { title: string; description: string; priority: string }> = {
  '/': {
    title: 'Astra Pathways | Practical AI, Cloud & DevOps Labs',
    description:
      'Master AI, Cloud, Data Science, and Cybersecurity with live weekend labs, 1-on-1 mentor code reviews, and structured career preparation.',
    priority: '1.0',
  },
  '/programs': {
    title: 'Tech Programs & Tracks | Astra Pathways',
    description:
      'Explore 12 weekend programs across AI, Data Science, Cybersecurity, Cloud & DevOps, Applied AI, and Agentic AI.',
    priority: '0.9',
  },
  '/about': {
    title: 'About Astra Pathways | Live Technical Labs & Mentors',
    description:
      'Learn about Astra Pathways and Madyan Holdings: practical curriculum engineering, milestone code reviews, and transparent student outcomes.',
    priority: '0.8',
  },
  '/learning-approach': {
    title: 'How You Learn: Labs & Mentorship | Astra Pathways',
    description:
      'Discover our six-step engineering pedagogy: weekend live classes, GitHub pull-request code reviews, deployed builds, and cert readiness.',
    priority: '0.8',
  },
  '/career-support': {
    title: 'Career Support & Interview Prep | Astra Pathways',
    description:
      'Structured career transition support including resume writing, LinkedIn & GitHub audits, mock technical interviews, and screening prep.',
    priority: '0.8',
  },
  '/resources': {
    title: 'Tech Career Guides & Articles | Astra Pathways',
    description:
      'Read engineering tutorials, AI system patterns, and career roadmaps authored by Astra Pathways technical instructors.',
    priority: '0.8',
  },
  '/faq': {
    title: 'FAQ: Enrollment, Refunds & Mentoring | Astra Pathways',
    description:
      'Clear answers on program tracks, weekend live schedule, computer prerequisites, tuition refunds, mentoring, and certification prep.',
    priority: '0.8',
  },
  '/contact': {
    title: 'Contact & Academic Advising | Astra Pathways',
    description:
      'Reach Astra Pathways academic advisors for syllabus walkthroughs, track selection, schedule flexibility, and enrollment questions.',
    priority: '0.7',
  },
  '/privacy': {
    title: 'Privacy Policy & Data Security | Astra Pathways',
    description:
      'How Madyan Holdings and Astra Pathways collect, store, protect, and govern student personal data and enrollment records.',
    priority: '0.4',
  },
  '/terms': {
    title: 'Terms and Conditions | Astra Pathways',
    description:
      'Official enrollment agreement terms, educational transparency disclosures, payment plans, and governance for Astra Pathways students.',
    priority: '0.4',
  },
  '/cookies': {
    title: 'Cookie Policy | Astra Pathways',
    description:
      'Details on essential session storage and cookies used across the Astra Pathways website and student learning portal.',
    priority: '0.3',
  },
  '/refunds': {
    title: 'Refund and Cancellation Policy | Astra Pathways',
    description:
      'Official 72-hour full refund window, pro-rated tuition formula, third-party finance terms, and cancellation steps for Astra Pathways.',
    priority: '0.5',
  },
  '/dispute-resolution': {
    title: 'Dispute Resolution & Arbitration | Astra Pathways',
    description:
      'Formal 30-day informal resolution process, binding AAA arbitration terms in Wyoming, and 30-day opt-out instructions.',
    priority: '0.4',
  },
};

const NOINDEX_STATIC_ROUTES: Record<string, { title: string; description: string }> = {
  '/forms': {
    title: 'Student Forms & Requests Hub | Astra Pathways',
    description:
      'Submit official Astra Pathways student requests including enrollment, inquiry, support, cancellation, refund, and placement forms.',
  },
  '/forms/inquiry': {
    title: 'Program Inquiry Form | Astra Pathways',
    description:
      'Request syllabus guidance, cohort start dates, and advisor consultation for Astra Pathways engineering tracks.',
  },
  '/forms/enrollment': {
    title: 'Student Enrollment Form | Astra Pathways',
    description:
      'Complete official Astra Pathways student registration, select program track and cohort, and review required disclosures.',
  },
  '/forms/query': {
    title: 'General Support & Query Form | Astra Pathways',
    description:
      'Open an academic, technical, or billing support ticket with the Astra Pathways student helpdesk.',
  },
  '/forms/cancellation': {
    title: 'Program Cancellation Form | Astra Pathways',
    description:
      'Submit an official cohort seat withdrawal or recurring billing cancellation notice to Astra Pathways.',
  },
  '/forms/refund': {
    title: 'Tuition Refund Request Form | Astra Pathways',
    description:
      'Submit transaction verification and payment details for an eligible Astra Pathways tuition refund.',
  },
  '/forms/complaint': {
    title: 'Complaint & Dispute Form | Astra Pathways',
    description:
      'Initiate formal informal dispute resolution with Astra Pathways and Madyan Holdings administration.',
  },
  '/forms/placement-assistance': {
    title: 'Placement Assistance Form | Astra Pathways',
    description:
      'Request 1-on-1 resume reviews, GitHub critiques, LinkedIn polish, and mock interview drills.',
  },
  '/student/login': {
    title: 'Student Portal Sign In | Astra Pathways',
    description:
      'Sign in or register for the Astra Pathways Student Learning Portal to access enrolled tracks and milestone assignments.',
  },
  '/admin/login': {
    title: 'Admin Console Sign In | Astra Pathways',
    description:
      'Restricted administrative console access for Astra Pathways academic directors and operations managers.',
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

interface SeoCatalogCache {
  expiresAt: number;
  programs: Array<{ id: string; title: string; short_description: string; published: boolean }>;
  blogs: Array<{ slug: string; title: string; summary: string; published: boolean }>;
}

let catalogCache: SeoCatalogCache | null = null;

function mapFallbackPrograms() {
  return programsData
    .filter((p) => p.published !== 0)
    .map((p) => ({
      id: p.id,
      title: p.title,
      short_description: p.short_description,
      published: Boolean(p.published),
    }));
}

function mapFallbackBlogs() {
  return blogsData
    .filter((b) => b.published !== 0)
    .map((b) => ({
      slug: b.slug,
      title: b.title,
      summary: b.summary,
      published: Boolean(b.published),
    }));
}

async function getSeoCatalog(): Promise<SeoCatalogCache> {
  const now = Date.now();
  if (catalogCache && catalogCache.expiresAt > now) {
    return catalogCache;
  }

  try {
    const [progRecs, blogRecs] = await Promise.all([
      espoGetAll('CProgram', { maxSize: 200 }),
      espoGetAll('CBlog', { maxSize: 100 }),
    ]);

    const programs =
      progRecs.length > 0
        ? progRecs.map(mapProgramFromEspo).filter((p) => p.published)
        : mapFallbackPrograms();
    const blogs =
      blogRecs.length > 0
        ? blogRecs.map(mapBlogFromEspo).filter((b) => b.published)
        : mapFallbackBlogs();

    catalogCache = {
      expiresAt: now + 60_000,
      programs,
      blogs,
    };
    return catalogCache;
  } catch {
    return {
      expiresAt: now + 15_000,
      programs: mapFallbackPrograms(),
      blogs: mapFallbackBlogs(),
    };
  }
}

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

export async function resolveServerRouteSeo(
  pathname: string,
  query?: Record<string, unknown>
): Promise<ServerSeoMeta> {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const aliased = ALIAS_CANONICAL_MAP[cleanPath] || cleanPath;

  const rawCategory =
    aliased === '/programs' && typeof query?.category === 'string'
      ? query.category.trim()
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

  const indexableStatic = INDEXABLE_STATIC_ROUTES[aliased];
  if (indexableStatic) {
    return {
      title: indexableStatic.title,
      description: indexableStatic.description,
      canonicalUrl: `${SITE_ORIGIN}${aliased === '/' ? '/' : aliased}`,
      noindex: false,
    };
  }

  const noindexStatic = NOINDEX_STATIC_ROUTES[aliased];
  if (noindexStatic) {
    return {
      title: noindexStatic.title,
      description: noindexStatic.description,
      canonicalUrl: `${SITE_ORIGIN}${aliased}`,
      noindex: true,
    };
  }

  if (aliased.startsWith('/programs/')) {
    const slug = resolveProgramSlug(aliased.replace('/programs/', ''));
    const { programs } = await getSeoCatalog();
    const prog = programs.find((p) => p.id === slug);
    if (prog) {
      return formatProgramSeo(prog);
    }
    return {
      title: 'Program Not Found | Astra Pathways',
      description: 'The requested Astra Pathways curriculum track could not be found.',
      canonicalUrl: `${SITE_ORIGIN}${aliased}`,
      noindex: true,
    };
  }

  if (aliased.startsWith('/resources/')) {
    const slug = aliased.replace('/resources/', '');
    const { blogs } = await getSeoCatalog();
    const blog = blogs.find((b) => b.slug === slug);
    if (blog) {
      return formatBlogSeo(blog);
    }
    return {
      title: 'Article Not Found | Astra Pathways',
      description: 'The requested Astra Pathways technical article could not be found.',
      canonicalUrl: `${SITE_ORIGIN}${aliased}`,
      noindex: true,
    };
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

export async function generateSitemapXml(): Promise<string> {
  const { programs, blogs } = await getSeoCatalog();
  const urls: Array<{ loc: string; priority: string; changefreq: string }> = [];

  for (const [routePath, meta] of Object.entries(INDEXABLE_STATIC_ROUTES)) {
    urls.push({
      loc: `${SITE_ORIGIN}${routePath === '/' ? '/' : routePath}`,
      priority: meta.priority,
      changefreq: routePath === '/' || routePath === '/programs' ? 'weekly' : 'monthly',
    });
  }

  for (const p of programs) {
    urls.push({
      loc: `${SITE_ORIGIN}/programs/${p.id}`,
      priority: '0.8',
      changefreq: 'weekly',
    });
  }

  for (const b of blogs) {
    urls.push({
      loc: `${SITE_ORIGIN}/resources/${b.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
    });
  }

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function generateRobotsTxt(): string {
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

export function injectSeoIntoHtml(baseHtml: string, seo: ServerSeoMeta): string {
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeCanon = escapeHtmlAttr(seo.canonicalUrl);
  const robotsValue = seo.noindex ? 'noindex, nofollow' : 'index, follow';

  let out = baseHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );

  if (/<meta\s+name="robots"/i.test(out)) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />`
    );
  } else {
    out = out.replace('</head>', `  <meta name="robots" content="${robotsValue}" />\n  </head>`);
  }

  if (/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeCanon}" />`
    );
  } else {
    out = out.replace('</head>', `  <link rel="canonical" href="${safeCanon}" />\n  </head>`);
  }

  return out;
}
