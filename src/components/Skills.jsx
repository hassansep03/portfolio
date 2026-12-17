import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { SkillIcon } from './SkillIcons';

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'tools-tech', label: 'Tools & Technologies' },
  { id: 'languages', label: 'Languages' },
  { id: 'qa-testing', label: 'QA & Testing' },
  { id: 'soft-skills', label: 'Soft Skills' },
];

export default function Skills() {
  const { skills } = resumeData;
  const [activeTab, setActiveTab] = useState('all');

  const coreNames = new Set(skills.coreTools.map((t) => t.name));

  const visibleCategories =
    activeTab === 'all'
      ? skills.categories
      : skills.categories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-[#00383E] via-[#022138] to-[#02132B] text-[#F8FCFC] py-24 sm:py-32 lg:py-36"
    >
      {/* Ambient Radial Mist & Soft Crystal Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[460px] w-[640px] rounded-full blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(181, 225, 230, 0.24), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[-6%] h-72 w-72 rotate-12 rounded-3xl border border-[#B5E1E6]/10 opacity-30"
        style={{
          background: 'linear-gradient(135deg, rgba(234, 245, 244, 0.04), transparent 70%)',
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Centered Reference-Inspired Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#B5E1E6]">
            {skills.eyebrow}
          </span>
          <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.6rem,6vw,4.5rem)] text-crystal-dark">
            {skills.title}
          </h2>
          <p className="mt-4 font-sans text-base sm:text-lg text-[#91AEB5]">
            {skills.subtitle}
          </p>
        </motion.div>

        {/* Frosted Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-250 cursor-pointer ${
                  active
                    ? 'bg-[#B5E1E6] text-[#02132B] font-semibold shadow-[0_8px_24px_rgba(181,225,230,0.22)]'
                    : 'border border-[#DCEFFA]/18 bg-[#EAF5F4]/[0.04] text-[#91AEB5] hover:border-[#B5E1E6]/45 hover:text-[#F8FCFC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Centered-Icon Card Grid (Inspired by Reference Layout, Preserving Cloudy Teal UI) */}
        <div className="mt-12 space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              {activeTab === 'all' && (
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B5E1E6]">
                    {category.label}
                  </span>
                  <span className="h-[1px] flex-1 bg-[#B5E1E6]/12" />
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                {category.items.map((skill, idx) => {
                  const isCore = coreNames.has(skill);
                  return (
                    <motion.div
                      key={`${category.id}-${skill}`}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
                      className={`glass-panel group relative flex min-h-[126px] flex-col items-center justify-center gap-3.5 overflow-hidden rounded-2xl px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B5E1E6]/50 ${
                        isCore ? 'border-[#B5E1E6]/32' : ''
                      }`}
                    >
                      {/* Hover Atmospheric Teal/Aqua Spotlight (mirrors reference card glow in our palette) */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                          isCore ? 'opacity-45 group-hover:opacity-95' : 'opacity-0 group-hover:opacity-90'
                        }`}
                        style={{
                          background:
                            'radial-gradient(circle at 50% 38%, rgba(2, 144, 153, 0.28) 0%, rgba(181, 225, 230, 0.08) 45%, transparent 78%)',
                        }}
                      />

                      {isCore && (
                        <span
                          title="Core Technical Tool"
                          className="absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-[#B5E1E6] shadow-[0_0_8px_rgba(181,225,230,0.8)]"
                        />
                      )}

                      <div className="relative z-10 flex h-10 w-10 items-center justify-center text-[#B5E1E6] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#F8FCFC]">
                        <SkillIcon name={skill} className="h-7 w-7" />
                      </div>

                      <span className="relative z-10 text-xs sm:text-sm font-medium leading-snug text-[#EAF5F4] transition-colors group-hover:text-[#F8FCFC]">
                        {skill}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
