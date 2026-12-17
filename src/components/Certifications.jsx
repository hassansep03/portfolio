import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Certifications() {
  const { certifications } = resumeData;

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FCFC] to-[#EAF5F4] text-[#02132B] pt-12 pb-24 sm:pt-14 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Heading Column */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#029099]">
              {certifications.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#02132B]">
              {certifications.title}
            </h2>
          </div>

          {/* Minimal Certificate Plaques */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.items.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between border border-[#02132B]/14 bg-[#F8FCFC] p-7 transition-all duration-300 hover:border-[#029099]/60 hover:shadow-[0_18px_45px_rgba(2,19,43,0.06)]"
              >
                {/* Minimal Certificate Corner Flourish */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-1 w-14 bg-[#029099] transition-all duration-300 group-hover:w-24"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#029099]">
                      {cert.issuer}
                    </span>
                    <Award className="h-5 w-5 text-[#029099]/80" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#02132B]">
                    {cert.title}
                  </h3>
                </div>

                <p className="mt-6 border-t border-[#02132B]/10 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00383E]/70">
                  {cert.category}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
