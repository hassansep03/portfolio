import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Footer() {
  const { brand, contact } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#B5E1E6]/12 bg-[#02132B] text-[#91AEB5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-[#F8FCFC]">
              {brand.fullName}
            </p>
            <p className="mt-1 text-sm text-[#91AEB5]">Quality in every detail.</p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EAF5F4] hover:text-[#B5E1E6] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#029099]" />
              <span>Email</span>
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EAF5F4] hover:text-[#B5E1E6] transition-colors"
            >
              <Linkedin className="h-4 w-4 text-[#029099]" />
              <span>LinkedIn</span>
            </a>

            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EAF5F4] hover:text-[#B5E1E6] transition-colors"
              >
                <Github className="h-4 w-4 text-[#029099]" />
                <span>GitHub</span>
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-[#B5E1E6]/25 bg-[#00383E]/45 px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-[#B5E1E6] transition-colors hover:border-[#B5E1E6] hover:text-[#F8FCFC] cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-[#B5E1E6]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#91AEB5]/80">
          <p>&copy; 2026 MD Hassan. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.2em] text-[10px]">
            {brand.philosophy}
          </p>
        </div>
      </div>
    </footer>
  );
}
