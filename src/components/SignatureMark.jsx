import { motion } from 'framer-motion';

/**
 * Custom handwritten signature wordmark for "Md Hassan".
 * Pairs calligraphic Allura lettering with crystalline luminous highlights and a flowing underline flourish.
 */
export default function SignatureMark({
  className = '',
  colorClass = 'text-[#B5E1E6]',
  strokeColor = '#B5E1E6',
  sizeClass = 'text-4xl sm:text-5xl md:text-6xl',
  animate = true,
  crystal = true,
}) {
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <motion.span
        initial={animate ? { opacity: 0, y: 10, filter: 'blur(4px)' } : false}
        whileInView={animate ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`font-script leading-none tracking-wide ${sizeClass} ${colorClass}`}
        style={
          crystal
            ? {
                textShadow:
                  '0 1px 0 rgba(255, 255, 255, 0.28), 0 8px 28px rgba(181, 225, 230, 0.32)',
              }
            : { textShadow: '0 8px 32px rgba(2, 144, 153, 0.25)' }
        }
      >
        Md Hassan
      </motion.span>
      <svg
        viewBox="0 0 220 22"
        fill="none"
        aria-hidden="true"
        className="w-36 sm:w-44 md:w-48 h-4 -mt-1 opacity-85"
      >
        <motion.path
          d="M4 13 C 48 4, 118 2, 178 9 C 194 11, 208 8, 215 5"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          whileInView={animate ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M126 15 C 148 13, 170 12, 189 14"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.55"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          whileInView={animate ? { pathLength: 1, opacity: 0.55 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
