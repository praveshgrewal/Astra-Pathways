import React, { useState, useEffect } from 'react';
import { Play, Pause, GitPullRequest, Check, Terminal } from 'lucide-react';

interface PipelinePreset {
  id: 'cloud' | 'rag' | 'cyber';
  label: string;
  program: string;
  title: string;
  desc: string;
  nodes: { step: string; label: string; detail: string }[];
  fileName: string;
  diffLines: { type: 'ctx' | 'del' | 'add'; text: string }[];
  mentorComment: string;
  testStatus: string;
}

const PRESETS: PipelinePreset[] = [
  {
    id: 'cloud',
    label: 'Cloud CI/CD',
    program: 'Cloud Computing & DevOps',
    title: 'Containerized service & automated pipeline',
    desc: 'Package Node/Python services in Docker containers with automated health probes and Kubernetes rollouts.',
    nodes: [
      { step: '01', label: 'Git push', detail: 'main branch' },
      { step: '02', label: 'Docker build', detail: 'multi-stage' },
      { step: '03', label: 'Suite verify', detail: 'health checks' },
      { step: '04', label: 'Cluster rollout', detail: 'zero downtime' },
    ],
    fileName: '.github/workflows/deploy.yml',
    diffLines: [
      { type: 'ctx', text: '  - name: Build container image' },
      { type: 'del', text: '-   run: docker build -t api:latest .' },
      { type: 'add', text: '+   run: docker build --target prod -t api:${{ github.sha }} .' },
      { type: 'add', text: '+   run: kubectl rollout status deploy/astra-api --timeout=90s' },
    ],
    mentorComment: 'Pin immutable image SHA tags instead of :latest so rollbacks stay deterministic.',
    testStatus: 'Pipeline verified: 4/4 stages clean',
  },
  {
    id: 'rag',
    label: 'Applied AI RAG',
    program: 'Applied AI Engineer',
    title: 'Document retrieval & schema-checked API',
    desc: 'Index technical PDFs into vector chunks, enforce citation grounding, and validate outputs at runtime.',
    nodes: [
      { step: '01', label: 'Doc ingest', detail: 'chunk 512t' },
      { step: '02', label: 'Embeddings', detail: 'vector store' },
      { step: '03', label: 'Cite check', detail: 'source match' },
      { step: '04', label: 'FastAPI serve', detail: 'typed JSON' },
    ],
    fileName: 'src/retrieval/query_route.py',
    diffLines: [
      { type: 'ctx', text: 'async def answer_query(req: QueryPayload):' },
      { type: 'del', text: '-   chunks = db.search(req.prompt)' },
      { type: 'add', text: '+   chunks = await db.hybrid_search(req.prompt, top_k=5)' },
      { type: 'add', text: '+   return CitedResponse.model_validate({"sources": chunks})' },
    ],
    mentorComment: 'Hybrid search + Pydantic schema validation prevents ungrounded answers in prod.',
    testStatus: 'pytest retrieval_eval: 12/12 assertions passed',
  },
  {
    id: 'cyber',
    label: 'Cyber Defense',
    program: 'Cybersecurity Defense',
    title: 'Vulnerability remediation & IAM hardening',
    desc: 'Audit authentication middleware, enforce parameterized queries, and verify least-privilege access rules.',
    nodes: [
      { step: '01', label: 'Threat scan', detail: 'OWASP top 10' },
      { step: '02', label: 'Token audit', detail: 'HMAC / JWT' },
      { step: '03', label: 'Param bind', detail: 'SQL guard' },
      { step: '04', label: 'Policy gate', detail: 'audit log' },
    ],
    fileName: 'src/middleware/auth_guard.ts',
    diffLines: [
      { type: 'ctx', text: 'export function verifySession(token: string) {' },
      { type: 'del', text: '- return jwt.decode(token);' },
      { type: 'add', text: '+ return jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });' },
      { type: 'add', text: '+ auditLog.record("session.verified");' },
    ],
    mentorComment: 'Always enforce verify() with an explicit algorithm allowlist; decode() skips signatures.',
    testStatus: 'Security check: 0 critical findings',
  },
];

export const EngineeringArtifactPreview: React.FC = () => {
  const [activeId, setActiveId] = useState<'cloud' | 'rag' | 'cyber'>('cloud');
  const [activeNode, setActiveNode] = useState<number>(2);
  const [paused, setPaused] = useState<boolean>(false);
  const [hoverPaused, setHoverPaused] = useState<boolean>(false);
  const [focusPaused, setFocusPaused] = useState<boolean>(false);

  const active = PRESETS.find((p) => p.id === activeId) || PRESETS[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || hoverPaused || focusPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused, hoverPaused, focusPaused, activeId]);

  return (
    <div
      className="space-y-6"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setFocusPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
    >
      {/* Architecture Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select sample engineering stack">
          {PRESETS.map((preset) => {
            const isSelected = preset.id === activeId;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(preset.id);
                  setActiveNode(2);
                }}
                className={`min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-[var(--radius-input)] text-sm font-medium text-center whitespace-nowrap transition-colors border ${
                  isSelected
                    ? 'bg-accent border-accent text-accent-ink'
                    : 'bg-board-2 border-board-rule text-board-muted hover:text-board-type hover:border-board-rule-2'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-board-muted">
          Domain: <strong className="text-board-type font-medium">{active.program}</strong>
        </span>
      </div>

      {/* Two Complementary Engineering Artifacts (Flattened single-layer surfaces) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-t border-b border-board-rule py-8">
        {/* Artifact 1: Pipeline Diagram */}
        <div className="lg:col-span-6 min-w-0 flex flex-col justify-between relative lg:pr-8 lg:border-r lg:border-board-rule">
          <div className="space-y-2 mb-6">
            <h3 className="text-xl font-medium text-board-type">{active.title}</h3>
            <p className="text-base text-board-muted leading-relaxed">{active.desc}</p>
          </div>

          {/* 4-Stage Grid Flow (single containment layer via hairline dividers) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-12">
            {active.nodes.map((node, idx) => {
              const isHighlighted = idx === activeNode;
              return (
                <div
                  key={node.step}
                  className={`p-3.5 border-l-2 transition-colors ${
                    isHighlighted
                      ? 'bg-board-2 border-board-accent text-board-type'
                      : 'border-board-rule text-board-type'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="num text-board-muted">{node.step}</span>
                    {isHighlighted && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-board-accent font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-board-accent" aria-hidden="true" />
                        <span>Active</span>
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-medium text-board-type">{node.label}</div>
                  <div className="text-xs text-board-muted mt-0.5">{node.detail}</div>
                </div>
              );
            })}
          </div>

          {/* Required Pause/Play button for >5s UI loop */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume pipeline step cycle' : 'Pause pipeline step cycle'}
            className="absolute bottom-0 right-0 lg:right-8 w-9 h-9 rounded-full bg-board-2 border border-board-rule-2 text-board-type hover:border-board-type flex items-center justify-center transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>
        </div>

        {/* Artifact 2: Instructor Pull Request Review (No nested card borders) */}
        <div
          className="lg:col-span-6 min-w-0 flex flex-col justify-between space-y-5"
          data-ui-loop="pr-review"
        >
          <div className="pb-3 border-b border-board-rule flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <GitPullRequest className="w-4 h-4 text-board-accent shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs text-board-type truncate">{active.fileName}</span>
            </div>
            <span className="text-xs text-board-muted whitespace-nowrap">Milestone PR check</span>
          </div>

          <div className="space-y-4 flex-1">
            {/* Code Diff Surface */}
            <div className="bg-board-2 border-l-2 border-board-rule-2 p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
              {active.diffLines.map((line, i) => (
                <div
                  key={i}
                  className={`flex items-baseline gap-3 px-2 py-0.5 rounded whitespace-pre ${
                    line.type === 'del'
                      ? 'bg-[var(--color-diff-del-bg)] text-[var(--color-diff-del-ink)]'
                      : line.type === 'add'
                      ? 'bg-[var(--color-diff-add-bg)] text-[var(--color-diff-add-ink)]'
                      : 'text-board-muted'
                  }`}
                >
                  <span className="num text-[11px] opacity-55 select-none shrink-0">0{i + 1}</span>
                  <span>{line.text}</span>
                </div>
              ))}
            </div>

            {/* Inline Mentor Annotation */}
            <div className="pl-3.5 border-l-2 border-board-accent space-y-1">
              <span className="text-xs font-medium text-board-type block">
                Instructor review note
              </span>
              <p className="text-sm text-board-muted leading-relaxed">
                {active.mentorComment}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-board-rule flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[var(--color-diff-add-ink)]">
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{active.testStatus}</span>
            </div>
            <span className="flex items-center gap-1.5 text-board-muted">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>1-on-1 reviewed</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
