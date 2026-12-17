import {
  Activity,
  Bot,
  Boxes,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Cpu,
  Database,
  FileCheck2,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  MessageSquare,
  Network,
  Play,
  Radar,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Workflow,
} from 'lucide-react';

/**
 * Custom crisp SVG marks for key QA & programming tools, styled to blend
 * seamlessly with the Mist Aqua (#B5E1E6) / Atmospheric Teal (#029099) palette.
 */
function PlaywrightIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 9.5C5 7.5 11.5 6 15.5 7.5C15.5 14 13.5 21 9 23.5C6.2 21 5 15.5 5 9.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M27 7.5C27 5.5 20.5 4.5 16.5 6.5C16.5 14 18.5 22 23 25C25.8 22 27 15 27 7.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="12.5" r="1" fill="currentColor" />
      <circle cx="12.5" cy="12" r="1" fill="currentColor" />
      <path d="M8.8 16.2C9.8 17.5 11.5 17.5 12.6 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="12" r="1" fill="currentColor" />
      <circle cx="23.4" cy="12.5" r="1" fill="currentColor" />
      <path d="M19.8 16.5C21 18 22.8 18 24 16.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PythonIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M15.8 5C11.2 5 11.5 7 11.5 7V9.8H16V10.8H9.4C9.4 10.8 6 10.4 6 15.2C6 20 8.9 19.8 8.9 19.8H10.8V17.4C10.8 17.4 10.7 14.5 13.6 14.5H18.4C18.4 14.5 21 14.5 21 11.9V7.5C21 7.5 21.4 5 15.8 5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 27C20.8 27 20.5 25 20.5 25V22.2H16V21.2H22.6C22.6 21.2 26 21.6 26 16.8C26 12 23.1 12.2 23.1 12.2H21.2V14.6C21.2 14.6 21.3 17.5 18.4 17.5H13.6C13.6 17.5 11 17.5 11 20.1V24.5C11 24.5 10.6 27 16.2 27Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="13.7" cy="7.7" r="1" fill="currentColor" />
      <circle cx="18.3" cy="24.3" r="1" fill="currentColor" />
    </svg>
  );
}

function Html5Icon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 5.5H25.5L23.7 23.5L16 26.5L8.3 23.5L6.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M21 10.5H11.2L11.6 15H20.4L19.8 20.5L16 21.7L12.2 20.5L12 18.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Css3Icon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 5.5H25.5L23.7 23.5L16 26.5L8.3 23.5L6.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 10.5H21L15.5 14.8H20.4L19.8 20.5L16 21.7L12.2 20.5L11.9 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function JiraIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 5L26 15L21 20L16 15L11 20L6 15L16 5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M16 15L21 20L16 27L11 20L16 15Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SeleniumIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="5.5" y="5.5" width="21" height="21" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M14.8 11.2C14.8 10.4 13.7 9.8 12.2 9.8C10.5 9.8 9.5 10.7 9.5 11.9C9.5 14.2 15 13.4 15 16.4C15 17.9 13.7 19 11.8 19C10.2 19 9.2 18.2 9 17.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M17.5 17.5L19.8 19.8L24.2 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DockerIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="12.5" width="3.2" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="13.4" y="12.5" width="3.2" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="17.8" y="12.5" width="3.2" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="13.4" y="8.5" width="3.2" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="17.8" y="8.5" width="3.2" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M5 17.5H23.5C24.8 15.8 25.8 14.5 27.5 14.8C27.2 17.8 25 24.5 15 24.5C7.8 24.5 5 20.5 5 17.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="9.8" cy="20.2" r="0.9" fill="currentColor" />
    </svg>
  );
}

function JenkinsIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12.5 9.2L13.5 6.2H18.5L19.5 9.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="13.8" cy="13.5" r="0.9" fill="currentColor" />
      <circle cx="18.2" cy="13.5" r="0.9" fill="currentColor" />
      <path d="M14 16.5C15 17.4 17 17.4 18 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M10.5 25.5C11.2 22.3 13.3 21 16 21C18.7 21 20.8 22.3 21.5 25.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M14.2 22.2L16 23.4L17.8 22.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function JavaScriptIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="5.5" y="5.5" width="21" height="21" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M14.2 14V20.2C14.2 21.8 13.3 22.6 11.9 22.6C10.9 22.6 10.2 22.1 9.8 21.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M22.2 15.3C21.8 14.5 21 14 19.7 14C18.2 14 17.3 14.8 17.3 15.9C17.3 18.2 22.5 17.3 22.5 20.3C22.5 21.7 21.3 22.6 19.6 22.6C18.1 22.6 17.1 21.9 16.7 20.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TestNGIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <polygon
        points="16,4.5 26,10.2 26,21.8 16,27.5 6,21.8 6,10.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M10.5 13H16M13.25 13V19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M18 19.5V13L22 19.5V13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SKILL_ICON_MAP = {
  // Testing Tools & Technologies
  Playwright: PlaywrightIcon,
  Python: PythonIcon,
  Postman: Send,
  Jira: JiraIcon,
  Selenium: SeleniumIcon,
  TestRail: ClipboardCheck,
  'Charles Proxy': Radar,
  'Android Studio': Smartphone,
  'Chrome DevTools': Terminal,
  Git: GitBranch,
  AI: Bot,

  // Programming & Query Languages
  SQL: Database,
  HTML: Html5Icon,
  CSS: Css3Icon,
  JavaScript: JavaScriptIcon,
  Gherkin: FileCode2,
  Cucumber: Workflow,
  Jenkins: JenkinsIcon,
  TestNG: TestNGIcon,
  Docker: DockerIcon,

  // QA & Software Testing
  'Manual Testing': Search,
  'Automation Testing': Cpu,
  'AI-Assisted Testing': Bot,
  'Functional Testing': CheckCircle2,
  'Regression Testing': RefreshCw,
  'Exploratory Testing': Compass,
  'Mobile Application Testing': Smartphone,
  'API Testing': Network,
  'Sanity Testing': Activity,
  'Test Plan & Test Case Design': FileCheck2,
  'Defect Reporting & Tracking': Bug,
  UAT: ShieldCheck,
  STLC: Workflow,
  BDD: Layers,
  POM: Boxes,

  // Soft Skills
  Communication: MessageSquare,
  Leadership: Sparkles,
  'Time Management': Clock,
  'Problem Solving': Play,
  'Cross-Functional Collaboration': Users,
};

export function SkillIcon({ name, className = 'h-7 w-7' }) {
  const IconComponent = SKILL_ICON_MAP[name] || Globe;
  return <IconComponent className={className} />;
}
