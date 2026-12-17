import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CloudSun,
  FileCode2,
  ShieldAlert,
  ArrowUpRight,
  FolderTree,
  CheckCircle2,
  Github,
  Terminal,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

function WeatherProjectCard({ project }) {
  const [unit, setUnit] = useState('C');
  const displayTemp = unit === 'C' ? '24°C' : '75°F';
  const feelsLike = unit === 'C' ? '22°C' : '72°F';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
    >
      {/* Left Visual Column: Atmospheric Weather Scene & Frosted Crystal Preview */}
      <div className="lg:col-span-6 group relative overflow-hidden rounded-3xl border border-[#B5E1E6]/35 bg-gradient-to-br from-[#02132B] via-[#00383E] to-[#029099] p-7 sm:p-10 text-[#F8FCFC] shadow-[0_28px_70px_rgba(2,19,43,0.18)] flex flex-col justify-between min-h-[420px]">
        <div
          aria-hidden="true"
          className="animate-cloud-slow pointer-events-none absolute -top-12 -right-12 h-72 w-72 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(181, 225, 230, 0.55), transparent 70%)',
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-44 opacity-30 transition-transform duration-700 group-hover:scale-105"
        >
          <path
            d="M0,150 C90,100 180,170 280,115 C370,65 470,145 600,90 L600,220 L0,220 Z"
            fill="#B5E1E6"
          />
          <path
            d="M0,185 C130,145 230,195 360,155 C470,120 530,165 600,145 L600,220 L0,220 Z"
            fill="#02132B"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#B5E1E6]">
            PROJECT {project.index} // {project.category}
          </span>
          <CloudSun className="h-6 w-6 text-[#B5E1E6]" />
        </div>

        {/* Interactive Telemetry & Modular Files Preview */}
        <div className="glass-panel relative z-10 my-8 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91AEB5]">
                OpenWeatherMap REST Architecture
              </p>
              <p className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-crystal-dark">
                {displayTemp}
              </p>
              <p className="mt-1 text-xs text-[#B5E1E6]">
                Feels like {feelsLike} · Edge-case resilient UI
              </p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#91AEB5]">
                conversion.js
              </span>
              <div
                role="group"
                aria-label="Temperature unit preview toggle"
                className="inline-flex rounded-full border border-[#DCEFFA]/25 bg-[#00383E]/65 backdrop-blur-md p-1"
              >
                {['C', 'F'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`rounded-full px-3.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      unit === u
                        ? 'bg-[#B5E1E6] text-[#02132B]'
                        : 'text-[#EAF5F4] hover:text-[#B5E1E6]'
                    }`}
                  >
                    °{u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#DCEFFA]/15 pt-4">
            {project.modules.map((mod) => (
              <div
                key={mod.file}
                className="rounded-xl border border-[#DCEFFA]/12 bg-[#02132B]/40 px-3 py-2.5"
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#B5E1E6]">
                  <FileCode2 className="h-3.5 w-3.5 text-[#029099] shrink-0" />
                  <span>{mod.file}</span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#91AEB5]">{mod.purpose}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#DCEFFA]/25 bg-[#EAF5F4]/[0.07] backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-[#EAF5F4]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Right Editorial Details Column */}
      <div className="glass-panel-light lg:col-span-6 rounded-3xl p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-5xl sm:text-6xl font-light tracking-tight text-[#029099]/55">
              {project.index}
            </span>
            <span className="h-[1px] flex-1 bg-[#02132B]/12" />
          </div>

          <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-[#02132B] leading-[1.06]">
            {project.title}
          </h3>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#02132B]/80">
            {project.overview}
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#029099]">
              <ShieldAlert className="h-4 w-4" />
              <span>Architecture &amp; Quality Validation</span>
            </div>

            <ul className="space-y-3.5">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#02132B]/85"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#029099]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#02132B]/12 pt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#02132B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FCFC] transition-colors hover:bg-[#00383E]"
          >
            <Github className="h-4 w-4 text-[#B5E1E6]" />
            <span>{project.githubLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <span className="font-mono text-[11px] text-[#00383E]/70">
            Live demo not hosted
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function AutomationProjectCard({ project }) {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const activeModule = project.functionalModules[activeModuleIdx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
    >
      {/* Editorial Details Column (Left on desktop for asymmetrical editorial rhythm) */}
      <div className="glass-panel-light lg:col-span-6 order-2 lg:order-1 rounded-3xl p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-5xl sm:text-6xl font-light tracking-tight text-[#029099]/55">
              {project.index}
            </span>
            <span className="h-[1px] flex-1 bg-[#02132B]/12" />
          </div>

          <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.03em] text-[#02132B] leading-[1.08]">
            {project.title}
          </h3>

          <p className="mt-5 text-base leading-relaxed text-[#02132B]/80">
            {project.overview}
          </p>

          {/* Key Contributions */}
          <div className="mt-7 space-y-3.5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#029099]">
              <Terminal className="h-4 w-4" />
              <span>Framework Contributions &amp; Objectives</span>
            </div>
            <ul className="space-y-3">
              {project.contributions.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#02132B]/85"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#029099]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Learnings Summary */}
          <div className="mt-7 rounded-2xl border border-[#02132B]/10 bg-[#F8FCFC]/80 p-4 sm:p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#029099] mb-2.5">
              Key Learnings &amp; Outcomes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.learnings.map((learning, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#00383E]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#029099] mt-0.5" />
                  <span>{learning}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#02132B]/12 pt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#02132B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FCFC] transition-colors hover:bg-[#00383E]"
          >
            <Github className="h-4 w-4 text-[#B5E1E6]" />
            <span>{project.githubLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <span className="font-mono text-[11px] text-[#00383E]/75">
            Java Selenium &rarr; Python Pytest POM
          </span>
        </div>
      </div>

      {/* Atmospheric Dark Frosted Blueprint Column (Right on desktop) */}
      <div className="lg:col-span-6 order-1 lg:order-2 group relative overflow-hidden rounded-3xl border border-[#B5E1E6]/35 bg-gradient-to-br from-[#02132B] via-[#022138] to-[#00383E] p-7 sm:p-10 text-[#F8FCFC] shadow-[0_28px_70px_rgba(2,19,43,0.18)] flex flex-col justify-between min-h-[460px]">
        <div
          aria-hidden="true"
          className="animate-cloud-reverse pointer-events-none absolute -bottom-12 -left-12 h-72 w-72 rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(2, 144, 153, 0.55), transparent 70%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B5E1E6]">
            PROJECT {project.index} // {project.category}
          </span>
          <FolderTree className="h-6 w-6 text-[#B5E1E6] shrink-0" />
        </div>

        {/* Interactive Test Coverage Explorer + Framework Architecture */}
        <div className="relative z-10 my-7 space-y-5">
          {/* Interactive Functional Modules Tabs */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91AEB5]">
                Automated Test Coverage Modules
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B5E1E6]">
                {activeModuleIdx + 1} / {project.functionalModules.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4" role="tablist" aria-label="Guru99 Bank test modules">
              {project.functionalModules.map((mod, idx) => (
                <button
                  key={mod.name}
                  type="button"
                  role="tab"
                  aria-selected={activeModuleIdx === idx}
                  onClick={() => setActiveModuleIdx(idx)}
                  className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    activeModuleIdx === idx
                      ? 'bg-[#B5E1E6] text-[#02132B] font-semibold'
                      : 'border border-[#DCEFFA]/18 bg-[#02132B]/45 text-[#EAF5F4]/85 hover:border-[#B5E1E6]/45'
                  }`}
                >
                  {mod.name}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[#DCEFFA]/14 bg-[#02132B]/50 p-4">
              <p className="font-display text-base font-semibold text-[#B5E1E6]">
                {activeModule.name}
              </p>
              <ul className="mt-2.5 space-y-2">
                {activeModule.checks.map((check, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EAF5F4]/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#029099]" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* POM Framework Design Tree */}
          <div className="glass-panel rounded-2xl p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91AEB5] mb-3">
              Modular POM Framework Design
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.frameworkStructure.map((node) => (
                <div
                  key={node.file}
                  className="rounded-xl border border-[#DCEFFA]/12 bg-[#02132B]/40 px-3 py-2.5"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#B5E1E6]">
                    <FileCode2 className="h-3.5 w-3.5 text-[#029099] shrink-0" />
                    <span>{node.file}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#91AEB5]">{node.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#DCEFFA]/25 bg-[#EAF5F4]/[0.07] backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-[#EAF5F4]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects } = resumeData;
  const weatherProject = projects.items.find((p) => p.type === 'weather');
  const automationProject = projects.items.find((p) => p.type === 'automation');

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5F4] via-[#E1F0F0] to-[#F8FCFC] text-[#02132B] py-24 sm:py-32 lg:py-36"
    >
      {/* Atmospheric Mist Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-[-12%] h-[460px] w-[580px] rounded-full blur-3xl opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(2, 144, 153, 0.22), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#02132B]/12 pb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#029099]">
              {projects.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.6rem,7vw,5.2rem)] text-crystal-light">
              {projects.title}
            </h2>
          </div>
          <p className="font-display text-lg sm:text-xl text-[#00383E]/75 max-w-md md:text-right">
            {projects.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 space-y-20 sm:space-y-24">
          {weatherProject && <WeatherProjectCard project={weatherProject} />}
          {automationProject && <AutomationProjectCard project={automationProject} />}
        </div>
      </div>
    </section>
  );
}
