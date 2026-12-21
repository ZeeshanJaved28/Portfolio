import type {
  Project,
  Experience,
  Education,
  Achievement,
  Certification,
  Skill,
  ContactInfo,
  PersonalInfo,
} from "./types";

export const personalInfo: PersonalInfo = {
  name: "Zeeshan Javed",
  title: "Software Engineer • AI Developer • Cybersecurity Enthusiast",
  bio: "Junior Software Engineer and Full-Stack AI Developer with 1+ year of experience building modern web applications and AI-powered solutions. Skilled in Python, JavaScript, TypeScript, React.js, Next.js, and PHP, with expertise in Generative AI, LLMs, RAG, and Machine Learning. Also trained in Cybersecurity, with an interest in secure software development and emerging technologies.",
  location: "Karachi, Pakistan",
  education: "BS Software Engineering",
  interests: [
    "Full-Stack Development",
    "Generative AI & LLMs",
    "Machine Learning",
    "RAG & Intelligent Systems",
    "Cybersecurity",
  ],
  resumeUrl:
    "https://drive.google.com/file/d/1KTawbdNw_Z8SG9la-6kQ1VWNu-AnCOJX/view?usp=drive_link",
  profileImage:
    process.env.NODE_ENV === "production" ? "/Portfolio/zj.jpeg" : "/zj.jpeg",
};

export const aboutSections = [
  "I am a Junior Software Engineer and Full-Stack AI Developer with 1+ year of professional experience in software engineering and web development. I specialize in building modern web applications and exploring intelligent solutions that combine full-stack development with Artificial Intelligence.",
  "My technical expertise includes Python, JavaScript, TypeScript, React.js, Next.js, Node.js, PHP, Laravel, Flask, and FastAPI. I work with Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and Machine Learning to build AI-powered applications and solve real-world challenges.",
  "Beyond software engineering and AI, I have a strong interest in Cybersecurity, supported by relevant training and certifications. I am particularly interested in secure software development, emerging security technologies, and understanding how to build more reliable and secure digital solutions.",
  "I am passionate about continuous learning, exploring emerging technologies, and turning innovative ideas into practical applications. My goal is to grow at the intersection of Software Engineering, Artificial Intelligence, and Cybersecurity.",
];

export const experiences: Experience[] = [
  {
    id: "1xl-n8n-automation-expert",
    title: "n8n Automation Expert",
    company: "1XL Infra & Real Estate Development LLC",
    location: "Burj Khalifa, Dubai, UAE",
    startDate: "Dec 2025",
    endDate: "Present",
    duration: "Present",
    description:
      "Designed, deployed, and optimized end-to-end automation workflows using n8n to streamline business operations, integrate third-party systems, and eliminate manual processes across multiple departments in a high-demand enterprise environment.",
    achievements: [
      "Built and maintained production-grade automation workflows integrating APIs, databases, CRMs, and internal tools.",
      "Automated complex multi-step business processes, significantly reducing manual workload and operational bottlenecks.",
      "Debugged, optimized, and scaled live workflows to improve system reliability, performance, and data accuracy.",
    ],
    tools: [
      "n8n",
      "APIs & Databases",
      "CRMs & Internal Tools",
      "Workflow Optimization",
    ],
    languages: ["JavaScript", "Node.js", "Python"],
  },
  {
    id: "upwork-software-ai-automation",
    title: "Software & AI Automation Engineer",
    company: "Upwork (Top Rated)",
    location: "Remote - Full Time",
    startDate: "Jan 2025",
    endDate: "Dec 2025",
    duration: "12 months",
    description:
      "Worked on software engineering and automation projects delivered through Upwork, earning Top Rated status. Built React.js front ends using TypeScript and developed automation workflows using n8n, UiPath, and Make.com. Delivered production ready systems integrating complex APIs and business processes.",
    achievements: [
      "Built and delivered production-grade automation and software projects via Upwork, earning Top Rated status.",
      "Developed React.js TypeScript front ends and complex automation workflows using n8n, UiPath, and Make.com.",
      "Implemented enterprise CRM and AI-driven integrations across GoHighLevel, HubSpot, Zoho, Salesforce, and Pipedrive, managing full deployment lifecycle.",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "n8n",
      "UiPath",
      "Make.com",
      "GoHighLevel",
      "HubSpot",
      "Zoho",
      "Salesforce",
      "Pipedrive",
    ],
    languages: ["JavaScript", "TypeScript", "Node.js", "Python"],
  },
  {
    id: "sybros-lead-dev",
    title: "Lead RPA Developer",
    company: "SYBROS TECH",
    location: "Lahore, Pakistan (On-Site - Full Time)",
    startDate: "Oct 2023",
    endDate: "Jan 2025",
    duration: "15 months",
    description:
      "Position of RPA Team Lead and presented enterprise-grade automations across SAP and non-SAP systems using UiPath, Power Automate, Python, and APIs that wiped out manual work and stabilized core finance and procurement workflows.",
    achievements: [
      "Led RPA team, delivering end-to-end automations for SAP Fiori/HANA and CRMs using UiPath, Python, and APIs.",
      "Built workflows that eliminated manual bottlenecks in finance, procurement, and sales, reducing errors and saving hours.",
      "Managed full project lifecycle, mentoring developers and providing client and university trainings.",
    ],
    tools: [
      "UiPath/Orchestrator",
      "Power Automate",
      "SAP Fiori/HANA",
      "Python",
      "APIs",
    ],
    languages: ["Python", "JavaScript", "VB.NET", "SQL"],
    recommendationLetterUrl:
      "https://drive.google.com/file/d/1WNQjBqon14Xk6qgpfdOJw9HBeVa9nRSm/view?usp=sharing",
  },
  {
    id: "samsung-ai-intern",
    title: "Artificial Intelligence Intern",
    company: "SAMSUNG INNOVATION CAMPUS",
    location: "Lahore, Pakistan (On-Site - Part Time)",
    startDate: "Sep 2022",
    endDate: "Dec 2023",
    duration: "4 months",
    description:
      "Applied core ML techniques with Python to preprocess data, build predictive models and extract insights from structured and unstructured datasets.",
    achievements: [
      "Solid ML fundamentals in linear algebra, probability, and statistics, with hands-on Python experience (NumPy, Pandas) for data preprocessing and analysis.",
      "Applied supervised, unsupervised, and NLP techniques to extract actionable insights from structured and unstructured datasets.",
      "Developed and presented a predictive model for Cytokine protein levels in blood, supporting early detection of inflammation-related conditions.",
    ],
    tools: ["Python", "NumPy", "Pandas", "Machine Learning", "NLP"],
    languages: ["Python"],
  },
];

export const educations: Education[] = [
  {
    id: "dsu-bsse",
    institution: "DHA Suffa University",
    location: "Karachi, Pakistan",
    degree: "B.S. (Software Engineering)",
    grade: "CGPA: 3.49/4.00",
    startDate: "Nov 2021",
    endDate: "July 2023",
    duration: "4 years",
    subjects: [
      "Object Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Operating Systems (OS)",
      "Database Systems (DBS)",
      "Computer Networks (CN)",
      "Information Security (IS)",
      "Data Science (DS)",
      "Artificial Intelligence (AI)",
    ],
  },
  {
    id: "pechs-pe",
    institution: "Govt. PECHS College",
    location: "Karachi, Pakistan",
    degree: "Intermediate (Pre-Engineering)",
    grade: "Grade: A+",
    startDate: "Sep 2019",
    endDate: "July 2021",
    duration: "2 years",
    subjects: ["Maths", "Physics", "Chemistry"],
  },
  {
    id: "whgs-cs",
    institution: "White House Grammar School",
    location: "Karachi, Pakistan",
    degree: "Matriculation (Computer Science)",
    grade: "Grade: A",
    startDate: "April 2017",
    endDate: "March 2019",
    duration: "2 years",
    subjects: ["Computer Science", "Maths", "Physics", "Chemistry"],
  },
];

export const projects: Project[] = [
  {
    id: "video-transcribe-rpa",
    title: "Video Transcribe RPA",
    description:
      "Built an RPA pipeline using OpenAI Whisper-1, Python, UiPath, and Miro.com to fetch videos, extract audio, generate transcripts, create freeze frames, and upload structured content to Miro Canvas. Presented in Python and UiPath, optimized for VM deployment.",
    image:
      process.env.NODE_ENV === "production"
        ? "/Portfolio/video-transcribe-rpa.png"
        : "/video-transcribe-rpa.png",
    technologies: [
      "OpenAI Whisper-1",
      "Python",
      "UiPath",
      "Miro.com",
      "Google Cloud",
    ],
    githubUrl: "https://github.com/ZeeshanJaved28/Video-Transcribe-RPA",
  },
  {
    id: "wedding-planner-pdf",
    title: "Event Planner PDF Generator",
    description:
      "Automated form-to-PDF workflow: processes submissions via n8n, structures data with GPT-5, fills Google Slides templates, exports PDFs, and emails them automatically. Built with JavaScript, OpenAI GPT-5, n8n, and Google APIs.",
    image:
      process.env.NODE_ENV === "production"
        ? "/Portfolio/wedding-planner-n8n-new-new.png"
        : "/wedding-planner-n8n-new-new.png",
    technologies: ["JavaScript", "OpenAI GPT-5", "n8n", "Google APIs"],
    githubUrl:
      "https://github.com/ZeeshanJaved28/n8n-Wedding-Planner-PDF-generator",
  },
  {
    id: "free-flow-learning",
    title: "Free Flow Learning (FYP)",
    description:
      "Expanded an immersive VR educational app with interactive physics simulations, persistent user progress, and leaderboards for scalable learning experiences. Built with C#, Unity 3D, Meta Oculus Quest 2, and MySQL.",
    image:
      process.env.NODE_ENV === "production"
        ? "/Portfolio/unity-logo.png"
        : "/unity-logo.png",
    technologies: ["C#", "Unity 3D", "Meta Oculus Quest 2", "MySQL"],
    githubUrl: "https://github.com/ZeeshanJaved28/Free-Flow-Learning",
  },
  {
    id: "fmcsa-extractor",
    title: "FMCSA Backend Data Extractor RPA",
    description:
      "Developed an RPA bot to automatically scrape and process FMCSA backend data, parse it into structured Excel reports using RegEx, and format outputs with VBA. Built a dynamic workflow driven by MX/US DOT numbers while ensuring compliance with public FMCSA datasets.",
    image:
      process.env.NODE_ENV === "production"
        ? "/Portfolio/FMCSA.png"
        : "/FMCSA.png",
    technologies: ["RPA", "UiPath", "Excel VBA", "RegEx"],
    githubUrl: "https://github.com/ZeeshanJaved28/FMCSA-Backend-Data-Extractor",
  },
];

export const achievements: Achievement[] = [
  // {
  //   id: "team-leadership",
  //   title: "Team Leadership",
  //   organization: "Sybros Tech",
  //   description:
  //     "Led the RPA team at Sybros Tech to deliver enterprise automations, optimize workflows, and boost efficiency. Mentored developers, managed multiple projects using agile methodologies, and earned a LinkedIn recommendation from the CEO for leadership and technical excellence.",
  //   links: [
  //     {
  //       url: "https://www.linkedin.com/in//",
  //       text: "LinkedIn Profile",
  //     },
  //     {
  //       url: "https://drive.google.com/file/d/1WNQjBqon14Xk6qgpfdOJw9HBeVa9nRSm/view?usp=sharing",
  //       text: "View Recommendation Letter",
  //     },
  //   ],
  // },
  // {
  //   id: "umt-workshop",
  //   title: "Conducted Workshops in UMT",
  //   organization: "Sybros Tech",
  //   description:
  //     "UMT's Department of AI hosted an RPA workshop in collaboration with Sybros Tech. On May 3, 2024, an MoU was signed to offer student internships. Workshop led by CEO Maaz Tariq & TL Ateeb Shahid.",
  //   links: [
  //     {
  //       url: "https://www.facebook.com/SSTUMTofficial/posts/pfbid0BqiUZLoGXsBh3EtbrmE4YTKzH5f7M5DoBKeYtMBCmkqMva9qpiNZzTWVAPyFPsdBl?rdid=zdE5DEPz1xLNUwBv#",
  //       text: "View Post 1",
  //     },
  //     {
  //       url: "https://www.facebook.com/SSTUMTofficial/posts/pfbid02P9CE7mTX1qCsrVoS8SPE6m2jm5B3teDnxhniXdepmyBv3scfnrKQMDfC5BbY8gpJl",
  //       text: "View Post 2",
  //     },
  //   ],
  // },
  // {
  //   id: "uae-work-experience",
  //   title: "UAE Work Experience",
  //   organization: "1XL Infra & Real Estate Development LLC",
  //   description:
  //     "Led AI-driven automation and software projects across the UAE, operating out of **Burj Khalifa, Dubai**. Built enterprise-grade solutions using RPA, n8n, Python, Node.js, machine learning models, Docker, and CRM integrations that optimized workflows, reduced manual effort, and improved operational efficiency for clients in multiple sectors.",
  // },
  {
    id: "deans-honor-list",
    title: "Dean's Honor List",
    organization: "DHA Suffa University",
    description:
      "Recognized on the Dean's Honor List by DHA Suffa University for outstanding academic performance in the last four semesters of the BS Software Engineering program.",
    // links: [
    //   {
    //     url: "",
    //     text: "View Dean Honor Lists & Certificates",
    //   },
    // ],
  },
  {
    id: "google-scholar-recognition",
    title: "Google Scholar Recognition",
    organization: "DHA Suffa University – CS Farewell",
    description:
      "Received a Google Scholar trophy in recognition of academic achievement at the Computer Science Farewell ceremony.",
  },
  {
    id: "intermediate-academic-excellence",
    title: "A+ Grade – Scholarship Performa",
    organization: "Govt. PECHS College",
    description:
      "Achieved an A+ grade in Intermediate and was eligible to apply for the merit-based scholarship by submitting the official scholarship performa.",
  },
  {
    id: "cricket-tournament-finalist",
    title: "Cricket Tournament Finalist",
    organization: "Govt. PECHS College",
    description:
      "Represented the college cricket team in an on-campus cricket tournament and advanced to the final, receiving a trophy in recognition of the team's performance.",
  },
  {
    id: "whgs-academic-excellence",
    title: "Academic Excellence Award",
    organization: "White House Grammar School",
    description:
      "Awarded a medal and certificate by WHGS in recognition of outstanding academic performance for achieving an A Grade.",
  },
];

export const certifications: Certification[] = [
  {
    id: "certification-participation-01",
    title: "Beyond ChatGPT: Build Marketable AI Skills and Start Earning",
    issuer: "Combine Foundation",
    date: "Nov 2026",
    url: "https://drive.google.com/file/d/1o6YKsDtZI4OGmi4KJhRU21YB-rbK-9YI/view?usp=sharing",
  },
  {
    id: "isc2-training-certificate-domain-05",
    title: "Domain 5: Security Operations",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/13CnnYt6WGhSILmGzf2JAb81BIBcxa2B_/view?usp=sharing",
  },
  {
    id: "isc2-training-certificate-domain-04",
    title: "Domain 4: Network Security",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1jVE1Eedxl0ZUsWZMuVGcwHHX5z39lbvG/view?usp=sharing",
  },
  {
    id: "isc2-training-certificate-domain-03",
    title: "Domain 3: Access Control Concepts",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1joBti9lDK_9xQwHjTTShvFHW20nUCOcl/view?usp=sharing",
  },
  {
    id: "isc2-training-certificate-domain-02",
    title:
      "Domain 2: Incident Response, Business Continuity and Disaster Recovery Concepts",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1RJ2FhY0VGAKigctjrQ9UOIp_Ao_yg_RH/view?usp=sharing",
  },
  {
    id: "isc2-training-certificate-domain-01",
    title: "Domain 1: Security Principles",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1l6efgPj9zyNik-ev4SUGXEYPxwyuzep1/view?usp=sharing",
  },
];

export const technicalSkills: Skill[] = [
  {
    category: "Programming & Scripting",
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "React",
      "Node.js",
      "C#",
      "C/C++",
      "VB.NET",
    ],
  },
  {
    category: "RPA & Automation Platforms",
    items: [
      "UiPath",
      "Power Automate",
      "Blue Prism",
      "Automation Anywhere",
      "n8n",
    ],
  },
  {
    category: "AI/ML & Workflow Tools",
    items: [
      "OpenAI Whisper",
      "Qwen",
      "Ollama",
      "Docker",
      "ML model integration",
      "LLM pipelines",
    ],
  },
  {
    category: "Web & API Tools",
    items: [
      "REST APIs",
      "Postman",
      "Selenium",
      "Puppeteer",
      "API-driven architecture",
    ],
  },
  {
    category: "Databases & Cloud",
    items: ["MySQL", "MongoDB", "Google Cloud", "CI/CD pipelines"],
  },
  {
    category: "Systems & Platforms",
    items: [
      "SAP Fiori/HANA (MM, SD, FI/CO)",
      "Salesforce",
      "HubSpot",
      "Zoho",
      "npm & CPanel deployments",
    ],
  },
  {
    category: "IT Support & Infrastructure",
    items: [
      "Microsoft 365",
      "Teams",
      "SharePoint",
      "OneDrive",
      "Zoom",
      "Windows",
      "MacOS",
      "Exchange Server",
      "Active Directory",
      "hardware and software troubleshooting",
      "ITSM processes",
      "documentation",
      "user training",
      "customer support",
    ],
  },
];

export const softSkills = [
  {
    title: "Communication",
    description:
      "Excellent written and verbal communication skills. Experienced in presenting technical concepts to both technical and non-technical audiences. Skilled in documentation and technical writing.",
  },
  {
    title: "Problem Solving",
    description:
      "Strong analytical thinking and creative problem-solving abilities. Capable of breaking down complex problems into manageable components and developing effective solutions.",
  },
  {
    title: "Teamwork",
    description:
      "Collaborative team player with experience working in diverse groups. Sharp leadership & decision making capabilities. Comfortable giving and receiving feedback, and adapting to different team dynamics and work styles.",
  },
  {
    title: "Leadership Qualities",
    description:
      "Excellent at prioritizing tasks and relegating to the team. Adept at meeting deadlines and managing multiple projects simultaneously. Experienced with agile methodologies and project management tools.",
  },
];

export const contactInfo: ContactInfo = {
  email: "zeeshanjaved28@hotmail.com",
  location: "Karachi, Pakistan",
  phone: "+92335212014",
  socialLinks: {
    linkedin: "https://linkedin.com/in/zeeshanjaved28",
    github: "https://github.com/ZeeshanJaved28",
  },
};
