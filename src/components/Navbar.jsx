import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const animFrameRef = useRef(null);
  const scrollRafRef = useRef(null);
  const navLockRef = useRef(false);

  useEffect(() => {
    const syncScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (navLockRef.current) return;

      if (y < 220) {
        setActiveId('');
        return;
      }

      const probeY = y + 140;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && probeY >= el.offsetTop) {
          current = item.id;
        }
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 60) {
        current = 'contact';
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        syncScrollState();
      });
    };

    syncScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (animFrameRef.current !== null) {
        window.cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const smoothScrollTo = (targetY, onDone) => {
    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      window.scrollTo({ top: targetY, behavior: 'instant' });
      onDone?.();
      return;
    }

    const startY = window.scrollY;
    const delta = targetY - startY;
    if (Math.abs(delta) < 2) {
      onDone?.();
      return;
    }

    const duration = Math.min(880, Math.max(460, Math.abs(delta) * 0.35));
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo({ top: startY + delta * eased, behavior: 'instant' });

      if (progress < 1) {
        animFrameRef.current = window.requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
        onDone?.();
      }
    };

    animFrameRef.current = window.requestAnimationFrame(step);
  };

  const navigateToSection = (e, id) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    setActiveId(id);
    navLockRef.current = true;

    const performScroll = () => {
      if (id === 'hero') {
        window.history.replaceState(null, '', '#hero');
        smoothScrollTo(0, () => {
          navLockRef.current = false;
        });
        return;
      }

      const target = document.getElementById(id);
      if (!target) {
        navLockRef.current = false;
        return;
      }

      const navOffset = window.innerWidth >= 640 ? 72 : 64;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - navOffset
      );
      window.history.replaceState(null, '', `#${id}`);
      smoothScrollTo(targetTop, () => {
        navLockRef.current = false;
      });
    };

    if (wasMobileOpen) {
      window.setTimeout(performScroll, 80);
    } else {
      performScroll();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Dedicated Frosted Backdrop Layer (fades smoothly with easing instead of transition-all flicker) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-[#DCEFFA]/16 bg-[#02132B]/80 backdrop-blur-xl shadow-[inset_0_-1px_0_rgba(255,255,255,0.06),0_12px_36px_rgba(2,19,43,0.38)] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || mobileOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav
        aria-label="Primary Navigation"
        className="relative z-10 mx-auto flex h-16 sm:h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            setActiveId('');
            navigateToSection(e, 'hero');
            setActiveId('');
          }}
          className="group inline-flex shrink-0 items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-[#F8FCFC] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#B5E1E6]"
        >
          <span>{resumeData.brand.monogram}</span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.26em] text-[#91AEB5] group-hover:text-[#B5E1E6] transition-colors duration-300">
            QA
          </span>
        </a>

        {/* Desktop Links inside subtle frosted rail with eased sliding pill */}
        <LayoutGroup id="desktop-nav-pill">
          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-[#DCEFFA]/14 bg-[#EAF5F4]/[0.05] backdrop-blur-md px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => navigateToSection(e, item.id)}
                    className={`relative block whitespace-nowrap rounded-full px-3.5 xl:px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'text-[#F8FCFC]' : 'text-[#91AEB5] hover:text-[#EAF5F4]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-full bg-[#B5E1E6]/20 border border-[#DCEFFA]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] -z-10"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        {/* Resume CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={resumeData.brand.resumeUrl}
            download={resumeData.brand.resumeFilename}
            className="btn-crystal-secondary hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#EAF5F4] hover:text-[#F8FCFC]"
          >
            <Download className="h-3.5 w-3.5 text-[#B5E1E6]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-crystal-secondary inline-flex lg:hidden items-center justify-center rounded-full p-2.5 text-[#F8FCFC] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="relative z-10 lg:hidden overflow-hidden border-t border-[#DCEFFA]/14 bg-[#02132B]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(2,19,43,0.5)]"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.03, ease: EASE_EDITORIAL }}
                    onClick={(e) => navigateToSection(e, item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#B5E1E6]/18 text-[#F8FCFC] border border-[#DCEFFA]/25'
                        : 'text-[#91AEB5] hover:bg-[#00383E]/50 hover:text-[#F8FCFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#B5E1E6]" />}
                  </motion.a>
                );
              })}

              <a
                href={resumeData.brand.resumeUrl}
                download={resumeData.brand.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="btn-crystal mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FCFC]"
              >
                <Download className="h-4 w-4 text-[#B5E1E6]" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
