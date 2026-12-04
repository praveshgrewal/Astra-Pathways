import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Sparkles, Filter, CheckCircle2, ArrowRight, BookOpen, Layers, Calendar, Award, Briefcase, GraduationCap, FileCheck } from 'lucide-react';
import { api } from '../services/api';
import { Program } from '../types';

interface ProgramsPageProps {
  onOpenAdvisorModal: (programTitle?: string) => void;
}

const DOMAIN_LABELS: Record<string, string> = {
  'Artificial Intelligence and Machine Learning': '1. Artificial Intelligence & Machine Learning',
  'Data Science': '2. Data Science & Business Analytics',
  'Cybersecurity': '3. Cybersecurity & Defensive Engineering',
  'Cloud Computing and DevOps': '4. Cloud Computing & DevOps Engineering',
  'Applied AI Engineer': '5. Applied AI Engineer'
};

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onOpenAdvisorModal }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [selectedTrack, setSelectedTrack] = useState<string>(searchParams.get('track') || 'All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramTrack = searchParams.get('track');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramTrack) setSelectedTrack(paramTrack);
  }, [searchParams]);

  useEffect(() => {
    api.getCategories()
      .then(res => {
        if (res.success && res.categories) setCategories(res.categories);
      })
      .catch(() => {});
  }, []);

  const fetchPrograms = () => {
    setLoading(true);
    api.getPrograms({
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      level: selectedTrack !== 'All' ? selectedTrack : undefined,
      search: searchQuery.trim() || undefined
    })
      .then(res => {
        if (res.success) setPrograms(res.programs);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPrograms();
  }, [selectedCategory, selectedTrack]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const handleTrackChange = (track: string) => {
    setSelectedTrack(track);
    const next = new URLSearchParams(searchParams);
    if (track === 'All') next.delete('track');
    else next.set('track', track);
    setSearchParams(next, { replace: true });
  };

  const groupedPrograms = useMemo(() => {
    const groups: Record<string, Program[]> = {};
    for (const prog of programs) {
      if (!groups[prog.category]) groups[prog.category] = [];
      groups[prog.category].push(prog);
    }
    return groups;
  }, [programs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPrograms();
  };

  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#0B1020] pb-24">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-blue-50/90 via-indigo-50/30 to-[#F5F7FC] text-slate-900 py-16 sm:py-20 relative overflow-hidden border-b border-slate-200">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4F7CFF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-100/80 text-[#4F7CFF] border border-blue-200 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Hands-On Career Programs
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto">
            Explore Training Programs
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
            Clear, step-by-step tech training designed for students, beginners, and professionals switching careers. Learn real skills with mentor guidance and build projects you can be proud of.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto mt-8 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search programs, topics, or skills (e.g. Web, Python, Cloud)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#4F7CFF] focus:ring-2 focus:ring-blue-100 text-sm shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#8B5CF6] text-white font-bold text-sm hover:opacity-95 shadow-md shadow-[#4F7CFF]/20 shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        {/* Recommended Structure for Your Program Offerings */}
        <div className="mb-14">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700 mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              Program Delivery Framework
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Recommended Structure for Your Program Offerings
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Every specialized tech domain at Astra Pathways is offered in two structured tracks tailored to your career milestones and learning pace.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* 1. Learner's Program (6–9 Months) */}
            <div className="bg-white rounded-3xl border-2 border-blue-200/80 p-7 sm:p-9 flex flex-col justify-between shadow-md hover:shadow-xl transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-blue-500 text-white text-[11px] font-extrabold px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                6–9 Months Track
              </div>

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold mb-4">
                  <BookOpen className="w-4 h-4" />
                  Track 01
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  1. Learner's Program (6–9 Months)
                </h3>

                <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">Best For:</span> Beginners and working professionals looking to build practical tech skills and earn industry certifications at a manageable pace.
                </div>

                <div className="space-y-4 mt-6">
                  {/* Schedule & Format */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Schedule & Format
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        Live weekend classes on <strong>Saturday & Sunday</strong> (1.5–2 hours per session), with <strong>recordings and transcripts</strong> included.
                      </p>
                    </div>
                  </div>

                  {/* Curriculum & Hands-On Practice */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Curriculum & Hands-On Practice
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        Structured <strong>basic-to-advanced</strong> progression—starting with <strong>foundational computer operation sessions</strong>—paired with <strong>live projects, labs, and hands-on exercises</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Ongoing Access & Credentials */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Ongoing Access & Credentials
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        <strong>Lifetime access</strong> to class recordings and study materials, plus <strong>certification support</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-8">
                <button
                  onClick={() => onOpenAdvisorModal("Learner's Program (6–9 Months)")}
                  className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Enquire for Learner's Program</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2. Skill-to-Scale Program (12–15 Months) */}
            <div className="bg-gradient-to-b from-white via-indigo-50/20 to-purple-50/30 rounded-3xl border-2 border-indigo-400 p-7 sm:p-9 flex flex-col justify-between shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-[#4F7CFF] to-[#8B5CF6] text-white text-[11px] font-extrabold px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider shadow-sm">
                12–15 Months Career Track
              </div>

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold mb-4">
                  <Briefcase className="w-4 h-4" />
                  Track 02 — Comprehensive Career Accelerator
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  2. Skill-to-Scale Program (12–15 Months)
                </h3>

                <div className="mt-4 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">Best For:</span> Career switchers and job seekers who want the full technical roadmap plus structured job-readiness and career transition support.
                </div>

                <div className="space-y-4 mt-6">
                  {/* Schedule & Format */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Schedule & Format
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        Live weekend classes on <strong>Saturday & Sunday</strong> (1.5–2 hours per session), with <strong>recordings and transcripts</strong> included.
                      </p>
                    </div>
                  </div>

                  {/* Curriculum & Hands-On Practice */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Curriculum & Hands-On Practice
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        Full <strong>basic-to-advanced</strong> technical training—starting with <strong>foundational computer operation sessions</strong>—backed by <strong>live projects, labs, and hands-on practice</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Ongoing Access & Credentials */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Ongoing Access & Credentials
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        <strong>Lifetime access</strong> to class recordings and study materials, plus <strong>certification support</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Career Transition Services */}
                  <div className="p-4 rounded-2xl bg-white border border-purple-200/80 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-purple-700 font-bold text-xs uppercase tracking-wider">
                      <FileCheck className="w-4 h-4" />
                      Career Transition Services:
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                        <span>Resume & cover letter writing</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                        <span>LinkedIn & GitHub profile optimization</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                        <span>Mock interview drills & screening tests</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                        <span>Profile marketing support</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-indigo-100 mt-8">
                <button
                  onClick={() => onOpenAdvisorModal("Skill-to-Scale Program (12–15 Months)")}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#4F7CFF] to-[#8B5CF6] hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-[#4F7CFF]/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Enquire for Skill-to-Scale Program</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Domains Strip */}
          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Available Across 5 Core Domains — Two Programs Each
                </span>
                <h4 className="text-base font-extrabold text-slate-900 mt-0.5">
                  Every domain offers both the Learner's Program (6–9 Months) & Skill-to-Scale Program (12–15 Months):
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Artificial Intelligence and Machine Learning')}
                  className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold text-center border border-blue-200 transition-colors"
                >
                  1. Artificial Intelligence & ML
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Data Science')}
                  className="px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold text-center border border-purple-200 transition-colors"
                >
                  2. Data Science & Analytics
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Cybersecurity')}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold text-center border border-amber-200 transition-colors"
                >
                  3. Cybersecurity Defense
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Cloud Computing and DevOps')}
                  className="px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold text-center border border-sky-200 transition-colors"
                >
                  4. Cloud & DevOps
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Applied AI Engineer')}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold text-center border border-emerald-200 transition-colors"
                >
                  5. Applied AI Engineer
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Filter Controls */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm mb-10 space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
              <Filter className="w-3.5 h-3.5" /> Course Domain:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#4F7CFF] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-slate-100 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
              <GraduationCap className="w-3.5 h-3.5" /> Program Track:
            </span>
            {[
              { value: 'All', label: 'All Tracks (Both Per Course)' },
              { value: "Learner's Program (6–9 Months)", label: "1. Learner's Program (6–9 Months)" },
              { value: 'Skill-to-Scale Program (12–15 Months)', label: '2. Skill-to-Scale Program (12–15 Months)' }
            ].map((trackOpt) => (
              <button
                key={trackOpt.value}
                onClick={() => handleTrackChange(trackOpt.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedTrack === trackOpt.value
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {trackOpt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6 text-sm text-gray-600">
          <span>
            Showing <strong className="text-[#0B1020]">{programs.length}</strong> programs across{' '}
            <strong className="text-[#0B1020]">{Object.keys(groupedPrograms).length}</strong>{' '}
            {Object.keys(groupedPrograms).length === 1 ? 'course domain' : 'course domains'}
          </span>
          {(selectedCategory !== 'All' || selectedTrack !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTrack('All');
                setSearchQuery('');
                setSearchParams({}, { replace: true });
              }}
              className="text-xs font-semibold text-[#4F7CFF] hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Programs Grid Grouped by Course */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 rounded-2xl bg-white border border-gray-200 animate-pulse p-6 space-y-4" />
            ))}
          </div>
        ) : programs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-200 p-8 max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#0B1020]">No programs match your criteria</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 mb-6 leading-relaxed">
              Try adjusting your search terms or selecting a different category or track filter to explore our curriculum catalog.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTrack('All');
                setSearchQuery('');
                setSearchParams({}, { replace: true });
              }}
              className="px-5 py-2.5 rounded-xl bg-[#0B1020] text-white text-xs font-semibold hover:bg-gray-800 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedPrograms).map(([domainCategory, domainPrograms]) => (
              <div key={domainCategory} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      Core Course Domain
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {DOMAIN_LABELS[domainCategory] || domainCategory}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 self-start sm:self-auto">
                    {domainPrograms.length === 2
                      ? '2 Program Tracks Available'
                      : `${domainPrograms.length} Program`}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {domainPrograms.map((prog) => {
                    const isSkillToScale = prog.level.toLowerCase().includes('skill-to-scale') || prog.id.includes('skill-to-scale');
                    return (
                      <div
                        key={prog.id}
                        className={`rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 sm:p-7 group relative overflow-hidden ${
                          isSkillToScale
                            ? 'bg-gradient-to-b from-white via-indigo-50/20 to-purple-50/30 border-2 border-indigo-300 hover:border-indigo-500'
                            : 'bg-white border-2 border-blue-200/80 hover:border-[#4F7CFF]'
                        }`}
                      >
                        <div>
                          {/* Track & Category Badges */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span
                              className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${
                                isSkillToScale
                                  ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                                  : 'bg-blue-50 text-blue-700 border-blue-200'
                              }`}
                            >
                              {isSkillToScale ? '2. Skill-to-Scale (12–15 Months)' : "1. Learner's Program (6–9 Months)"}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                              Sat & Sun Live Classes
                            </span>
                          </div>

                          {/* Title */}
                          <h2 className="text-xl font-bold text-[#0B1020] mb-2.5 group-hover:text-[#4F7CFF] transition-colors leading-snug">
                            <Link to={`/programs/${prog.id}`}>
                              {prog.title}
                            </Link>
                          </h2>

                          {/* Short Description */}
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                            {prog.short_description}
                          </p>

                          {/* Key Skills */}
                          <div className="mb-5">
                            <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                              Skills & Tools:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {prog.skills_covered.slice(0, 6).map((skill, sIdx) => (
                                <span key={sIdx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Program stats highlights */}
                          <div className="space-y-1.5 py-3 border-t border-gray-100 text-xs text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-[#4F7CFF] shrink-0" />
                              <span>Live Weekend Classes (Sat & Sun, 1.5–2 hrs) + Recordings & Transcripts</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                              <span>{prog.curriculum_modules.length} Modules (Starts with Foundational Computer Ops) & {prog.sample_projects.length} Live Projects</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>Lifetime Access & Industry Certification Support</span>
                            </div>
                            {isSkillToScale && (
                              <div className="flex items-center gap-2 font-semibold text-purple-700">
                                <Briefcase className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                                <span>Includes Resume, LinkedIn/GitHub Optimization, Mock Interviews & Profile Marketing</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Card Actions */}
                        <div className="pt-6 border-t border-gray-100 grid grid-cols-2 gap-3 mt-6">
                          <Link
                            to={`/programs/${prog.id}`}
                            className="text-center py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#0B1020] font-semibold text-xs transition-colors"
                          >
                            View Curriculum
                          </Link>
                          <button
                            onClick={() => onOpenAdvisorModal(prog.title)}
                            className={`text-center py-2.5 px-3 rounded-xl text-white font-bold text-xs hover:opacity-95 transition-all shadow-md ${
                              isSkillToScale
                                ? 'bg-gradient-to-r from-[#4F7CFF] to-[#8B5CF6] shadow-indigo-500/20'
                                : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/15'
                            }`}
                          >
                            Enquire Now
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
