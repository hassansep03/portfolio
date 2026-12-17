import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Bug, ShieldCheck, Layers } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const PILLAR_ICONS = [Layers, ShieldCheck, Bug];

export default function Experience() {
  const { experience } = resumeData;
  const item = experience.items[0];
  const [openPillars, setOpenPillars] = useState([0, 1, 2]);

  const togglePillar = (idx) => {
    setOpenPillars((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section
      id="experience"
      className="relative overflow-x-clip bg-gradient-to-b from-[#02132B] via-[#021933] to-[#00383E] text-[#F8FCFC] py-24 sm:py-32 lg:py-36"
    >
      {/* Background Atmospherics (isolated overflow-hidden so lg:sticky works on section content) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-0 left-1/4 h-[520px] w-[520px] rounded-full blur-3xl opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(2, 144, 153, 0.4), transparent 70%)',
          }}
        />
        <div
          className="absolute -top-10 right-[15%] h-96 w-56 rotate-[22deg] blur-2xl opacity-20"
          style={{
            background: 'linear-gradient(180deg, rgba(181, 225, 230, 0.25), transparent 80%)',
          }}
        />
        <div className="grain-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#B5E1E6]/15 pb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#B5E1E6]">
              {experience.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.8rem,7.5vw,5.8rem)] text-crystal-dark">
              {experience.title}
            </h2>
          </div>
          <p className="font-display text-lg sm:text-xl text-[#91AEB5] max-w-md md:text-right">
            Where <span className="text-[#B5E1E6] font-medium">precision</span> meets practice.
          </p>
        </motion.div>

        {/* Main Experience Editorial Timeline Block */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Summary Column: stays pinned alongside Focus Areas 01-03 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCEFFA]/25 bg-[#EAF5F4]/[0.06] backdrop-blur-md px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B5E1E6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#029099]" />
              <span>{item.dateNote}</span>
            </div>

            <div className="mt-5">
              <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F8FCFC]">
                {item.company}
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium text-[#B5E1E6]">
                {item.role}
              </h3>
            </div>

            {/* Verified Metrics Showcase (Frosted Glass Panels) */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {item.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-panel relative overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-[#B5E1E6]/45"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-crystal-dark">
                      {metric.value}
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#B5E1E6]">
                      {metric.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#91AEB5]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Technology Chips */}
            <div className="mt-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#91AEB5] mb-3">
                Stack &amp; QA Tooling
              </p>
              <div className="flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#B5E1E6]/20 bg-[#EAF5F4]/[0.05] backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-[#EAF5F4] transition-colors hover:border-[#B5E1E6]/50 hover:bg-[#029099]/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Vertical Timeline & Selected Frosted Detail Pillars */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10 border-l border-[#B5E1E6]/20 space-y-6">
            {item.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const isOpen = openPillars.includes(idx);

              return (
                <motion.article
                  key={pillar.category}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75, delay: idx * 0.08 }}
                  className="glass-panel relative rounded-2xl transition-colors duration-300 hover:border-[#DCEFFA]/35"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#B5E1E6] bg-[#02132B]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#029099]" />
                  </span>

                  <button
                    type="button"
                    onClick={() => togglePillar(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-6 sm:p-7 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCEFFA]/25 bg-[#029099]/20 text-[#B5E1E6] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B5E1E6]/85">
                          0{idx + 1} // Focus Area
                        </span>
                        <h4 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F8FCFC]">
                          {pillar.category}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#91AEB5] leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-[#B5E1E6] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-3.5 border-t border-[#DCEFFA]/12 px-6 pb-7 pt-5 sm:px-7">
                          {pillar.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#EAF5F4]/90"
                            >
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#029099]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
