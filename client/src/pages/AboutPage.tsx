import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Target, Compass, Award, Shield, Users, BookOpen, 
  Terminal, CheckCircle2, ArrowRight, MessageSquare, ExternalLink,
  ShieldCheck, Cpu, Briefcase, GraduationCap
} from 'lucide-react';

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24" 
    aria-hidden="true"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

interface AboutPageProps {
  onOpenAdvisorModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAdvisorModal }) => {
  const coreValues = [
    {
      title: 'Practical Rigor First',
      desc: 'We prioritize working code, real datasets, and functional architectures over rote memorization of theoretical trivia.',
      icon: Terminal,
      color: '#4F7CFF'
    },
    {
      title: 'Uncompromising Transparency',
      desc: 'We never publish exaggerated placement statistics, deceptive guarantees, or hidden fees. We believe in honest education.',
      icon: Shield,
      color: '#8B5CF6'
    },
    {
      title: 'Empowered Learners',
      desc: 'Our role is providing structured pathways, diagnostic feedback, and mentorship so learners develop self-sufficient problem-solving.',
      icon: Users,
      color: '#38BDF8'
    },
    {
      title: 'Continuous Industry Relevance',
      desc: 'Our curricula continuously evolve to align with current tooling, frameworks, security practices, and engineering workflows.',
      icon: Target,
      color: '#10B981'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#0B1020] pb-24 font-sans">
      
      {/* Header Banner */}
      <section className="bg-[#0B1020] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-[#4F7CFF]/15 rounded-full blur-[130px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#4F7CFF] border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Our Heritage & Vision
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Empowering Careers Through Meaningful Technical Education
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            Astra Pathways was founded with a singular conviction: modern technical education must be hands-on, transparent, and anchored in practical deliverables.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-20">
        
        {/* Brand Story & Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F7CFF] bg-[#4F7CFF]/10 px-3 py-1 rounded-full">
              The Astra Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight leading-tight">
              Bridging the Divide Between Theory and Practical Competence
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              In today's fast-paced tech landscape, learners are routinely caught between abstract university courses and superficial online tutorials. While tutorials show syntax, they rarely cultivate the debugging resilience, architectural judgment, and systems thinking required in modern workplaces.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Astra Pathways creates rigorous, structured learning pathways centered around practical laboratory milestones. Learners don't merely watch instructors code; they design schemas, configure containerized deployments, optimize model pipelines, and defend applications against vulnerabilities.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-md space-y-6">
            <div className="border-b border-gray-100 pb-5">
              <span className="text-xs font-bold text-[#4F7CFF] uppercase tracking-wider">Our Mission</span>
              <h3 className="text-xl font-bold text-[#0B1020] mt-1">
                Democratize Rigorous Technical Capability
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                To equip driven individuals with demonstrable technical skills, structured mentorship, and professional career readiness to navigate their career pathways.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider">Our Vision</span>
              <h3 className="text-xl font-bold text-[#0B1020] mt-1">
                A Transparent Global Learning Standard
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                A world where educational quality is measured by genuine competence, verified project artifacts, and transparent learner outcomes rather than hollow claims.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6] bg-[#8B5CF6]/10 px-3 py-1 rounded-full">
              Core Principles
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1020] tracking-tight mt-3">
              Values That Guide Astra Pathways
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
                  <div>
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${val.color}15`, color: val.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B1020] mb-2">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Commitment to Practical Education */}
        <section className="bg-[#0B1020] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F7CFF] bg-[#4F7CFF]/15 px-3 py-1 rounded-full border border-[#4F7CFF]/30">
              Our Educational Commitment
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-4 mb-4">
              Our Pledge to Every Learner
            </h2>
            <div className="space-y-3.5 text-xs sm:text-sm text-gray-300 leading-relaxed mb-8">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4F7CFF] shrink-0 mt-0.5" />
                <span>We teach current industry frameworks, paradigms, and security conventions.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                <span>Every curriculum includes verified milestone projects designed for portfolio presentation.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>We provide structured placement assistance, mock technical interviews, and resume coaching.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>We never make false claims, guaranteed job promises, or deceptive salary representations.</span>
              </div>
            </div>

            <button
              onClick={onOpenAdvisorModal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#8B5CF6] text-white font-bold text-xs sm:text-sm hover:opacity-95 shadow-md shadow-[#4F7CFF]/20 transition-all inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> Speak With Our Academic Team
            </button>
          </div>
        </section>

        {/* Leadership Team */}
        <section id="leadership-team" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4F7CFF] bg-[#4F7CFF]/10 px-3.5 py-1.5 rounded-full border border-[#4F7CFF]/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Executive Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight mt-3">
              Leadership Team
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
              Guiding the strategic vision, organizational governance, and technical training excellence of Astra Pathways.
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            
            {/* 1. Mohammad Shoaib — CEO (Top Prominence) */}
            <div className="bg-gradient-to-br from-white via-white to-blue-50/50 border-2 border-[#4F7CFF]/40 rounded-3xl p-6 sm:p-10 shadow-xl shadow-[#4F7CFF]/5 relative overflow-hidden group hover:border-[#4F7CFF]/70 transition-all duration-300">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#4F7CFF]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                {/* Profile Photo */}
                <div className="w-full sm:w-72 md:w-80 shrink-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/10 bg-slate-900">
                    <img 
                      src="/images/team/mohammad-shoaib.jpg" 
                      alt="Mohammad Shoaib - Chief Executive Officer"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none md:hidden" />
                    <div className="absolute bottom-3 left-3 right-3 text-white md:hidden">
                      <span className="text-xs font-bold uppercase tracking-wider bg-[#4F7CFF] px-2.5 py-0.5 rounded-full">CEO & Chief of Everything</span>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="flex-1 flex flex-col justify-between space-y-5 text-center md:text-left">
                  <div>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0B1020] text-white shadow-sm border border-white/10">
                        <Briefcase className="w-3.5 h-3.5 text-[#4F7CFF]" />
                        Chief Executive Officer
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#4F7CFF]/15 to-[#8B5CF6]/15 text-[#4F7CFF] border border-[#4F7CFF]/30">
                        Chief of Everything
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight">
                      Mohammad Shoaib
                    </h3>
                    <p className="text-sm font-semibold text-[#4F7CFF] mt-1">
                      Chief Executive Officer & Chief of Everything — Madyan Holdings & Astra Pathways
                    </p>

                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-4">
                      As Chief Executive Officer and Chief of Everything, Mohammad Shoaib serves as the top authority directing the overall vision, corporate strategy, cross-departmental operations, and governance of Madyan Holdings and Astra Pathways. With a steadfast focus on institutional integrity and student outcomes, he oversees company-wide execution, strategic expansion, and operational standards to ensure Astra Pathways delivers impactful, career-defining education.
                    </p>
                  </div>

                  {/* Core Strategic Pillars */}
                  <div className="pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                      Key Areas of Leadership
                    </span>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                      <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        Corporate Strategy & Vision
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        Cross-Departmental Operations
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        Institutional Governance
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        Global Expansion
                      </span>
                    </div>
                  </div>

                  {/* LinkedIn Action */}
                  <div className="pt-3 border-t border-gray-200/80 flex items-center justify-center md:justify-start">
                    <a
                      href="https://www.linkedin.com/in/mohammad-shoaib-61528b12b/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-xs sm:text-sm shadow-md shadow-[#0A66C2]/20 transition-all group/btn"
                    >
                      <LinkedInIcon className="w-4 h-4 fill-white" />
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Pravesh Grewal — Head of Training */}
            <div className="bg-gradient-to-br from-white via-white to-purple-50/40 border border-gray-200/90 rounded-3xl p-6 sm:p-10 shadow-lg shadow-purple-500/5 relative overflow-hidden group hover:border-[#8B5CF6]/60 transition-all duration-300">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                {/* Profile Photo */}
                <div className="w-full sm:w-72 md:w-80 shrink-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/10 bg-slate-900">
                    <img 
                      src="/images/team/pravesh-grewal.jpg" 
                      alt="Pravesh Grewal - Head of Training"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none md:hidden" />
                    <div className="absolute bottom-3 left-3 right-3 text-white md:hidden">
                      <span className="text-xs font-bold uppercase tracking-wider bg-[#8B5CF6] px-2.5 py-0.5 rounded-full">Head of Training</span>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="flex-1 flex flex-col justify-between space-y-5 text-center md:text-left">
                  <div>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#8B5CF6]/15 text-[#8B5CF6] border border-[#8B5CF6]/30">
                        <GraduationCap className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        Head of Training
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                        Curriculum & Pedagogy Lead
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight">
                      Pravesh Grewal
                    </h3>
                    <p className="text-sm font-semibold text-[#8B5CF6] mt-1">
                      Head of Training & Technical Pedagogy
                    </p>

                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-4">
                      Pravesh Grewal directs the technical training architecture and instructional rigor across Astra Pathways. A dedicated technology educator, he spearheads the end-to-end design and delivery of hands-on curricula across Artificial Intelligence, Data Science, Full-Stack Web Development, Cybersecurity, Cloud Computing, and enterprise IT education. His methodology emphasizes industry-standard labs, production deployments, and real-world engineering standards.
                    </p>
                  </div>

                  {/* Technical Expertise Domains */}
                  <div className="pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                      Technical Training Expertise
                    </span>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#4F7CFF]/10 text-[#4F7CFF] border border-[#4F7CFF]/20">
                        Artificial Intelligence (AI)
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20">
                        Data Science & Analytics
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Full-Stack Web Development
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                        Cybersecurity Operations
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                        Cloud Computing & DevOps
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        IT Education
                      </span>
                    </div>
                  </div>

                  {/* LinkedIn Action */}
                  <div className="pt-3 border-t border-gray-200/80 flex items-center justify-center md:justify-start">
                    <a
                      href="https://www.linkedin.com/in/pravesh-grewal/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-xs sm:text-sm shadow-md shadow-[#0A66C2]/20 transition-all group/btn"
                    >
                      <LinkedInIcon className="w-4 h-4 fill-white" />
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* CTA section */}
        <section className="text-center py-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-[#0B1020] mb-3">
            Want to learn more about our curriculum?
          </h2>
          <p className="text-sm text-gray-600 max-w-xl mx-auto mb-6">
            Browse our program catalog or speak with an academic advisor regarding admissions and prerequisites.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/programs"
              className="px-6 py-3 rounded-xl bg-[#0B1020] text-white font-bold text-xs sm:text-sm hover:bg-gray-800 transition-colors"
            >
              Explore Programs
            </Link>
            <button
              onClick={onOpenAdvisorModal}
              className="px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-700 font-semibold text-xs sm:text-sm hover:bg-gray-50 transition-colors"
            >
              Contact Advisory Team
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};
