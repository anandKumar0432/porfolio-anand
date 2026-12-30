import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Anand Kumar',
    wordmark: 'anand',
    roleTitle: 'Software Engineer',
    kicker: 'Software Engineer · Backend, Full-Stack & Applied AI',
    headline: 'Building backend and full-stack applications that hold up.',
    bio: 'Software engineer with a background in Computer Science and experience in building backend and full-stack applications. Currently learning Applied AI and building a TypeScript CLI coding agent. Skilled in debugging from logs, tackling ambiguous problems, and delivering reliable software.',
    location: 'Kolkata, India',
    phone: '+917033626094',
    email: 'anandkumarsaidi2005@gmail.com',
    primaryStat: 'B.Tech CSE · 8.41 CGPA',
    secondaryStat: '350+ DSA solved',
    availabilityStat: 'Kolkata, India',
    bannerBadge: 'resume',
    bannerText: 'Cloud Computing certified (NPTEL, IIT Kharagpur) · B.Tech Computer Science, 2022–2026.',
    bannerLinkLabel: 'View exact resume →',
    bannerVisible: true,
    resumePdfUrl: '/assets/aistudio/Anand-kumar-resume_8c9fc5eb.pdf',
    socials: {
      github: 'https://github.com/anandKumar0432',
      linkedin: 'https://linkedin.com/in/anandkumar188',
      leetcode: 'https://leetcode.com/u/anand188/',
      x: '',
      website: 'https://anandkumar.xyz',
    },
  },
  globePins: [
    {
      id: 'pin-kolkata',
      title: 'Kolkata, India',
      subtitle: 'Base · Software Engineer',
      lat: 22.5726,
      lng: 88.3639,
      intensity: 1.0,
      accent: true,
      featured: true,
    },
    {
      id: 'pin-katihar',
      title: 'Katihar Engg. College',
      subtitle: 'Katihar, Bihar · B.Tech CSE (8.41)',
      lat: 25.5541,
      lng: 87.5591,
      intensity: 0.78,
      accent: false,
      featured: false,
    },
    {
      id: 'pin-nalanda',
      title: 'Nalanda College',
      subtitle: 'Bihar Sharif · Intermediate (82.4%)',
      lat: 25.1982,
      lng: 85.5149,
      intensity: 0.65,
      accent: false,
      featured: false,
    },
    {
      id: 'pin-kgp',
      title: 'IIT Kharagpur',
      subtitle: 'NPTEL · Cloud Computing',
      lat: 22.3149,
      lng: 87.3105,
      intensity: 0.8,
      accent: true,
      featured: false,
    },
    {
      id: 'pin-alumni',
      title: 'Alumni Network',
      subtitle: 'Full-Stack · RBAC & PostgreSQL',
      lat: 28.6139,
      lng: 77.209,
      intensity: 0.74,
      accent: true,
      featured: true,
      projectId: 'proj-alumni-network',
    },
    {
      id: 'pin-codejudge',
      title: 'Code Judge',
      subtitle: 'Distributed Redis & Docker queue',
      lat: 12.9716,
      lng: 77.5946,
      intensity: 0.86,
      accent: true,
      featured: false,
      projectId: 'proj-code-judge',
    },
  ],
  stack: [
    { id: 'st-ts', name: 'TypeScript', iconKey: 'typescript', category: 'Languages', note: 'Strict typing across APIs, queues, and Next.js' },
    { id: 'st-js', name: 'JavaScript', iconKey: 'javascript', category: 'Languages', note: 'Core web and server runtime development' },
    { id: 'st-py', name: 'Python', iconKey: 'python', category: 'Languages', note: 'Document extraction, validation, and FastAPI' },
    { id: 'st-cpp', name: 'C++', iconKey: 'cpp', category: 'Languages', note: 'Data structures, algorithms, and competitive coding' },
    { id: 'st-react', name: 'React.js', iconKey: 'react', category: 'Frameworks', note: 'Reusable UI components and stateful interfaces' },
    { id: 'st-next', name: 'Next.js', iconKey: 'nextjs', category: 'Frameworks', note: 'Landing pages, SEO metadata, and full-stack UI' },
    { id: 'st-node', name: 'Node.js', iconKey: 'nodejs', category: 'Frameworks', note: 'Backend services, REST APIs, and queue workers' },
    { id: 'st-express', name: 'Express', iconKey: 'express', category: 'Frameworks', note: 'RESTful routing, middleware, and RBAC guards' },
    { id: 'st-pg', name: 'PostgreSQL', iconKey: 'postgresql', category: 'Databases', note: 'Relational schema design and validation' },
    { id: 'st-mongo', name: 'MongoDB', iconKey: 'mongodb', category: 'Databases', note: 'Document storage and flexible data modeling' },
    { id: 'st-redis', name: 'Redis', iconKey: 'redis', category: 'Tools', note: 'Queue backing and asynchronous job dispatch' },
    { id: 'st-prisma', name: 'Prisma', iconKey: 'prisma', category: 'Tools', note: 'Typed ORM migrations and database queries' },
    { id: 'st-docker', name: 'Docker', iconKey: 'docker', category: 'Tools', note: 'Sandboxed containerized code execution' },
    { id: 'st-fastapi', name: 'FastAPI', iconKey: 'fastapi', category: 'Frameworks', note: 'OCR document processing and validation APIs' },
    { id: 'st-tailwind', name: 'Tailwind CSS', iconKey: 'tailwind', category: 'Frameworks', note: 'Reusable styling across product landing pages' },
    { id: 'st-git', name: 'Git & GitHub', iconKey: 'git', category: 'Tools', note: 'Version control and collaborative delivery' },
  ],
  skillGroups: [
    { label: 'Databases', items: 'PostgreSQL, MongoDB' },
    { label: 'Frameworks & Libraries', items: 'Node.js, Express, React.js, Next.js' },
    { label: 'Programming Languages', items: 'C++, JavaScript, TypeScript, Python' },
    { label: 'Academic Coursework', items: 'Data Structures, Algorithms, OOPs, Operating Systems, DBMS' },
    { label: 'Tools & Platforms', items: 'Docker, Git, GitHub, REST API' },
  ],
  projects: [
    {
      id: 'proj-alumni-network',
      title: 'Alumni Network',
      summary:
        'Full-stack platform built from scratch with a relational PostgreSQL schema, RESTful Express API, Next.js frontend, role-based access control, and profile verification workflows.',
      category: 'Full-Stack',
      year: '2026',
      role: 'Full-Stack Developer',
      stack: ['Node.js', 'Express', 'Next.js', 'PostgreSQL', 'Prisma'],
      imageUrl: '/src/assets/images/project_ledgercore_1797774176646.jpg',
      accentCode: 'AN-01',
      problem:
        'Connecting alumni and students reliably requires scoped role permissions and verification checks so unverified profiles do not become publicly visible.',
      architecture:
        'Designed a relational database schema in PostgreSQL managed through Prisma, exposed via a RESTful Node.js and Express API with authentication and role-based access control (RBAC), and paired with a Next.js frontend.',
      outcomes: [
        { label: 'Access model', value: 'RBAC' },
        { label: 'Data layer', value: 'PostgreSQL' },
        { label: 'Profile review', value: 'Verified' },
      ],
      highlights: [
        'Designed a relational database schema and built a full-stack platform with a RESTful API and Next.js frontend from scratch.',
        'Implemented authentication and role-based access control (RBAC), scoping permissions across multiple user roles.',
        'Developed a verification workflow with data-validation checks to ensure alumni and student profiles are reviewed for accuracy before becoming visible.',
      ],
      liveUrl: '',
      repoUrl: 'https://github.com/anandKumar0432/alumni-network',
    },
    {
      id: 'proj-code-judge',
      title: 'Code Judge',
      summary:
        'Distributed job execution system built from scratch using a Redis-backed queue dispatching code submissions to isolated, Docker-sandboxed workers.',
      category: 'Systems',
      year: '2026',
      role: 'Backend & Systems Developer',
      stack: ['TypeScript', 'Node.js', 'Redis', 'Docker', 'Prisma'],
      imageUrl: '/src/assets/images/project_traceflow_1797774174248.jpg',
      accentCode: 'CJ-02',
      problem:
        'Running untrusted user code submissions safely at scale requires isolating execution so failing or malicious jobs cannot crash the API or disrupt the queue.',
      architecture:
        'Built a distributed execution pipeline where submissions enter through a TypeScript/Node.js API into a Redis-backed queue, dispatching work to independent containerized Docker workers with persistence managed via Prisma.',
      outcomes: [
        { label: 'Job queue', value: 'Redis' },
        { label: 'Isolation', value: 'Docker' },
        { label: 'Debugging', value: 'Log-traced' },
      ],
      highlights: [
        'Designed and built a distributed job execution system from scratch: a Redis-backed queue dispatching code submissions to isolated workers at scale.',
        'Implemented sandboxed, containerized execution using Docker so untrusted jobs run safely and workers fail independently without affecting the queue.',
        'Debugged and resolved issues across the API, queue, and worker layers using logs, tracing failures to root cause.',
      ],
      liveUrl: '',
      repoUrl: 'https://github.com/anandKumar0432/code-judge',
    },
    {
      id: 'proj-cli-coding-agent',
      title: 'CLI Coding Agent',
      summary:
        'Currently building a terminal-based coding agent in TypeScript using an OpenAI SDK-compatible interface, with Gemini and Groq as pluggable LLM providers.',
      category: 'Systems',
      year: 'In Progress',
      role: 'Creator & Developer',
      stack: ['TypeScript', 'Node.js', 'OpenAI SDK', 'Gemini', 'Groq'],
      imageUrl: '/src/assets/images/project_devshell_1797774177690.jpg',
      accentCode: 'CA-03',
      problem:
        'Using AI editors daily makes it easy to treat coding agents as black boxes. Building one from scratch is the fastest way to understand tool calling, context management, and reliable feedback loops.',
      architecture:
        'Built in TypeScript around an OpenAI SDK-compatible client layer so LLM providers like Gemini and Groq can be swapped cleanly through configuration while keeping tool schemas, prompts, and the agent loop provider-agnostic.',
      outcomes: [
        { label: 'Language', value: 'TypeScript' },
        { label: 'Interface', value: 'OpenAI SDK' },
        { label: 'Providers', value: 'Gemini & Groq' },
      ],
      highlights: [
        'Built in TypeScript with an OpenAI SDK-compatible layer to keep the core agent loop independent of any single model vendor.',
        'Configured to work with both Gemini and Groq endpoints by swapping base URL, API key, and model name.',
        'Actively learning Applied AI patterns including tool calling, structured outputs, context management, and log-driven self-correction loops.',
      ],
      liveUrl: '',
      repoUrl: '',
    },
  ],
  timeline: [
    {
      id: 'exp-ashnaai',
      type: 'Experience',
      organization: 'AshnaAI',
      title: 'Software Development Intern',
      subtitleMeta: 'Internship',
      location: 'Remote',
      period: 'May 2026 - Aug 2026',
      techUsed: 'Next.js, TypeScript, Node.js, Tailwind CSS',
      summary:
        'Owned product landing page features from requirement through implementation and release, improving semantic SEO and UI reusability.',
      bullets: [
        'Shipped landing page features in Next.js and TypeScript, owning each from requirement through implementation and release.',
        'Reworked metadata, heading structure, and semantic HTML across product landing pages, resulting in a 25% increase in organic search impressions.',
        'Built or refactored reusable components to eliminate duplicated UI code, enabling new product pages to reuse shared pieces.',
        'Used Cursor and Claude Code daily to speed up feature delivery.',
      ],
    },
    {
      id: 'exp-creditbucket',
      type: 'Experience',
      organization: 'Creditbucket Technologies Pvt. Ltd. (Samriddh Kendra)',
      title: 'Software Development Intern',
      subtitleMeta: 'Internship',
      location: 'Remote',
      period: 'Dec 2025 - Jan 2026',
      techUsed: 'Python, Paddle OCR, FastAPI',
      summary:
        'Owned data extraction and validation logic for an automated document processing system against real-world data.',
      bullets: [
        'Owned the data extraction and validation logic for an automated document processing system, starting from an ambiguous, open-ended problem.',
        'Debugged and tested against real-world data, using logs to identify and root-cause parsing failures rather than patching symptoms.',
        'Refined extraction and validation rules through iteration, improving production accuracy.',
      ],
    },
    {
      id: 'edu-kec',
      type: 'Education',
      organization: 'Katihar Engineering College',
      title: 'Bachelor of Technology in Computer Science and Engineering',
      subtitleMeta: 'Katihar, Bihar',
      location: 'Katihar, Bihar',
      period: 'Oct 2022 - Jun 2026',
      scoreLabel: 'CGPA : 8.41',
      summary:
        'Core coursework in Data Structures, Algorithms, OOPs, Operating Systems, and DBMS.',
      bullets: ['CGPA : 8.41'],
    },
    {
      id: 'edu-nalanda',
      type: 'Education',
      organization: 'Nalanda College',
      title: 'Intermediate',
      subtitleMeta: 'Bihar Sharif',
      location: 'Bihar Sharif',
      period: 'May 2020 - Feb 2021',
      scoreLabel: 'Percentage : 82.4%',
      summary: 'Higher secondary education at Nalanda College, Bihar Sharif.',
      bullets: ['Percentage : 82.4%'],
    },
  ],
  certifications: [
    {
      id: 'cert-nptel',
      title: 'Completed Cloud Computing certification from NPTEL, IIT Kharagpur.',
      issuer: 'NPTEL · IIT Kharagpur',
      highlight: 'Cloud Computing',
    },
    {
      id: 'cert-dsa',
      title: 'Solved 350+ DSA problems on LeetCode and GeeksforGeeks.',
      issuer: 'LeetCode & GeeksforGeeks',
      highlight: '350+ DSA',
    },
  ],
  articles: [
    {
      id: 'art-applied-ai-cli-coding-agent',
      title: 'Learning Applied AI by Building a CLI Coding Agent from Scratch',
      date: '2026-12-30',
      readTime: '3 min read',
      topic: 'Applied AI',
      excerpt:
        "I'm shifting from just using AI coding tools to understanding how they actually work under the hood—learning Applied AI while building a TypeScript CLI coding agent powered by Gemini and Groq.",
      blocks: [
        {
          type: 'paragraph',
          content:
            "After using tools like Cursor and Claude Code during my internship at AshnaAI, I realized I was comfortable using AI workflows, but I didn't really understand what happens beneath the surface when an agent reads a codebase, plans a change, runs a command, and fixes its own mistakes.",
        },
        {
          type: 'paragraph',
          content:
            "So right now, I'm learning Applied AI—not by only reading theory, but by building something real alongside it: a CLI coding agent.",
        },
        {
          type: 'heading',
          content: "What I'm focusing on in Applied AI",
        },
        {
          type: 'list',
          content: '',
          items: [
            'Tool calling & structured outputs: How models reliably request actions (read a file, search code, run a command) instead of just replying with plain text.',
            'Context management: Keeping track of relevant files, errors, and conversation state without overflowing token limits or losing the plot.',
            'Feedback loops: Feeding compiler errors, test output, or command logs back into the loop so the agent can self-correct—similar to how I already debug systems from logs.',
            'Prompting & evaluation: Writing clear system instructions and testing whether changes actually improve reliability instead of guessing.',
          ],
        },
        {
          type: 'heading',
          content: 'The stack: TypeScript + OpenAI SDK compatibility',
        },
        {
          type: 'paragraph',
          content:
            "I'm building the agent in TypeScript using an OpenAI SDK-compatible interface, with Gemini and Groq as the LLMs. Going the OpenAI-compatible route means the core agent loop, message format, and tool definitions stay decoupled from any single provider—so switching models or comparing speed and reasoning quality becomes a simple config change.",
        },
        {
          type: 'code',
          language: 'typescript',
          content: `import OpenAI from 'openai';

// Swap provider via config — same SDK and agent loop
const client = new OpenAI({
  apiKey: process.env.LLM_API_KEY,
  baseURL: process.env.LLM_BASE_URL, // Gemini or Groq OpenAI-compatible endpoint
});`,
        },
        {
          type: 'quote',
          content:
            'Building a coding agent forces you to combine backend fundamentals with Applied AI—clean interfaces, strict validation, and debugging from execution logs.',
        },
        {
          type: 'paragraph',
          content:
            "I'll keep updating this as the agent grows and I dig deeper into Applied AI. If you're also exploring Applied AI or building developer tools, feel free to reach out through the contact section—I'd love to compare notes.",
        },
      ],
    },
    {
      id: 'art-infosys-rejection-lessons',
      title: "I got rejected by Infosys. Here's exactly what went wrong, and what I'm changing.",
      date: '2026-12-22',
      readTime: '3 min read',
      topic: 'Career & Interviews',
      excerpt:
        "About a month and a half ago, I went through the Infosys hiring process. I didn't get the offer, but I learned more from this rejection than from many of my wins.",
      blocks: [
        {
          type: 'paragraph',
          content:
            "About a month and a half ago, I went through the Infosys hiring process. I didn't get the offer, but I learned more from this rejection than from many of my wins.",
        },
        {
          type: 'heading',
          content: 'Round 1: DSA assessment (at the test center)',
        },
        {
          type: 'paragraph',
          content:
            'I fully solved one problem (12/12 test cases) and partially solved the other (8/12). That was enough to get the interview mail. I was excited.',
        },
        {
          type: 'heading',
          content: 'Round 2: Interview',
        },
        {
          type: 'paragraph',
          content:
            'The interviewer handed me their own laptop and gave me an easy-to-medium, map-based problem in C++. I had 25 minutes.',
        },
        {
          type: 'paragraph',
          content:
            "Then my mind went blank. I forgot how to iterate over a map. A basic thing I had used before, gone, and I couldn't solve it.",
        },
        {
          type: 'paragraph',
          content: 'After that, the questions kept coming:',
        },
        {
          type: 'list',
          content: '',
          items: [
            '"Draw the architecture diagram of your project."',
            '"Do you know system design?" (Honestly, no.)',
            '"What is the factory design pattern?" (Never learned it.)',
            '"What are the SOLID principles?" (Didn\'t know those either.)',
            '"What are promises in JavaScript? Write the syntax."',
            "Basics of machine learning (which wasn't even on my resume)",
          ],
        },
        {
          type: 'paragraph',
          content:
            "When it ended, I asked for feedback. It was direct: practice competitive programming, because you couldn't solve the map problem. Overall feedback: negative.",
        },
        {
          type: 'quote',
          content: "It stung, but I'm grateful I asked.",
        },
        {
          type: 'heading',
          content: 'What I learned',
        },
        {
          type: 'list',
          content: '',
          items: [
            "Passing the online test doesn't mean you're interview-ready. Revise core DSA basics regularly, including language syntax like STL containers, not just hard problems.",
            "System design, design patterns, and SOLID principles matter, even for fresher roles. I was building projects without knowing the vocabulary interviewers use to evaluate them. I'm learning them now.",
            'Expect the unexpected. Interviewers will test the edges of your knowledge, so be ready to say "I don\'t know this yet" calmly and move on.',
          ],
        },
        {
          type: 'paragraph',
          content:
            "I'm not discouraged. I now know exactly what to fix, and I'm already working on it.",
        },
        {
          type: 'paragraph',
          content:
            "Have you ever blanked on something basic in an interview? How did you recover? Feel free to reach out through the contact section—I'd love to learn from your stories.",
        },
      ],
    },
    {
      id: 'art-ai-coding-rigor',
      title: 'Shipping Faster Without Losing Rigor with AI Coding Workflows',
      date: '2026-08-18',
      readTime: '5 min read',
      topic: 'New Technology',
      excerpt:
        'Reflections from using Cursor and Claude Code daily in production: where AI assistants multiply velocity, and where human ownership over architecture and semantics still matters most.',
      blocks: [
        {
          type: 'paragraph',
          content:
            'Over the past year, AI-assisted editors like Cursor and Claude Code have changed how I move from a product requirement to a tested pull request. Boilerplate, repetitive component refactors, and initial test scaffolding now take minutes instead of an afternoon.',
        },
        {
          type: 'heading',
          content: 'Velocity amplifies architecture—good or bad',
        },
        {
          type: 'paragraph',
          content:
            'When code generation becomes cheap, the bottleneck shifts immediately to problem framing and system boundaries. If you ask an assistant to build a page without defining shared primitives or semantic HTML structure, you end up multiplying duplicated UI code twice as fast.',
        },
        {
          type: 'quote',
          content:
            'AI tools accelerate implementation, but debugging from logs, semantic structure, and API contracts remain squarely human responsibilities.',
        },
        {
          type: 'heading',
          content: 'Where I lean on AI vs. manual review',
        },
        {
          type: 'paragraph',
          content:
            'I get the highest leverage using AI to refactor duplicated components into shared primitives, draft TypeScript types from API payloads, and write targeted edge-case checks—while keeping strict manual control over database schemas, RBAC permissions, and SEO metadata.',
        },
      ],
    },
    {
      id: 'art-docker-redis-judge',
      title: 'Isolating Untrusted Code with Redis Queues and Docker Sandboxes',
      date: '2026-06-09',
      readTime: '6 min read',
      topic: 'Backend & Systems',
      excerpt:
        'Lessons from building a distributed Code Judge from scratch: decoupling submission ingestion from worker execution so failing jobs never take down the queue.',
      blocks: [
        {
          type: 'paragraph',
          content:
            'Executing arbitrary user-submitted code is one of the fastest ways to crash a naive backend. Infinite loops, memory spikes, or malformed inputs can starve the API thread and stall every waiting user.',
        },
        {
          type: 'heading',
          content: 'Decouple API ingestion from sandboxed workers',
        },
        {
          type: 'paragraph',
          content:
            'Instead of running submissions inline, the TypeScript/Node.js API validates the payload, records an initial submission state via Prisma, and pushes a lightweight job ID onto a Redis-backed queue. Independent worker processes pull jobs at their own pace and spin up resource-capped Docker containers.',
        },
        {
          type: 'code',
          language: 'bash',
          content: `docker run --rm \\
  --network none \\
  --memory=128m \\
  --cpus=0.5 \\
  --pids-limit=64 \\
  sandbox-runner:latest`,
        },
        {
          type: 'heading',
          content: 'Trace failures across API, queue, and container logs',
        },
        {
          type: 'paragraph',
          content:
            'When a submission stalls or exits abnormally, structured correlation IDs across the API, Redis consumer, and container stderr make it possible to trace the exact failure layer from logs instead of guessing.',
        },
      ],
    },
    {
      id: 'art-ocr-validation',
      title: 'Taming Real-World OCR Noise in Automated Document Pipelines',
      date: '2026-02-14',
      readTime: '4 min read',
      topic: 'Applied AI & Data',
      excerpt:
        'Notes from building a Python, PaddleOCR, and FastAPI extraction pipeline: why real-world scans break brittle regexes and how log-driven validation closes the accuracy gap.',
      blocks: [
        {
          type: 'paragraph',
          content:
            'Document extraction looks straightforward on clean test PDFs, then immediately breaks on skewed mobile photos, low-contrast stamps, and inconsistent formatting in production.',
        },
        {
          type: 'heading',
          content: 'Debug from production logs, not symptom patches',
        },
        {
          type: 'paragraph',
          content:
            'Rather than stacking one-off regex workarounds whenever a field failed to parse, logging raw OCR token bounding boxes alongside validation failures in FastAPI revealed patterns—like merged adjacent columns or rotated headers—that could be normalized systematically before validation.',
        },
        {
          type: 'quote',
          content:
            'Accuracy improvements in data pipelines come less from swapping models and more from inspecting where real-world inputs violate assumptions.',
        },
        {
          type: 'paragraph',
          content:
            'Iterative validation rules paired with clear failure telemetry turned an open-ended, ambiguous problem into a predictable pipeline.',
        },
      ],
    },
  ],
};
