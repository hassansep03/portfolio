import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Education() {
  const { education } = resumeData;
  const item = education.items[0];

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#F8FCFC] text-[#02132B] pt-24 pb-14 sm:pt-32 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-[#02132B]/12 pb-16 sm:pb-20"
        >
          {/* Heading Column */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#029099]">
              {education.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#02132B]">
              {education.title}
            </h2>
          </div>

          {/* Minimal Academic Timeline Item */}
          <div className="lg:col-span-7 relative pl-7 border-l border-[#029099]/40">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#029099] bg-[#F8FCFC]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#029099]">
                <GraduationCap className="h-4 w-4" />
                <span>{item.period}</span>
              </span>
              <span className="rounded-full border border-[#02132B]/15 bg-[#EAF5F4] px-4 py-1 font-mono text-xs font-semibold text-[#00383E]">
                {item.grade}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#02132B]">
              {item.institution}
            </h3>
            <p className="mt-2 text-base sm:text-lg font-medium text-[#00383E]">
              {item.degree}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#02132B]/65">
              <MapPin className="h-4 w-4 text-[#029099]" />
              <span>{item.location}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
