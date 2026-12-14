// All site content lives here, so updating the portfolio means editing this one file.

export const profile = {
  name: 'Manaye Workie',
  handle: 'manaye',
  role: 'Information System Security Student · Cybersecurity',
  location: 'Dubai, UAE',
  email: 'manayeworkie611@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mana611',
  github: 'https://github.com/Mana611',
  cv: '/Manaye_Workie_CV.pdf',
  photo: '/photo.jpg',
  status: 'Open to cybersecurity internships & entry-level roles',
  summary:
    'Final-year Information System Security student at the University of Dubai (CGPA 3.96). I build security tooling, including network discovery, hardening audits, log-based detection and forensic pipelines, and I care about doing it the defensive way: scoped, evidence-backed and reported so things get fixed.',
  focus: ['Network security', 'Vulnerability management', 'SOC & detection', 'Digital forensics'],
}

export const stats = [
  { label: 'CGPA', value: '3.96' },
  { label: 'Hardening checks automated', value: '~70' },
  { label: 'Forensic engines integrated', value: '5' },
  { label: 'Certificates', value: '14+' },
]

export type Experience = {
  role: string
  org: string
  period: string
  start: string
  tag: string
  points: string[]
}

export const experience: Experience[] = [
  {
    role: 'Cyber Security Intern (R&D)',
    org: 'EZELINK Telecom',
    period: 'Jun 2026 – Aug 2026',
    start: '2026-06',
    tag: 'internship',
    points: [
      'Built an automated Linux system-hardening audit tool (Bash + Python) covering ~70 checks based on CIS and DISA STIG guidance.',
      'Automated SSH log analysis to detect brute-force attempts, username enumeration and successful logins after repeated failures, using Bash extraction and a Python detection pipeline over time-windowed data.',
      'Performed web application security assessments (Nmap, OWASP ZAP, Nikto, cURL), identifying misconfigured CSP/cookie headers and validating SQL injection and XSS mitigations.',
      'Developed Python automation chaining Nmap discovery with OWASP ZAP scanning, with either tool runnable on its own to avoid redundant scans.',
      'Generated SBOMs with Trivy and Syft and fed them into Dependency-Track to track and prioritise critical/high-severity CVEs.',
      'Deployed Wazuh SIEM/XDR in Docker with Linux and Windows agents, integrated with an agentic SOC platform for case management and AI-assisted triage.',
      'Delivered a formal black-box web application security assessment report, which my supervisor praised.',
    ],
  },
  {
    role: 'Participant, C-SAR Program',
    org: 'University of Dubai',
    period: 'Oct 2025 – Nov 2025',
    start: '2025-10',
    tag: 'training',
    points: [
      'Hands-on ethical hacking and packet analysis training.',
      'Competed in the closing CTF challenge; received a certificate and participation trophy.',
    ],
  },
  {
    role: 'Volunteer',
    org: 'Cyber Square · International Digital Fest 2025',
    period: 'May 2025',
    start: '2025-05',
    tag: 'community',
    points: [
      "Volunteered at the 5th edition of the world's largest student tech expo, hosted at the University of Dubai.",
    ],
  },
]

export type Project = {
  id: string
  title: string
  kicker: string
  context: string
  repo: string
  summary: string
  role?: string
  points: string[]
  highlights: string[]
  stack: string[]
  quote?: string
  visual: 'network' | 'forensics'
}

export const projects: Project[] = [
  {
    id: 'zero-day-foundry',
    title: 'Zero-Day Foundry',
    kicker: 'Autonomous vulnerability discovery & responsible disclosure',
    context: 'Capstone · team project · 2026',
    repo: 'Private repository',
    summary:
      'An AI-driven defensive research system: Claude Code plans each campaign, while frozen, deterministic Python tools do the work. It fuzzes authorized lab targets with libFuzzer + ASan, confirms and deduplicates crashes, falls back to known-CVE matching, and writes each confirmed issue up as a report that a human must approve before disclosure. It never builds exploits.',
    role: 'My part: the network assessment path, the network map and reporting.',
    points: [
      'Built host and service discovery across an allowlisted CIDR range, with every host scope-checked before every connection: private addresses only, exclusions honoured, and the system never touches its own hosts.',
      'Wrote detection-only protocol probes and service/version identification, plus optional read-only credentialed checks that use owner-supplied audit accounts. Database sessions are forced READ ONLY, and passwords never leave memory.',
      'Matched detected versions against an offline CVE snapshot (the control node fetches it and lab hosts only read it), producing one held finding per affected service.',
      'Generated the network map (SVG + Mermaid) and the executive-summary and technical-findings reports, released only through the human disclosure gate.',
    ],
    highlights: [
      'HMAC-signed scope tokens; fail-closed allowlist',
      'No internet egress from lab hosts',
      'Human gates on target & disclosure',
      'SARIF 2.1.0 export',
    ],
    stack: ['Python', 'Claude Code', 'libFuzzer', 'ASan', 'Docker', 'GCP', 'SQLite', 'CVE data', 'Mermaid', 'SARIF'],
    visual: 'network',
  },
  {
    id: 'ai-forensics',
    title: 'AI-Powered Digital Investigation Platform',
    kicker: 'Unified forensic analysis with evidence-cited AI',
    context: 'ITSS 459 Digital Forensics · final project · 2026',
    repo: 'Private repository',
    summary:
      'A web platform where an investigator creates a case, imports evidence with SHA-256 verification and chain of custody, and runs open-source forensic engines automatically. All output is normalised into one artifact database, and an AI assistant searches, correlates and summarises it. Every AI claim must cite the artifacts it rests on.',
    points: [
      'Dockerised workers run ALEAPP (Android), Plaso + The Sleuth Kit (disk images), Volatility 3 (memory) and Zeek/tshark (network captures).',
      'Normalised every engine’s output into one PostgreSQL artifact schema, shown in a React dashboard with an artifact explorer, a cross-source timeline, a relationship graph and a map.',
      'Built an AI tool loop on the Claude API with strict JSON-schema tools that run read-only queries, a capped number of steps and structured answers.',
      'Wrote a citation validator that accepts, flags or rejects every claim, checking that each cited artifact exists, was retrieved in that run and contains the quoted IPs, domains, timestamps and file names.',
    ],
    highlights: [
      'SHA-256 evidence verification',
      'Chain-of-custody audit trail',
      'Claims labelled observation / inference / hypothesis',
      'Validation & reproducibility scripts',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'React', 'TypeScript', 'Docker', 'Claude API', 'Volatility 3', 'Plaso', 'Zeek', 'Playwright', 'GitHub Actions'],
    quote:
      'Tools produce evidence. The database preserves evidence. The AI only reads and interprets evidence.',
    visual: 'forensics',
  },
]

export const tools = [
  {
    name: 'harden-audit',
    title: 'Linux hardening auditor',
    desc: '~70 automated checks mapped to CIS Benchmarks and DISA STIG, with pass/fail output for remediation.',
    stack: ['Bash', 'Python', 'CIS', 'STIG'],
  },
  {
    name: 'ssh-sentinel',
    title: 'SSH log threat detection',
    desc: 'Flags brute force, username enumeration and success-after-failure logins over time-windowed auth logs.',
    stack: ['Bash', 'Python', 'Log analysis'],
  },
  {
    name: 'recon-to-dast',
    title: 'Nmap → OWASP ZAP pipeline',
    desc: 'Chains service discovery into web scanning, with each stage runnable on its own to avoid redundant scans.',
    stack: ['Python', 'Nmap', 'OWASP ZAP'],
  },
  {
    name: 'sbom-tracker',
    title: 'SBOM & vulnerability tracking',
    desc: 'SBOMs from Trivy and Syft fed into Dependency-Track to prioritise critical and high-severity CVEs.',
    stack: ['Trivy', 'Syft', 'Dependency-Track'],
  },
  {
    name: 'wazuh-lab',
    title: 'Wazuh SIEM/XDR deployment',
    desc: 'Dockerised Wazuh with Linux & Windows agents, wired to an agentic SOC platform for AI-assisted triage.',
    stack: ['Wazuh', 'Docker', 'SOC'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'detection & soc', items: ['Wazuh SIEM/XDR', 'Log analysis', 'MITRE ATT&CK', 'Wireshark', 'tcpdump', 'Malware analysis (fundamentals)'] },
  { group: 'appsec & vuln-mgmt', items: ['Nmap', 'OWASP ZAP', 'Nikto', 'cURL', 'Trivy', 'Syft', 'Dependency-Track', 'SBOM / SCA', 'CVE matching'] },
  { group: 'forensics', items: ['Disk imaging & file recovery', 'Volatility 3', 'Plaso', 'The Sleuth Kit', 'ALEAPP', 'Zeek', 'Chain of custody'] },
  { group: 'systems', items: ['Linux', 'Hardening (CIS / STIG)', 'Docker', 'Networking fundamentals', 'GCP (lab)'] },
  { group: 'code', items: ['Python', 'Bash', 'Java', 'TypeScript', 'React', 'HTML / CSS', 'SQL / PostgreSQL', 'FastAPI', 'Git'] },
  { group: 'ai', items: ['LLM tool use (Claude API)', 'Agentic workflows', 'Azure AI Fundamentals'] },
]

export type Cert = {
  title: string
  issuer: string
  date: string
  image?: string
  verify?: string
  note?: string
  featured?: boolean
}

const coursera = (code: string) => `https://coursera.org/verify/${code}`

export const certs: Cert[] = [
  { title: 'Cybersecurity Internship (R&D)', issuer: 'EZELINK Telecom', date: 'Aug 2026', image: '/certs/manaye-ezelink-intern-certificate-2026-1.webp', featured: true },
  { title: 'Azure AI Fundamentals', issuer: 'Microsoft · Certiport', date: 'Jun 2025', image: '/certs/azure-ai-fundamentals-microsoft.webp', verify: 'https://verify.certiport.com', note: 'Verification code: bspL-s4wW', featured: true },
  { title: 'The Bits and Bytes of Computer Networking', issuer: 'Google · Coursera', date: 'Jun 2025', image: '/certs/the-bits-and-bytes.webp', verify: coursera('MX4REJA01G7K') },
  { title: 'Introduction to Networking and Storage', issuer: 'IBM · Coursera', date: 'Jun 2025', image: '/certs/introduction-to-networking-and-storage.webp', verify: coursera('JAS2ILJ1EW10') },
  { title: 'Introduction to Cloud Computing', issuer: 'IBM · Coursera', date: 'Sep 2025', image: '/certs/introduction-to-cloud-computing.webp', verify: coursera('5JGUR9NDZTBN') },
  { title: 'Python for Data Science, AI & Development', issuer: 'IBM · Coursera', date: 'Apr 2025', image: '/certs/python-for-data-science.webp', verify: coursera('APVNW9NCRS25') },
  { title: 'Introduction to Databases', issuer: 'Meta · Coursera', date: 'Apr 2025', image: '/certs/introduction-to-database.webp', verify: coursera('ZZ2IVIXJ47T6') },
  { title: 'Introduction to Android Mobile App Development', issuer: 'Meta · Coursera', date: 'Apr 2025', image: '/certs/introduction-to-android-app-development.webp', verify: coursera('4DIBALPZ5CZ5') },
  { title: 'React Basics', issuer: 'Meta · Coursera', date: 'Oct 2024', image: '/certs/react-basics.webp', verify: coursera('7N6CNSUBAX7Q') },
  { title: 'HTML and CSS in Depth', issuer: 'Meta · Coursera', date: 'Aug 2024', image: '/certs/html-and-css-in-depth.webp', verify: coursera('1WSQTO1KCJCV') },
  { title: 'Version Control', issuer: 'Meta · Coursera', date: 'Aug 2024', image: '/certs/version-control.webp', verify: coursera('KUPLFREH4EA9') },
]

export const recognition: Cert[] = [
  { title: 'Imagine Cup UAE 2025 — Participant', issuer: 'Sandooq Al Watan', date: 'Apr 2025', image: '/certs/imagine-cup-uae-2025-participation-certificate.webp' },
  { title: 'Volunteer, International Digital Fest 2025', issuer: 'Cyber Square', date: 'May 2025', image: '/certs/cyber-square-volunteering.webp' },
  { title: 'Certificate of Appreciation 2024–25', issuer: 'University of Dubai', date: '2025', image: '/certs/draw-a-smile-certificate.webp' },
]

export const learning = [
  { title: 'TryHackMe — Cyber Security 101', status: 'Completed', progress: 100 },
  { title: 'TryHackMe — SOC Level 1 pathway', status: 'In progress', progress: 40 },
  { title: 'Google Cybersecurity', status: 'Coursera', progress: 100 },
]

export const education = {
  degree: 'B.Sc. Computing and Information Systems (Information System Security)',
  school: 'University of Dubai',
  period: 'Sep 2023 – Present',
  gpa: '3.96',
}

export const beyond = [
  { title: 'Distance runner', desc: '10+ 5 km and 8 km races; 3rd place at the Tristar 5 km.' },
  { title: 'Dubai Games', desc: 'Represented the University of Dubai at one of the region’s largest sports competitions.' },
  { title: 'Dragon boat', desc: '3rd place two years running at the Abu Dhabi Dragon Boat Festival (team paddling).' },
]
