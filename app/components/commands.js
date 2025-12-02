export const commands = {
  help: () => [
    { type: 'text', content: 'Available commands:' },
    { type: 'text', content: '' },
    { type: 'text', content: 'about          - Learn about me' },
    { type: 'text', content: 'projects       - View my projects' },
    { type: 'text', content: 'skills         - See my technical skills' },
    { type: 'text', content: 'experience     - My work experience' },
    { type: 'text', content: 'education      - My educational background' },
    { type: 'text', content: 'certifications - View my certifications' },
    { type: 'text', content: 'leadership     - My achievements & participation' },
    { type: 'text', content: 'contact        - How to reach me' },
    { type: 'text', content: 'clear          - Clear the terminal' },
    { type: 'text', content: '' },
    { type: 'text', content: 'Type any command to continue...' }
  ],

  welcome: () => [
    { type: 'text', content: "Hi, I'm Samarpit Jain — Software Developer." },
    { type: 'text', content: '' },
    { type: 'text', content: "Welcome to my interactive terminal-style portfolio!" },
    { type: 'text', content: "Type 'help' to explore available commands." }
  ],

  about: () => [
    { type: 'text', content: '<span style="color:#ff0">👋</span> Hello, I\'m Samarpit Jain!' },
    { type: 'text', content: '' },
    { type: 'text', content: 'I discovered a passion for programming early and love learning something new every day.' },
    { type: 'text', content: 'I enjoy building modern web technologies, mobile apps, and data-driven products.' },
    { type: 'text', content: '' },
    { type: 'text', content: 'I am fluent in Java, HTML, CSS, JavaScript, and Dart.' },
    { type: 'text', content: 'I often work with Node.js, React.js, Next.js, MongoDB, and Flutter.' },
    { type: 'text', content: '' },
    { type: 'text', content: 'Beyond coding, I enjoy playing games, crafting, and travelling.' },
    { type: 'text', content: '' },
    { type: 'text', content: '“Strive to build things that make a difference!”' }
  ],

  projects: () => [
    { type: 'text', content: '<span style="color:#0f0">My Recent Works:</span>' },
    { type: 'text', content: '' },

    { type: 'text', content: '[1] LabelLens' },
    { type: 'text', content: '    A health-focused mobile app that scans food barcodes, shows ingredients, ranks nutrition,' },
    { type: 'text', content: '    and tracks calorie intake with a user-friendly interface.' },
    { type: 'text', content: '' },

    { type: 'text', content: '[2] PostMitra' },
    { type: 'text', content: '    A smart delivery optimization system for India Post to reduce return and late deliveries.' },
    { type: 'text', content: '    Includes Flutter app, AI-based scheduling, live parcel tracking & admin features.' },
    { type: 'text', content: '' },

    { type: 'text', content: '[3] YT Playlist Analyzer' },
    { type: 'text', content: '    A tool that calculates total watch-time of any YouTube playlist using just its link.' }
  ],

  skills: () => [
    { type: 'text', content: '<span style="color:#0f0">Technical Skillset:</span>' },
    { type: 'text', content: '' },

    { type: 'text', content: 'Languages:' },
    { type: 'text', content: '  Java, JavaScript, TypeScript, HTML, CSS, Dart' },
    { type: 'text', content: '' },

    { type: 'text', content: 'Frontend:' },
    { type: 'text', content: '  React.js, Next.js, Bootstrap, Tailwind CSS, Flutter' },
    { type: 'text', content: '' },

    { type: 'text', content: 'Backend:' },
    { type: 'text', content: '  Node.js, Express.js, MongoDB, SQL, REST APIs, Redis' },
    { type: 'text', content: '' },

    { type: 'text', content: 'Cloud & Infrastructure:' },
    { type: 'text', content: '  AWS, Google Cloud, Cloudinary' },
    { type: 'text', content: '' },

    { type: 'text', content: 'Tools:' },
    { type: 'text', content: '  Git, GitHub, VS Code, Postman' }
  ],

  experience: () => [
    { type: 'text', content: '<span style="color:#0f0">Professional Experience:</span>' },
    { type: 'text', content: '' },

    { type: 'text', content: '[Current] MERN Stack Developer — Infayou Digital (Remote)' },
    { type: 'text', content: '  - Built full frontend & backend for Aviator, Dice, and Mines games' },
    { type: 'text', content: '  - Implemented provably fair cryptography & secure RNG' },
    { type: 'text', content: '  - Real-time wagering, payouts, anti-fraud & audit systems' },
    { type: 'text', content: '' },

    { type: 'text', content: '[Previous] Backend Developer Intern — Mr.Merchant' },
    { type: 'text', content: '  - Designed user schema & authentication system' },
    { type: 'text', content: '  - Built cart & checkout using React, Node.js, MongoDB, Redis' },
    { type: 'text', content: '  - Improved backend workflows & API performance' }
  ],

  education: () => [
    { type: 'text', content: '<span style="color:#0f0">Education:</span>' },
    { type: 'text', content: '' },
    { type: 'text', content: 'B.Tech in Computer Science' },
    { type: 'text', content: 'Walchand Institute of Technology (2022–2026)' },
    { type: 'text', content: 'GPA: 8.76' }
  ],

  certifications: () => [
    { type: 'text', content: '<span style="color:#0f0">Certifications:</span>' },
    { type: 'text', content: '' },
    { type: 'text', content: '📜 Google Cloud Engineering Certificate' },
    { type: 'text', content: '📜 AWS Academy Cloud Foundations' },
    { type: 'text', content: '📜 Infosys Springboard — Software Engineering & Agile' }
  ],

  leadership: () => [
    { type: 'text', content: '<span style="color:#0f0">Achievements & Participation:</span>' },
    { type: 'text', content: '' },
    { type: 'text', content: '• Power BI Hackathon — 4th place (Titan Analysis Dashboard)' },
    { type: 'text', content: '• SIH 2023 — Waitlisted nationally (Gram Connect)' },
    { type: 'text', content: '• Innovate You Technathon — Top 20 among 300+ teams' },
    { type: 'text', content: '• SIH 2024 — Waitlisted nationally (PostMitra)' },
    { type: 'text', content: '• SIH 2025 — Selected at college level (Monastery360)' }
  ],

  contact: () => [
    { type: 'text', content: '<span style="color:#0f0">Contact Info:</span>' },
    { type: 'text', content: '' },
    { type: 'text', content: 'Email: samarpitjainsj3@gmail.com' },
    { type: 'text', content: 'Phone: +91 8103012186' },
    { type: 'text', content: 'LinkedIn: linkedin.com' },
    { type: 'text', content: 'GitHub: github.com' },
    { type: 'text', content: 'Portfolio: gateremark.me (new)' },
    { type: 'text', content: '' },
    { type: 'text', content: 'Feel free to connect!' }
  ],

  sudo: () => [
    { type: 'text', content: '<span style="color:#f00">[sudo] password for samarpit:</span>' },
    { type: 'text', content: '<span style="color:#f00">samarpit is not in the sudoers file. This incident will be reported.</span>' }
  ]
};
