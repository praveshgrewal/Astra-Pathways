import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle, ArrowLeft, Award, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../../services/api';
import { StudentEnrollment, Program } from '../../types';

export const StudentPrograms: React.FC = () => {
  const [enrollments, setEnrollments] = useState<StudentEnrollment[]>([]);
  const [availablePrograms, setAvailablePrograms] = useState<Program[]>([]);
  const [selectedEnrollment, setSelectedEnrollment] = useState<StudentEnrollment | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});
  const [activeQuiz, setActiveQuiz] = useState<any | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizResult, setQuizResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  const sampleQuizzes: Record<string, any> = {
    'ai-and-machine-learning': {
      title: 'AI & Machine Learning Foundations Checkpoint',
      questions: [
        {
          q: 'Why do we split a dataset into training and validation/test sets before fitting a machine learning model?',
          options: [
            'To delete half of the messy rows permanently',
            'To evaluate how well the model generalizes to unseen data without memorizing training examples',
            'Because Python Pandas cannot load all rows at once',
            'To bypass feature scaling requirements'
          ],
          correct: 1
        },
        {
          q: 'In imbalanced classification tasks (such as churn or fraud detection), why is accuracy alone often misleading?',
          options: [
            'A model predicting only the majority class can score high accuracy while missing every minority case',
            'Accuracy only works with unsupervised clustering',
            'Precision and recall always equal 100% on imbalanced data',
            'Neural networks do not compute accuracy'
          ],
          correct: 0
        },
        {
          q: 'What is the primary purpose of Retrieval-Augmented Generation (RAG) in modern AI systems?',
          options: [
            'Replacing all SQL databases with CSV files',
            'Grounding LLM responses with relevant facts retrieved from trusted documents at query time',
            'Disabling API authentication on FastAPI endpoints',
            'Training a new foundation model from scratch on every prompt'
          ],
          correct: 1
        }
      ]
    },
    'data-science-and-analytics': {
      title: 'Data Science & Business Analytics Checkpoint',
      questions: [
        {
          q: 'In SQL, what is the key difference between the WHERE clause and the HAVING clause?',
          options: [
            'WHERE filters individual rows before grouping; HAVING filters grouped aggregate results after GROUP BY',
            'HAVING is used only for deleting tables',
            'WHERE can only be used with LEFT JOINs',
            'They behave identically in every query'
          ],
          correct: 0
        },
        {
          q: 'When interpreting an A/B experiment, what does a statistically significant lift help confirm?',
          options: [
            'That the observed difference between variants is unlikely due to random chance alone',
            'That the dataset had zero missing values',
            'That correlation always proves long-term causation across unrelated metrics',
            'That visualizations no longer require clear axis labels'
          ],
          correct: 0
        }
      ]
    },
    'cybersecurity-fundamentals': {
      title: 'Cybersecurity & Defensive Engineering Checkpoint',
      questions: [
        {
          q: 'Why should passwords be stored with salted adaptive hashing (such as bcrypt or argon2) instead of reversible encryption?',
          options: [
            'Hashing makes passwords shorter in memory',
            'Salted adaptive hashes are one-way and introduce a computational work factor that resists GPU & rainbow-table attacks',
            'AES encryption only supports numeric passwords',
            'HTTPS headers require plaintext hashes'
          ],
          correct: 1
        },
        {
          q: 'What is the most effective defense against SQL Injection vulnerabilities?',
          options: [
            'Hiding error messages in CSS',
            'Using parameterized queries / prepared statements so user input is never interpreted as SQL code',
            'Running the database on port 8080',
            'Disabling TLS certificates'
          ],
          correct: 1
        }
      ]
    },
    'cloud-computing-and-devops': {
      title: 'Cloud Computing & DevOps Checkpoint',
      questions: [
        {
          q: 'What is the main operational advantage of packaging an application inside a Docker container?',
          options: [
            'It removes the need for version control',
            'It bundles the app and its runtime dependencies consistently across developer laptops and cloud servers',
            'It replaces HTTP with UDP automatically',
            'It compiles Python into static HTML'
          ],
          correct: 1
        },
        {
          q: 'Why do DevOps teams manage cloud resources using Infrastructure as Code tools like Terraform?',
          options: [
            'To manually click through cloud console wizards every week',
            'To define reproducible, version-controlled infrastructure changes that can be reviewed and automated',
            'To bypass firewall security rules',
            'To eliminate server monitoring and logs'
          ],
          correct: 1
        }
      ]
    },
    'applied-ai-engineer': {
      title: 'Applied AI Engineer Checkpoint',
      questions: [
        {
          q: 'In a production RAG pipeline, why is hybrid search (combining dense embeddings with BM25 keyword matching) frequently preferred over vector search alone?',
          options: [
            'Vector embeddings cannot process natural language sentences',
            'Hybrid search preserves exact keyword matches (like error codes, IDs, and product SKUs) alongside semantic meaning',
            'BM25 automatically trains a brand-new LLM',
            'Hybrid search removes the need to chunk documents'
          ],
          correct: 1
        },
        {
          q: 'Why do Applied AI systems enforce schema validation (such as Pydantic) and safety guardrails around LLM tool-calling outputs?',
          options: [
            'To make prompts much longer without validation',
            'To guarantee reliable structured JSON arguments and prevent prompt-injection or unauthorized tool execution',
            'To bypass authentication checks in FastAPI',
            'To avoid logging latency metrics'
          ],
          correct: 1
        }
      ]
    }
  };

  useEffect(() => {
    Promise.all([
      api.getStudentPrograms(),
      api.getPrograms()
    ]).then(([enrRes, progRes]) => {
      if (enrRes.success && enrRes.enrolledPrograms) {
        setEnrollments(enrRes.enrolledPrograms);
        if (enrRes.enrolledPrograms.length > 0) {
          setSelectedEnrollment(enrRes.enrolledPrograms[0]);
        }
      }
      if (progRes.success) {
        setAvailablePrograms(progRes.programs);
      }
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleTopic = async (topicKey: string) => {
    if (!selectedEnrollment) return;
    const updated = { ...completedTopics, [topicKey]: !completedTopics[topicKey] };
    setCompletedTopics(updated);

    const totalTopics = (selectedEnrollment.curriculum_modules || []).reduce((acc, m) => acc + (m.topics?.length || 0), 0);
    const completedCount = Object.values(updated).filter(Boolean).length;
    const progressPercent = totalTopics > 0 ? Math.min(100, Math.round((completedCount / totalTopics) * 100)) : selectedEnrollment.progress_percent;

    try {
      await api.updateProgramProgress(selectedEnrollment.program_id, progressPercent);
      setSelectedEnrollment(prev => prev ? { ...prev, progress_percent: progressPercent } : null);
      if (progressPercent >= 100) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEnrollNew = async (progId: string) => {
    try {
      await api.enrollStudent(progId);
      const res = await api.getStudentPrograms();
      if (res.success) {
        setEnrollments(res.enrolledPrograms);
        const newlyEnrolled = res.enrolledPrograms.find((e: any) => e.program_id === progId);
        if (newlyEnrolled) setSelectedEnrollment(newlyEnrolled);
      }
    } catch (err: any) {
      alert(err.message || 'Enrollment failed');
    }
  };

  const handleStartQuiz = () => {
    if (!selectedEnrollment) return;
    const baseKey = selectedEnrollment.program_id
      .replace(/-learners$/, '')
      .replace(/-skill-to-scale$/, '');
    const quiz = sampleQuizzes[selectedEnrollment.program_id] || sampleQuizzes[baseKey] || sampleQuizzes['ai-and-machine-learning'];
    setActiveQuiz(quiz);
    setQuizAnswers({});
    setQuizResult(null);
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    let correctCount = 0;
    activeQuiz.questions.forEach((q: any, idx: number) => {
      if (quizAnswers[idx] === q.correct) correctCount++;
    });

    const score = Math.round((correctCount / activeQuiz.questions.length) * 100);
    const passed = score >= 65;
    setQuizResult({ score, passed });

    if (passed) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.5 } });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paper py-20 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-9 h-9 border-2 border-accent-2 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-muted">Loading learning modules…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="board-surface py-12">
        <div className="container-shell flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link to="/student/dashboard" className="text-xs text-board-muted hover:text-board-type flex items-center gap-1.5 mb-2 no-underline">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to dashboard</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-semibold text-board-type">
              Interactive learning modules &amp; checkpoints
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="active-prog-select" className="text-xs text-board-muted font-medium whitespace-nowrap">
              Active program
            </label>
            <select
              id="active-prog-select"
              value={selectedEnrollment?.program_id || ''}
              onChange={(e) => {
                const enr = enrollments.find(item => item.program_id === e.target.value);
                if (enr) {
                  setSelectedEnrollment(enr);
                  setActiveQuiz(null);
                  setQuizResult(null);
                }
              }}
              className="min-h-[40px] bg-board-2 text-board-type text-sm font-medium px-3 py-2 rounded-[var(--radius-input)] border border-white/15"
            >
              {enrollments.map((e) => (
                <option key={e.id} value={e.program_id}>
                  {e.title || e.program_id}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="container-shell pt-8">
        {selectedEnrollment ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 8 Columns: Curriculum Modules & Topics */}
            <div className="lg:col-span-8 space-y-6">
              <div className="stock-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-accent-2 block">{selectedEnrollment.category}</span>
                  <h2 className="text-2xl font-semibold text-ink mt-0.5">{selectedEnrollment.title}</h2>
                  <p className="text-xs text-muted mt-1">Level: {selectedEnrollment.level}. Mark topics complete as you finish labs.</p>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="text-xs font-medium text-muted block">Progress</span>
                  <span className="text-2xl font-semibold text-ink num">{selectedEnrollment.progress_percent}%</span>
                </div>
              </div>

              <div className="space-y-4">
                {(selectedEnrollment.curriculum_modules || []).map((mod, mIdx) => (
                  <div key={mIdx} className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-ink">
                        {mod.title}
                      </h3>
                      <span className="num text-xs font-medium text-muted shrink-0">
                        {mod.topics?.length || 0} topics
                      </span>
                    </div>

                    <p className="text-sm text-ink-2 leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-rule">
                      {(mod.topics || []).map((topic, tIdx) => {
                        const topicKey = `${mIdx}_${tIdx}`;
                        const isDone = Boolean(completedTopics[topicKey]);
                        return (
                          <button
                            key={tIdx}
                            type="button"
                            onClick={() => handleToggleTopic(topicKey)}
                            className={`w-full text-left px-3.5 py-3 rounded-[var(--radius-input)] flex items-center justify-between gap-3 text-sm transition-colors border ${
                              isDone ? 'bg-paper-2 text-ink border-rule-2' : 'bg-paper text-ink-2 border-rule hover:bg-paper-2'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                              )}
                              <span className={isDone ? 'line-through text-muted' : ''}>{topic}</span>
                            </div>
                            <span className="text-xs font-medium text-muted shrink-0">
                              {isDone ? 'Completed' : 'Mark complete'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 4 Columns: Interactive Quiz & Additional Pathways */}
            <div className="lg:col-span-4 space-y-6">
              <div className="stock-surface p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-accent-2 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-semibold text-ink">Knowledge checkpoint</h3>
                    <p className="text-xs text-muted">Test comprehension on architectural concepts</p>
                  </div>
                </div>

                {!activeQuiz ? (
                  <div className="py-4 space-y-4">
                    <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                      Complete this diagnostic assessment to validate your understanding of core concepts from this program.
                    </p>
                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="btn-ink btn-ink-sm w-full justify-center whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Start checkpoint</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <h4 className="text-sm font-semibold text-ink border-b border-rule pb-2">
                      {activeQuiz.title}
                    </h4>

                    {activeQuiz.questions.map((q: any, qIdx: number) => (
                      <div key={qIdx} className="space-y-2 text-xs">
                        <span className="font-semibold text-ink block">
                          {qIdx + 1}. {q.q}
                        </span>
                        <div className="space-y-1.5">
                          {q.options.map((opt: string, optIdx: number) => {
                            const isSelected = quizAnswers[qIdx] === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx })}
                                className={`w-full text-left p-2.5 rounded-[var(--radius-input)] border transition-colors ${
                                  isSelected
                                    ? 'bg-accent text-white border-accent font-medium'
                                    : 'bg-paper border-rule text-ink-2 hover:bg-paper-2'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {quizResult ? (
                      <div className={`p-4 rounded-[var(--radius-card)] text-center space-y-2 border ${
                        quizResult.passed ? 'bg-paper-2 border-success text-ink' : 'bg-paper-2 border-error text-ink'
                      }`}>
                        <span className="font-semibold text-sm block num">
                          Score: {quizResult.score}%: {quizResult.passed ? 'Checkpoint passed' : 'Needs review'}
                        </span>
                        <p className="text-xs text-ink-2">
                          {quizResult.passed
                            ? 'Strong grasp of core system engineering principles.'
                            : 'Review the module lessons and attempt the checkpoint again.'}
                        </p>
                        <button
                          type="button"
                          onClick={handleStartQuiz}
                          className="mt-2 text-xs font-medium text-accent-2 underline"
                        >
                          Retake checkpoint
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmitQuiz}
                        disabled={Object.keys(quizAnswers).length < activeQuiz.questions.length}
                        className="btn-ink btn-ink-sm w-full justify-center"
                      >
                        Submit answers
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule space-y-4">
                <h3 className="text-base font-semibold text-ink">Explore additional pathways</h3>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Expand your skills across other technical tracks available in the Astra curriculum catalog.
                </p>

                <div className="space-y-2.5 pt-1">
                  {availablePrograms
                    .filter(p => !enrollments.some(e => e.program_id === p.id))
                    .slice(0, 3)
                    .map((prog) => (
                      <div key={prog.id} className="p-3 rounded-[var(--radius-input)] bg-paper border border-rule flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-xs font-semibold text-ink truncate">{prog.title}</span>
                          <span className="text-xs text-muted">{prog.category}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleEnrollNew(prog.id)}
                          className="btn-ink btn-ink-sm shrink-0"
                        >
                          Enroll
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 stock-surface p-8 max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 text-muted mx-auto mb-3" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-ink">No active enrolled programs</h3>
            <p className="text-sm text-ink-2 mt-1 mb-6">Enroll in a program to begin working through learning modules.</p>
            <Link to="/programs" className="btn-ink">
              View catalog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
