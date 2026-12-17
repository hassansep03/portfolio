import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import CloudAtmosphere from './CloudAtmosphere';
import SignatureMark from './SignatureMark';
import { resumeData } from '../data/resumeData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#02132B] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      <CloudAtmosphere />

      {/* Top Editorial Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.05}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B5E1E6]/15 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#91AEB5]"
        >
          <span>{resumeData.brand.tagline}</span>
          <span className="inline-flex items-center gap-1.5 text-[#B5E1E6]">
            <MapPin className="h-3.5 w-3.5 text-[#029099]" />
            {resumeData.contact.location}
          </span>
        </motion.div>
      </div>

      {/* Main Oversized Crystalline Typography Composition */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.14}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.34em] text-[#B5E1E6] mb-3 sm:mb-4"
        >
          {resumeData.brand.heroLabel}
        </motion.p>

        <div className="relative">
          {/* Soft Luminous Crystalline Halo behind main name */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-4 h-36 w-[70%] max-w-2xl rounded-full bg-[#B5E1E6]/12 blur-3xl"
          />

          {/* Giant Outlined Backdrop Echo */}
          <span
            aria-hidden="true"
            className="pointer-events-none hidden md:block font-display font-bold uppercase leading-[0.84] tracking-[-0.05em] text-stroke-mist select-none absolute -top-6 left-2 text-[clamp(4.5rem,11.8vw,10.5rem)] opacity-40"
          >
            {resumeData.brand.fullName}
          </span>

          {/* Primary Bold Headline (Restored Solid Soft White Editorial Style) */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="relative font-display font-bold uppercase leading-[0.88] tracking-[-0.045em] text-[#F8FCFC] text-[clamp(3.35rem,11.2vw,9.75rem)]"
          >
            {resumeData.brand.fullName}
          </motion.h1>

          {/* Overlapping Handwritten Signature Accent */}
          <div className="mt-3 lg:mt-0 lg:absolute lg:-bottom-10 lg:right-8 flex lg:block justify-end">
            <SignatureMark
              sizeClass="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              colorClass="text-[#B5E1E6]"
              strokeColor="#B5E1E6"
              crystal
            />
          </div>
        </div>

        {/* Role + Supporting Statement */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
          className="mt-8 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="lg:col-span-5 flex items-center gap-4">
            <span className="h-[1px] w-12 bg-[#029099]" />
            <span className="font-display text-lg sm:text-xl md:text-2xl font-medium uppercase tracking-[0.26em] text-[#B5E1E6]">
              {resumeData.brand.role}
            </span>
          </div>

          <p className="lg:col-span-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EAF5F4]/88 font-normal">
            {resumeData.brand.heroSupporting}
          </p>
        </motion.div>

        {/* Hero Crystal CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.46}
          className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4"
        >
          <a
            href="#experience"
            className="btn-crystal group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#F8FCFC]"
          >
            <span>EXPLORE MY WORK</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="btn-crystal-secondary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#F8FCFC]"
          >
            <span>LET&apos;S CONNECT</span>
          </a>

          <a
            href={resumeData.brand.resumeUrl}
            download={resumeData.brand.resumeFilename}
            className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#B5E1E6] transition-colors hover:text-[#F8FCFC]"
          >
            <Download className="h-4 w-4 text-[#029099]" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Philosophy & Vertical Scroll Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 flex items-end justify-between gap-6">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.56}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#91AEB5]"
        >
          {resumeData.brand.philosophy}
        </motion.p>

        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="group flex flex-col items-center gap-2.5 text-[#91AEB5] hover:text-[#B5E1E6] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative h-12 w-[1px] overflow-hidden bg-[#B5E1E6]/25">
            <motion.span
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1/2 bg-[#B5E1E6]"
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
