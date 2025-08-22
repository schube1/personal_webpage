export const profile = {
  name: 'Vinzent Schubert',
  title: 'CS @ SJSU (Dec 2026) — ML & Full‑stack',
  location: 'Palo Alto / San Jose',
  email: 'vinzent.schubert@sjsu.edu',
  resumeUrl: 'Vinzent_s_Resume.pdf', // drop a /resume.pdf in public and set '/resume.pdf'
  social: {
    github: 'https://github.com/schube1',
    linkedin: 'https://www.linkedin.com/in/vinzent-schubert/'
  },
  tags: ['ML', 'Full‑stack', 'Algorithms'],
  highlights: [
    {
      title: 'Fall‑detection pipeline',
      detail: 'Built SVM/LogReg classifiers; validated on public dataset; clear write‑up.'
    },
    {
      title: 'Weather Checker web app',
      detail: 'Flask + SQLAlchemy; cached endpoints; clean UI.'
    },
    {
      title: 'MVC Agent Simulator',
      detail: 'Course project; modular design; improved step runtime by 30%.'
    }
  ],
  projects: [
    {
      title: 'Elderly Fall Detection',
      tagline: 'Time‑series feature engineering + classical ML',
      stack: ['Python', 'pandas', 'scikit‑learn'],
      links: { repo: '#', demo: '#', writeup: '#' },
      bullets: [
        'Extracted windows and engineered statistical features',
        'Compared SVM, Logistic Regression, Random Forest',
        'Reported precision/recall on held‑out subjects'
      ]
    },
    {
      title: 'Weather Checker',
      tagline: 'Practical Flask app with caching',
      stack: ['Flask', 'Jinja', 'SQLite'],
      links: { repo: '#', demo: '#'},
      bullets: [
        'Server‑side caching slashed p95 latency 60%',
        'Clean forms + validation, error handling'
      ]
    },
    {
      title: 'MVC Agent Behavior Simulator',
      tagline: 'GUI + patterns; extensible agents',
      stack: ['Java', 'Swing', 'MVC'],
      links: { repo: '#'},
      bullets: [
        'Strategy + Publisher‑Subscriber patterns',
        'Scenario config via JSON'
      ]
    }
  ],
  experience: [
    {
      role: 'Undergrad Researcher — Computer Architecture',
      org: 'SJSU',
      dates: 'Summer 2024',
      bullets: [
        'Benchmarked matrix‑mult perf across CPU configs',
        'Summarized micro‑arch insights across N papers'
      ]
    },
    {
      role: 'Research — Fall Prediction',
      org: 'SJSU',
      dates: '2024–2025',
      bullets: [
        'Preprocessed wearable time‑series, labeled events',
        'Built reproducible pipeline; compared baselines'
      ]
    }
  ],
  skills: {
    languages: ['Java', 'Python', 'Swift', 'SQL', 'JS/TS'],
    frameworks: ['Flask', 'React/Tailwind', 'SwiftUI'],
    ml: ['pandas', 'scikit‑learn', 'numpy'],
    tools: ['Git', 'PostgreSQL', 'Docker']
  },
  education: {
    school: 'San José State University',
    degree: 'B.S. Computer Science',
    grad: 'Dec 2026',
    minors: ['Mathematics', 'Economics'],
    courses: ['Algorithms', 'Data Structures', 'Databases', 'AI/ML', 'Systems']
  },
  highSchool: {
    school: 'Palo Alto High School',
    grad: '2022',
    years: '2018 - 2022'
  },
  research: [
    {
      title: 'Fall Detection/Prediction',
      summary: 'Detecting falls and classifying fall types from wearable sensors; clean baselines, clear metrics.',
      links: { repo: '#', paper: '#'}
    },
    {
      title: 'Computer Architecture Notes',
      summary: 'Notes + writeups on performance trade‑offs and matrix‑mult benchmarks.',
      links: { repo: '#'}
    }
  ]
} 