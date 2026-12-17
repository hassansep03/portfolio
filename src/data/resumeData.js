export const resumeData = {
  brand: {
    monogram: 'MH.',
    signature: 'Md Hassan',
    fullName: 'MD HASSAN',
    role: 'QA ENGINEER',
    tagline: 'Beyond the Ordinary — Quality in Every Detail.',
    heroLabel: "HELLO, I'M",
    heroSupporting:
      'Ensuring software quality through thoughtful testing, intelligent automation, AI-assisted testing, and attention to every detail.',
    philosophy: 'Clear thinking. Quiet confidence. Exceptional quality.',
    resumeUrl: `${import.meta.env.BASE_URL}MD_Hassan_Resume.pdf`,
    resumeFilename: 'MD_Hassan_QA_Engineer_Resume.pdf',
  },

  contact: {
    email: 'hassansep03@gmail.com',
    phone: '+91 6205507005',
    phoneHref: 'tel:+916205507005',
    location: 'Gurugram, Haryana, India',
    linkedin: 'https://linkedin.com/in/md-hassan-466466230',
    github: 'https://github.com/hassansep03',
  },

  about: {
    eyebrow: '01 / PROFILE',
    title: 'THE PERSON BEHIND THE PROCESS.',
    editorialHeadline: ['QUALITY', 'IS NOT AN', 'ACCIDENT.'],
    summary:
      'QA Engineer with hands-on experience in manual and automation testing of web and mobile applications, covering functional, regression, exploratory, and API testing. Proficient in Python, Playwright, POM, BDD (Behave), Postman, Jira, and TestRail, with experience in test planning, test automation, defect management, and Allure reporting. Strong understanding of SDLC, STLC, and QA best practices, with a focus on delivering reliable, high-quality software through systematic testing and analytical problem-solving.',
    statement: {
      lineOne: 'Curiosity finds the problem.',
      lineTwo: 'Precision builds the solution.',
    },
    metadata: [
      { label: 'DISCIPLINE', value: 'Manual, Automation & AI-Assisted QA' },
      { label: 'DOMAINS', value: 'Web, Mobile & API Systems' },
      { label: 'FRAMEWORKS', value: 'Playwright · POM · Behave (BDD)' },
      { label: 'BASE', value: 'Gurugram, India' },
    ],
  },

  experience: {
    eyebrow: '02 / EXPERIENCE',
    title: 'EXPERIENCE.',
    subtitle: 'Where precision meets practice.',
    items: [
      {
        id: 'a1qa',
        company: 'A1QA',
        role: 'QA Functional Testing Intern',
        dateNote: 'Internship Tenure — Verified Resume Record',
        metrics: [
          {
            value: '53',
            label: 'DEFECTS IDENTIFIED',
            detail: 'Logged in Jira with full reproduction steps and expected vs. actual outcomes.',
          },
          {
            value: '80%+',
            label: 'DEFECT IDENTIFICATION',
            detail: 'Achieved against a 60% benchmark target across test cycles.',
          },
        ],
        pillars: [
          {
            category: 'Test Automation & Reporting',
            summary:
              'Automated end-to-end e-commerce workflows with structured BDD architecture and executive reporting.',
            bullets: [
              'Developed automated test scripts for an e-commerce website using Python, Playwright, Page Object Model (POM), and BDD (Behave).',
              'Validated product filtering, price sorting, product selection, cart functionality, and quantity-based price calculations.',
              'Integrated Allure Reporting and prepared test documentation, execution reports, and quality reports to communicate testing progress and results.',
            ],
          },
          {
            category: 'Test Planning & Mobile Exploratory QA',
            summary:
              'Designed resilient test coverage for real-world mobile edge cases and failure states.',
            bullets: [
              'Analyzed requirements and designed test plans for a voicemail application.',
              'Validated personalized greetings, recipient assignment, network interruptions, call failures, and device storage limitations.',
              'Performed manual functional, mobile, and exploratory testing; created and executed positive, negative, and edge-case test cases using TestRail and Android Studio.',
            ],
          },
          {
            category: 'API Inspection & Defect Management',
            summary:
              'Diagnosed root causes beneath the UI layer through network traffic analysis and disciplined triage.',
            bullets: [
              'Used Charles Proxy, Postman, and Chrome DevTools to inspect HTTP/HTTPS traffic, analyze API responses, and troubleshoot application issues.',
              'Identified and reported 53 defects in Jira, achieving 80%+ defect identification against a 60% target, with detailed reproduction steps and expected vs. actual results.',
            ],
          },
        ],
        technologies: [
          'Python',
          'Playwright',
          'Page Object Model (POM)',
          'BDD (Behave)',
          'Allure Reporting',
          'TestRail',
          'Jira',
          'Android Studio',
          'Charles Proxy',
          'Postman',
          'Chrome DevTools',
        ],
      },
    ],
  },

  projects: {
    eyebrow: '03 / PROJECTS',
    title: 'SELECTED PROJECTS.',
    subtitle: 'Experiments, automation frameworks, and engineering.',
    items: [
      {
        index: '01',
        type: 'weather',
        title: 'Weather Forecast Application',
        category: 'Web Application & QA Validation',
        technologies: ['HTML', 'CSS', 'JavaScript', 'REST API', 'OpenWeatherMap API'],
        overview:
          'Developed a web weather application using the OpenWeatherMap REST API to deliver real-time forecasts, integrating secure-login-style flows, modular multi-page views, and dynamic metric conversions.',
        highlights: [
          'Tested and validated workflows across invalid entries and network failures to ensure robust error handling and UI stability.',
          'Built modular multi-page views for country-wise weather tracking through country.js to improve usability across global locations.',
          'Implemented real-time temperature and unit conversions through conversion.js.',
          'Implemented client-side login authentication with form validation using login.js and modular CSS layouts for responsive cross-device rendering.',
        ],
        modules: [
          { file: 'country.js', purpose: 'Country-wise weather tracking & multi-page routing' },
          { file: 'conversion.js', purpose: 'Real-time temperature & unit metric conversions' },
          { file: 'login.js', purpose: 'Client-side login authentication & form validation' },
        ],
        liveUrl: null,
        githubUrl: 'https://github.com/hassansep03',
        githubLabel: 'GitHub Profile',
      },
      {
        index: '02',
        type: 'automation',
        title: 'Guru99 Banking Demo — QA Automation Framework',
        category: 'QA Automation Testing · Guru99 Banking Demo Application',
        technologies: ['Python', 'Selenium WebDriver', 'Pytest', 'Page Object Model (POM)', 'Git'],
        overview:
          'Converted an existing Java-based Selenium automation project into a Python test automation framework using Selenium WebDriver, Pytest, and the Page Object Model (POM) to validate core Guru99 Bank workflows and catch defects before release.',
        objectives: [
          'Automate critical banking workflows using Python and Selenium WebDriver.',
          'Validate application behaviour across positive and negative test scenarios.',
          'Reduce repetitive manual effort through maintainable browser automation.',
          'Organise page classes, locators, utilities, and fixtures using POM.',
          'Improve test execution stability, debugging, and failure analysis.',
        ],
        functionalModules: [
          {
            name: 'Login Module',
            checks: [
              'Verify login using valid credentials.',
              'Validate application behaviour with invalid credentials.',
              'Check login form validation.',
            ],
          },
          {
            name: 'Customer Management',
            checks: [
              'Automate customer registration.',
              'Verify customer creation and generated customer details.',
            ],
          },
          {
            name: 'Account Management',
            checks: [
              'Automate bank account creation.',
              'Validate account details and account creation results.',
            ],
          },
          {
            name: 'Banking Transactions',
            checks: [
              'Automate deposit operations.',
              'Automate withdrawal operations.',
              'Test fund transfers between accounts.',
            ],
          },
          {
            name: 'Negative Testing',
            checks: [
              'Validate incorrect and unexpected input.',
              'Check application responses to invalid data.',
              'Verify error handling and form validations.',
            ],
          },
        ],
        contributions: [
          'Converted the existing Java Selenium project into a Python-based automation framework.',
          'Structured reusable page classes, locators, and browser interaction methods under Page Object Model.',
          'Developed Pytest test scripts for core banking workflows with explicit waits for dynamic web elements.',
          'Configured browser setup and teardown using Pytest fixtures (conftest.py) and execution settings (pytest.ini).',
          'Added automated screenshot capture to support failure investigation and debugging.',
        ],
        frameworkStructure: [
          { file: 'Pages/', purpose: 'Page classes, locators & reusable methods' },
          { file: 'Tests/', purpose: 'Individual automated test cases' },
          { file: 'Utilities/', purpose: 'Explicit waits, screenshots & test data helpers' },
          { file: 'Configuration/', purpose: 'Application URLs & test environment settings' },
          { file: 'Conftest.py', purpose: 'Pytest browser setup & teardown fixtures' },
          { file: 'Pytest.ini', purpose: 'Pytest markers & execution configuration' },
        ],
        learnings: [
          'Python-based test automation with Selenium WebDriver and Pytest.',
          'Designing maintainable Page Object Model (POM) architectures.',
          'Handling dynamic web elements reliably with explicit waits.',
          'Executing structured positive/negative coverage and analyzing failure screenshots.',
        ],
        liveUrl: null,
        githubUrl: 'https://github.com/hassansep03',
        githubLabel: 'View on GitHub',
      },
    ],
  },

  skills: {
    eyebrow: '04 / CAPABILITIES',
    title: 'MY TOOLKIT.',
    subtitle: 'Tools, techniques, and technologies I work with.',
    coreTools: [
      {
        name: 'Playwright',
        focus: 'End-to-End Browser Automation',
      },
      {
        name: 'Python',
        focus: 'Scripting & BDD Frameworks',
      },
      {
        name: 'Postman',
        focus: 'REST API Testing & Validation',
      },
      {
        name: 'Jira',
        focus: 'Defect Triage & Lifecycle Tracking',
      },
      {
        name: 'Selenium',
        focus: 'Web UI Test Automation',
      },
    ],
    categories: [
      {
        id: 'qa-testing',
        label: 'QA & Software Testing',
        items: [
          'Manual Testing',
          'Automation Testing',
          'AI-Assisted Testing',
          'Functional Testing',
          'Regression Testing',
          'Exploratory Testing',
          'Mobile Application Testing',
          'API Testing',
          'Sanity Testing',
          'Test Plan & Test Case Design',
          'Defect Reporting & Tracking',
          'UAT',
          'STLC',
          'BDD',
          'POM',
        ],
      },
      {
        id: 'tools-tech',
        label: 'Testing Tools & Technologies',
        items: [
          'Jira',
          'TestRail',
          'Postman',
          'Playwright',
          'Charles Proxy',
          'Android Studio',
          'Chrome DevTools',
          'Selenium',
          'Git',
          'AI',
        ],
      },
      {
        id: 'languages',
        label: 'Programming & Query Languages',
        items: [
          'SQL',
          'Python',
          'HTML',
          'CSS',
          'JavaScript',
          'Gherkin',
          'Cucumber',
          'Jenkins',
          'TestNG',
          'Docker',
        ],
      },
      {
        id: 'soft-skills',
        label: 'Soft Skills',
        items: [
          'Communication',
          'Leadership',
          'Time Management',
          'Problem Solving',
          'Cross-Functional Collaboration',
        ],
      },
    ],
  },

  education: {
    eyebrow: '05 / EDUCATION',
    title: 'ACADEMIC JOURNEY.',
    items: [
      {
        institution: 'Galgotias University',
        degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
        period: '2021 – 2025',
        location: 'Greater Noida, India',
        grade: 'CGPA: 8.5',
      },
    ],
  },

  certifications: {
    eyebrow: '06 / CERTIFICATIONS',
    title: 'CONTINUOUS LEARNING.',
    items: [
      {
        title: 'Google AI-ML Virtual Internship',
        issuer: 'Google',
        category: 'Artificial Intelligence & Machine Learning',
      },
      {
        title: 'Data Structures and Algorithms with GeeksforGeeks (GfG)',
        issuer: 'GeeksforGeeks',
        category: 'Algorithms & Problem Solving',
      },
    ],
  },
};
