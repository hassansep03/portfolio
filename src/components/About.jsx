import { useState } from 'react';
import { motion } from 'framer-motion';
import SignatureMark from './SignatureMark';
import { resumeData } from '../data/resumeData';

export default function About() {
  const { about } = resumeData;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5F4] via-[#F8FCFC] to-[#EAF5F4] text-[#02132B] py-24 sm:py-28 lg:py-36"
    >
      {/* Top Soft Misty Horizon Transition from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-44 blur-3xl opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(181, 225, 230, 0.7), transparent 75%)',
        }}
      />

      {/* Ambient Atmospheric Teal Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(2, 144, 153, 0.24), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-10 sm:mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#029099]">
            {about.eyebrow}
          </span>
          <span className="h-[1px] flex-1 max-w-[140px] bg-[#02132B]/15" />
        </motion.div>

        {/* Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Title, Framed Portrait Image, and "QUALITY IS NOT AN ACCIDENT." below */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <h2 className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-[#00383E] mb-6">
              {about.title}
            </h2>

            {/* Responsive Portrait + Phrase/Signature Pair:
                Mobile (<md): stacked | Medium (md..lg): side-by-side | Desktop (lg+): stacked in left column */}
            <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8 md:items-center lg:block">
              {/* Frosted Portrait Frame */}
              <div className="md:col-span-6 glass-panel-light relative overflow-hidden rounded-3xl p-2.5 max-w-md md:max-w-none lg:max-w-md">
                <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#02132B] via-[#00383E] to-[#029099]">
                  {!imgFailed ? (
                    <img
                      src={`${import.meta.env.BASE_URL}profile.png`}
                      alt="MD Hassan — QA Engineer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex min-h-[260px] w-full flex-col items-center justify-center p-6 text-center text-[#B5E1E6]">
                      <span className="font-display text-3xl font-bold tracking-tight text-[#F8FCFC]">
                        MH.
                      </span>
                      <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B5E1E6]/80">
                        Add public/profile.png
                      </span>
                    </div>
                  )}

                  {/* Subtle Misty Horizon Vignette & Frosted Label */}
                  {!imgFailed && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#02132B]/55 via-[#02132B]/15 to-transparent"
                      />
                      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-[#DCEFFA]/28 bg-[#02132B]/55 backdrop-blur-md px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF5F4]">
                        MD HASSAN // QA
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* "QUALITY IS NOT AN ACCIDENT." Phrase + Signature Positioned Next to Image on Medium Screens */}
              <div className="md:col-span-6 relative mt-8 md:mt-0 lg:mt-8 select-none max-w-md md:max-w-none lg:max-w-md">
                <p className="font-display font-bold uppercase leading-[0.88] tracking-[-0.045em] text-[clamp(2.35rem,4.9vw,3.9rem)] md:text-[clamp(2.15rem,4.4vw,3.25rem)] lg:text-[clamp(2.35rem,3.6vw,3.85rem)] text-[#02132B]">
                  <span className="block text-crystal-light">{about.editorialHeadline[0]}</span>
                  <span className="block font-light text-[#00383E]/70">
                    {about.editorialHeadline[1]}
                  </span>
                  <span className="block text-stroke-midnight">
                    {about.editorialHeadline[2]}
                  </span>
                </p>

                <div className="mt-4 md:mt-5 lg:mt-4 flex justify-end pr-2">
                  <SignatureMark
                    sizeClass="text-4xl md:text-[2.5rem] lg:text-[2.75rem]"
                    colorClass="text-[#029099]"
                    strokeColor="#029099"
                    crystal
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Whitespace-Rich Summary, Visual Statement & Technical Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-11"
          >
            <p className="text-lg sm:text-xl leading-[1.8] text-[#02132B]/85 font-normal">
              {about.summary}
            </p>

            {/* Visual Philosophy Statement */}
            <blockquote className="mt-10 border-l-2 border-[#029099] pl-6 py-1">
              <p className="font-display text-xl sm:text-2xl font-medium leading-snug tracking-tight text-[#02132B]">
                {about.statement.lineOne}
                <br />
                <span className="text-crystal-light font-semibold">
                  {about.statement.lineTwo}
                </span>
              </p>
            </blockquote>

            {/* Minimal Technical Metadata Strip */}
            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#02132B]/12 pt-8">
              {about.metadata.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#029099]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-[#02132B]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
