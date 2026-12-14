export interface OfferedDomainOption {
  label: string;
  category: string;
  shortDesc: string;
}

export interface ProgramTrackOption {
  value: string;
  shortTitle: string;
  duration: string;
  label: string;
  description: string;
  services: string[];
}

export const OFFERED_DOMAINS: OfferedDomainOption[] = [
  {
    label: 'Artificial Intelligence & Machine Learning',
    category: 'Artificial Intelligence and Machine Learning',
    shortDesc: 'Python, predictive ML, deep learning foundations & LLM gateways',
  },
  {
    label: 'Data Science & Business Analytics',
    category: 'Data Science',
    shortDesc: 'SQL, dbt, A/B experimentation, BI dashboards & AI-assisted analytics',
  },
  {
    label: 'Cyber Security',
    category: 'Cybersecurity',
    shortDesc: 'Linux hardening, packet forensics, SIEM & AI-augmented SecOps',
  },
  {
    label: 'Cloud & DevOps',
    category: 'Cloud Computing and DevOps',
    shortDesc: 'AWS multi-AZ, Terraform, Kubernetes, CI/CD & AIOps observability',
  },
  {
    label: 'Applied AI Engineer',
    category: 'Applied AI Engineer',
    shortDesc: 'Production LLM APIs, hybrid RAG, evals, guardrails & deployment',
  },
  {
    label: 'Agentic AI',
    category: 'Agentic AI',
    shortDesc: 'Autonomous tool-using agents, MCP servers, n8n workflows & 8 live builds',
  },
];

export const DOMAIN_LABELS_BY_CATEGORY: Record<string, string> = OFFERED_DOMAINS.reduce(
  (acc, item) => {
    acc[item.category] = item.label;
    return acc;
  },
  {} as Record<string, string>
);

export const LEARNERS_SERVICES_OFFERED: string[] = [
  'Live Training (Recording & Transcript available)',
  'Flexible Schedule at weekend classes (Saturday & Sunday).',
  'Session Duration: 1.5 - 2 hours each class',
  'Basic to Advance coverage with basic computer operating classes to begin with.',
  'Live-Projects/Labs/Hands-on experience.',
  'Access to Live recordings and other study material.',
  'International Certification Support',
];

export const SKILL_TO_SCALE_SERVICES_OFFERED: string[] = [
  'Live Training (Recording & Transcript available)',
  'Flexible Schedule at weekend classes (Saturday & Sunday).',
  'Session Duration: 1.5 - 2 hours each class',
  'Basic to Advance coverage with basic computer operating classes to begin with.',
  'Live-Projects/Labs/Hands-on experience.',
  'Access to Live recordings and other study material.',
  'Career Transition Services (Mock Interview Drills / Screening Tests / Profile Marketing / LinkedIn & GitHub optimization / Resume & Cover Letter writing)',
  'International Certification Support',
  'Post-Placement support up to 6 months.',
];

export const PROGRAM_TRACKS: ProgramTrackOption[] = [
  {
    value: "Learner's Program (6–9 Months)",
    shortTitle: "Learner's Program",
    duration: '6-9 Months',
    label: "1) Learner's Program — Duration: 6-9 Months",
    description:
      'Designed for beginners and working professionals building practical engineering mastery on weekends.',
    services: LEARNERS_SERVICES_OFFERED,
  },
  {
    value: 'Skill-to-Scale Program (12–15 Months)',
    shortTitle: 'Skill-to-Scale Program',
    duration: '12-15 Months',
    label: '2) Skill-to-Scale Program — Duration: 12-15 Months',
    description:
      'Complete technical track paired with Career Transition Services, Certification Support & Post-Placement Support up to 6 months.',
    services: SKILL_TO_SCALE_SERVICES_OFFERED,
  },
];

export function formatTrackAndDomainSelection(track: string, domain: string): string {
  if (!track && !domain) return 'General Advising';
  if (!track) return domain;
  if (!domain) return track;
  return `${domain} — ${track}`;
}
