import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Misty turquoise mountain silhouettes, drifting cloud veils, and subtle crystalline light refraction.
 */
export default function CloudAtmosphere() {
  const { scrollY } = useScroll();
  const farMountainsY = useTransform(scrollY, [0, 900], [0, 80]);
  const midMountainsY = useTransform(scrollY, [0, 900], [0, 125]);
  const mistDriftY = useTransform(scrollY, [0, 900], [0, 50]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deep Midnight Navy -> Ocean Teal -> Pale Mist Horizon Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 62% 28%, rgba(2, 144, 153, 0.34) 0%, rgba(0, 56, 62, 0.62) 44%, rgba(2, 19, 43, 0.98) 100%)',
        }}
      />

      {/* Soft Refracted Crystalline Light Beam (Diagonal icy aqua prism ray) */}
      <div
        className="absolute -top-32 left-[18%] h-[135%] w-72 sm:w-96 rotate-[24deg] blur-2xl opacity-25"
        style={{
          background:
            'linear-gradient(180deg, rgba(234, 245, 244, 0.28) 0%, rgba(181, 225, 230, 0.14) 45%, transparent 82%)',
        }}
      />

      {/* Subtle Translucent Geometric Crystal Facets in Distant Sky */}
      <div
        className="hidden md:block absolute top-[14%] right-[9%] h-64 w-64 rotate-12 rounded-3xl border border-[#B5E1E6]/10 opacity-35"
        style={{
          background:
            'linear-gradient(135deg, rgba(234, 245, 244, 0.05) 0%, rgba(2, 144, 153, 0.02) 60%, transparent 100%)',
          backdropFilter: 'blur(4px)',
        }}
      />
      <div
        className="hidden lg:block absolute top-[26%] right-[17%] h-40 w-40 -rotate-12 rounded-2xl border border-[#F8FCFC]/10 opacity-30"
        style={{
          background:
            'linear-gradient(160deg, rgba(181, 225, 230, 0.06) 0%, transparent 75%)',
        }}
      />

      {/* Soft Aqua Atmospheric Sun/Moon Glow behind hero typography */}
      <div
        className="animate-cloud-slow absolute -top-24 right-[-8%] h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(181, 225, 230, 0.38) 0%, rgba(2, 144, 153, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Secondary lower left atmospheric haze */}
      <div
        className="animate-cloud-reverse absolute bottom-[14%] -left-28 h-[420px] w-[620px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(2, 144, 153, 0.32) 0%, rgba(0, 56, 62, 0.15) 52%, transparent 75%)',
        }}
      />

      {/* Distant Misty Mountain Ridge Layer */}
      <motion.svg
        style={{ y: farMountainsY }}
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="absolute bottom-[10%] left-0 w-full h-[46%] min-h-[260px] opacity-65"
      >
        <defs>
          <linearGradient id="farRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#029099" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#00383E" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#02132B" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M0,330 C160,250 280,295 420,210 C560,125 690,235 840,175 C990,115 1130,220 1280,150 C1360,112 1410,145 1440,168 L1440,520 L0,520 Z"
          fill="url(#farRidge)"
        />
      </motion.svg>

      {/* Cloud Veil 1 between ridges */}
      <motion.div
        style={{ y: mistDriftY }}
        className="animate-cloud-slow absolute bottom-[16%] -left-[10%] w-[120%] h-40 sm:h-52 rounded-full blur-2xl opacity-55"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(181,225,230,0.14) 22%, rgba(234,245,244,0.22) 52%, rgba(181,225,230,0.12) 80%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Midground Deep Ocean Teal Mountain Layer */}
      <motion.svg
        style={{ y: midMountainsY }}
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[36%] min-h-[210px] opacity-90"
      >
        <defs>
          <linearGradient id="midRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00383E" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#021D34" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#02132B" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0,260 C190,195 310,270 490,190 C650,120 790,245 960,185 C1130,125 1270,225 1440,175 L1440,420 L0,420 Z"
          fill="url(#midRidge)"
        />
      </motion.svg>

      {/* Drifting Foreground Mist Veil transitioning into lower sections */}
      <div
        className="animate-cloud-reverse absolute -bottom-10 -left-[8%] w-[116%] h-36 blur-2xl opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 70% 100% at 50% 85%, rgba(181, 225, 230, 0.24), rgba(2, 19, 43, 0.92) 72%)',
        }}
      />

      {/* Subtle Grain Overlay */}
      <div className="grain-overlay absolute inset-0 pointer-events-none" />
    </div>
  );
}
