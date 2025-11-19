import Link from "next/link";

const agentCards = [
  {
    title: "Tutor",
    subtitle: "AI Learning Assistant",
    description:
      "Ask legal doctrine questions and receive cited answers with human-readable reasoning and source context.",
    href: "/learn",
    gradient: "from-brand-500 via-brand-600 to-brand-700",
    tag: "Explainable AI",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Examiner",
    subtitle: "Practice & Assessment",
    description:
      "Generate custom exam questions, draft timed responses, and receive detailed rubric-based feedback.",
    href: "/practice",
    gradient: "from-accent-400 via-accent-500 to-accent-600",
    tag: "Active Learning",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: "Supervisor",
    subtitle: "Draft Review & Editing",
    description:
      "Submit your legal drafts for line-by-line editing, issue spotting, and partner-grade feedback.",
    href: "/review",
    gradient: "from-success-500 via-success-600 to-success-700",
    tag: "Partner Ready",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const features = [
  {
    title: "Explainability",
    description: "Every answer includes citations, reasoning steps, and RAG context for full transparency.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Rapid Iteration",
    description: "Modular design allows seamless integration of new features without UX overhaul.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Modern Stack",
    description: "Built on Next.js, FastAPI, and Gemini AI for cutting-edge performance.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <section className="w-full space-y-10 animate-fade-in">
      {/* Hero Section with enhanced glassmorphism */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 via-accent-500/5 to-brand-500/10 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500" aria-hidden="true" />
        <div className="relative card p-10 hover:shadow-[0_20px_60px_rgba(31,41,55,0.15)] dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
          <div className="flex flex-col items-start gap-6">
            {/* Badges with enhanced animations */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="pill hover:scale-110 hover:shadow-md transition-all duration-300 cursor-default">2025 Edition</span>
              <span className="pill hover:scale-110 hover:shadow-md transition-all duration-300 cursor-default">Gemini Powered</span>
              <span className="pill hover:scale-110 hover:shadow-md transition-all duration-300 cursor-default">RAG Enhanced</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="gradient-text">AI-Powered Legal Assistant</span>
                <br />
                <span className="text-slate-900 dark:text-white">for Law Students & Junior Lawyers</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Master legal concepts, practice with AI-generated exams, and polish your drafts with 
                explainable AI workflows designed for learning and professional excellence.
              </p>
            </div>

            {/* Feature Grid with enhanced cards */}
            <div className="grid gap-4 sm:grid-cols-3 w-full mt-2">
              {features.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-slate-200/60 bg-gradient-to-br from-white/90 to-slate-50/90 dark:from-slate-800/90 dark:to-slate-900/90 dark:border-slate-700/50 p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] animate-fade-in cursor-default"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons with enhanced styling */}
            <div className="flex flex-wrap gap-3 mt-4">
              <Link href="/learn" className="btn-primary group/cta">
                <svg className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                Start Learning
              </Link>
              <Link href="/practice" className="btn-ghost group/demo">
                <svg className="h-5 w-5 transition-all duration-300 group-hover/demo:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Demo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* AI Agents Grid */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Three Powerful AI Agents
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Each agent is specialized for a specific aspect of your legal education and career
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {agentCards.map((card, idx) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/80 dark:border-slate-700/50 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] animate-fade-in"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Gradient Background with enhanced transition */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 transition-all duration-500 group-hover:opacity-100`} aria-hidden="true" />
              
              {/* Content */}
              <div className="relative p-6 space-y-4">
                {/* Icon & Tag with enhanced animations */}
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 text-slate-700 dark:text-slate-200 shadow-md group-hover:bg-white/20 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {card.icon}
                  </div>
                  <span className="pill text-[9px] group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30 group-hover:scale-105 transition-all duration-300">
                    {card.tag}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-white transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 group-hover:text-white/90 transition-colors duration-300">
                      {card.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {card.description}
                  </p>
                </div>

                {/* Action */}
                <div className="flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 group-hover:text-white transition-colors duration-300 pt-2">
                  <span>Explore {card.title}</span>
                  <svg className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* System Status Card with enhanced styling */}
      <div className="card p-6 hover:shadow-xl transition-all duration-500">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-success-500 to-success-600 text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0121 12c0 2.178-.615 4.214-1.682 5.944M4.318 5.944A11.957 11.957 0 003 12c0 2.178.615 4.214 1.682 5.944m15 0A11.955 11.955 0 0112 21c-2.178 0-4.214-.615-5.944-1.682m11.888 0A11.955 11.955 0 0112 21c-2.178 0-4.214-.615-5.944-1.682" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">System Status</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">All services operational</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/60 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 p-4 transition-all duration-300 hover:shadow-md hover:scale-105 hover:bg-white dark:hover:bg-slate-800 cursor-default">
                <div className="flex items-center gap-2 mb-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"></span>
                  </span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Backend API</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">FastAPI server running</p>
              </div>
              <div className="rounded-xl border border-slate-200/60 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 p-4 transition-all duration-300 hover:shadow-md hover:scale-105 hover:bg-white dark:hover:bg-slate-800 cursor-default">
                <div className="flex items-center gap-2 mb-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"></span>
                  </span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Gemini AI</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Connected & ready</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-950 dark:to-accent-950 p-4 w-48">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Quick Stats</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Uptime</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">99.9%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Response</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">&lt;200ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
