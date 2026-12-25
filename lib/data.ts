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
    "https://drive.google.com/file/d/1hdOcigJNDsNSzu6Xvv2DstpNQNzsVR_c/view?usp=sharing",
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
    id: "mydigibits-junior-software-engineer",
    title: "Junior Software Engineer",
    company: "MyDigiBits",
    location: "NASTP Silicon Valley 01, Karachi, Pakistan",
    startDate: "Apr 2026",
    endDate: "Present",
    duration: "Present",
    description:
      "Build and maintain scalable web applications end to end, covering business logic, database design, REST APIs and secure access control. Integrate AI features such as LLM applications and RAG, and collaborate with the team to fix bugs and improve reliability.",
    achievements: [
      "Built and maintained scalable web apps end to end, including business logic, database design and REST APIs.",
      "Implemented authentication and role-based access control across applications.",
      "Integrated AI features like LLM apps and RAG, fixed bugs and improved reliability.",
    ],
    tools: ["Next.js", "REST APIs", "LLMs & RAG", "Git/GitHub", "Jira"],
    languages: ["JavaScript", "Python", "PHP", "SQL"],
  },
  {
    id: "mydigibits-software-engineering-intern",
    title: "Software Engineering Intern",
    company: "MyDigiBits",
    location: "NASTP Silicon Valley 01, Karachi, Pakistan",
    startDate: "Sep 2025",
    endDate: "Mar 2026",
    duration: "7 months",
    description:
      "Worked on full-stack web applications using Next.js, handling responsive interfaces, REST API integration, authentication and databases, while integrating AI, ML and LLM features into products.",
    achievements: [
      "Built and maintained full-stack web apps with Next.js and responsive UIs.",
      "Handled REST API integration, authentication and database management.",
      "Integrated AI, ML and LLM features, and helped debug, test and speed up the product with the team.",
    ],
    tools: [
      "Next.js",
      "REST APIs",
      "Authentication",
      "Databases",
      "AI/ML & LLMs",
    ],
    languages: ["JavaScript", "Python", "SQL"],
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

const img = (file: string) =>
  process.env.NODE_ENV === "production" ? `/Portfolio/${file}` : `/${file}`;

export const projects: Project[] = [
  {
    id: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase my professional experience, technical skills, and projects. Integrated EmailJS for contact form submissions with email notifications, and implemented Git/GitHub for version control and project management.",
    image: img("portfolio-website.png"),
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "EmailJS",
      "Git",
      "GitHub",
    ],
    // githubUrl: "https://github.com/ZeeshanJaved28/Portfolio",
    liveUrl: "https://zeeshanjaved28.github.io/Portfolio/",
  },
  {
    id: "ai-healthcare-management",
    title:
      "AI-Powered Healthcare Management System (MediBits - CBC Report Analyzer)",
    description:
      "A healthcare platform that brings patients and doctors together with AI-powered medical assistance. Includes separate patient and doctor portals, role-based access control, appointment management, medical report analysis, and an AI symptom assistant built on LLMs and RAG.",
    image: img("ai-healthcare-cbc-analyzer-chatbot.png"),
    technologies: [
      "Next.js",
      "Python",
      "FastAPI",
      "MySQL",
      "Generative AI",
      "LLMs",
      "RAG",
    ],
    githubUrl: "",
    liveUrl: "https://medibits.mydigibits.com/",
  },
  {
    id: "obeversity-education-management",
    title: "OBEversity – Education Management System",
    description:
      "A unified education platform that handles admissions, fees, and learning in one place. I built the Admission and Finance modules along with Moodle-style LMS components.",
    image: img("obeversity.png"),
    technologies: ["PHP", "Laravel", "Composer", "MySQL", "LMS"],
    githubUrl: "",
    liveUrl: "https://obeversity.com/",
  },
  // {
  //   id: "asalqeemat-compare-rates",
  //   title: "AsalQeemat / CompareRates – Price Comparison Platform",
  //   description:
  //     "A price comparison platform that ranks products by fixed unit price (per g/kg, ml/L) instead of pack size, so shoppers can compare real value like for like.",
  //   image: img("asalqeemat.png"),
  //   technologies: [
  //     "WordPress",
  //     "WooCommerce",
  //     "PHP",
  //     "MySQL",
  //     "Nginx",
  //     "LocalWP",
  //   ],
  //   githubUrl: "",
  // },
  {
    id: "social-tasks-management",
    title: "Social Tasks Management System (Earn10.com)",
    description:
      "A remote work platform that offers structured tasks and transparent rewards, created to give people a trustworthy alternative to online earning scams and a way to earn supplementary income.",
    image: img("social-tasks.png"),
    technologies: ["PHP", "Next.js", "MySQL", "Base44"],
    githubUrl: "",
    liveUrl: "https://earn10.com/",
  },
  // {
  //   id: "pos-ctadminfe",
  //   title: "Point of Sale (POS) System & CTADMINFE",
  //   description:
  //     "Built and integrated APIs for sales and transaction operations in a POS system, and improved the Capital Typing admin frontend by debugging existing code and adding dropdown functionality, making the admin panel more reliable.",
  //   image: img("pos-ctadminfe.png"),
  //   technologies: ["REST APIs"],
  //   githubUrl: "",
  // },
  // {
  //   id: "jmtrader-erp",
  //   title: "JMTrader PTNEST – ERP System",
  //   description:
  //     "Modernized an existing ERP by migrating the codebase to the latest PHP version, fixing and optimizing database queries, and improving the UI/UX for better stability and performance.",
  //   image: img("jmtrader.png"),
  //   technologies: ["PHP", "MySQL"],
  //   githubUrl: "",
  // },
  {
    id: "fyp-genome-disease-detection",
    title: "FYP: AI for Early Disease Detection Using Genome",
    description:
      "A stacked ensemble ML model (LightGBM, Random Forest, KNN and more, with an MLP meta-classifier) that predicts genetic disorders from genomic data with 80.45% accuracy, deployed as a real-time Hugging Face web app.",
    image: img("fyp-genome.png"),
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SMOTE",
      "Google Colab",
      "Hugging Face",
    ],
    githubUrl: "",
    liveUrl: "https://huggingface.co/spaces/zeeshanjaved28/ai-genome-detection",
  },
  {
    id: "quiz-game-c",
    title: "Quiz Game",
    description:
      "A console-based quiz game built in C as a university project, covering question handling, scoring, and program flow.",
    image: img("quiz-game.png"),
    technologies: ["C"],
    githubUrl: "https://github.com/ZeeshanJaved28/Quiz-Game.git",
  },
  {
    id: "hospital-website",
    title: "Hospital Website",
    description:
      "A responsive hospital website built as a university project, with a clean layout for presenting hospital information and services.",
    image: img("hospital-website.png"),
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl:
      "https://github.com/ZeeshanJaved28/Hospital-Website-IICT-Project.git",
  },
  {
    id: "atm-management-system",
    title: "ATM Management System",
    description:
      "A desktop ATM application with a graphical interface, backed by a SQL database for account and transaction data.",
    image: img("atm-system.png"),
    technologies: ["Java", "SQL"],
    githubUrl:
      "https://github.com/ZeeshanJaved28/ATM_Management_System_GUI_Project.git",
  },
  {
    id: "cn-lab-project",
    title: "Computer Networks Lab Project",
    description:
      "A simulated network designed in Cisco Packet Tracer, configured with static routing, an email server, and file transfer (FTP) between devices.",
    image: img("cn-lab.png"),
    technologies: [
      "Cisco Packet Tracer",
      "Static Routing",
      "Email Server",
      "FTP",
    ],
    githubUrl:
      "https://github.com/ZeeshanJaved28/Computer-Network-Lab-Project.git",
  },
  {
    id: "site-to-site-ipsec-vpn",
    title: "Site-to-Site IPsec VPN",
    description:
      "A secure site-to-site VPN built in Cisco Packet Tracer, using ISAKMP, crypto maps, access control lists, and static routing to protect traffic between two networks.",
    image: img("ipsec-vpn.png"),
    technologies: [
      "Cisco Packet Tracer",
      "IPsec",
      "ISAKMP",
      "Crypto Map",
      "ACL",
      "Static Routing",
    ],
    githubUrl:
      "https://github.com/ZeeshanJaved28/IPsec-VPN-Tunnel-Between-Two-Routers",
  },
];

export const achievements: Achievement[] = [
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
  // {
  //   id: "cricket-tournament-finalist",
  //   title: "Cricket Tournament Finalist",
  //   organization: "Govt. PECHS College",
  //   description:
  //     "Represented the college cricket team in an on-campus cricket tournament and advanced to the final, receiving a trophy in recognition of the team's performance.",
  // },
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
    category: "ai",
    topics: ["Generative AI", "AI Skills", "Freelancing & Earning"],
  },
  {
    id: "building-evaluating-advanced-rag",
    title: "Building and Evaluating Advanced RAG",
    issuer: "DeepLearning.AI × TruEra & LlamaIndex",
    date: "June 2025",
    url: "https://www.deeplearning.ai/accomplishments/b5b36554-03ea-42c3-bd39-5e89e654e5ec?usp=sharing",
    category: "ai",
    topics: [
      "AI Frameworks",
      "Evaluation and Monitoring",
      "GenAI Applications",
      "LLMOps",
      "RAG",
      "Search and Retrieval",
    ],
  },
  {
    id: "building-systems-chatgpt-api",
    title: "Building Systems with the ChatGPT API",
    issuer: "DeepLearning.AI × OpenAI",
    date: "June 2025",
    url: "https://www.deeplearning.ai/accomplishments/74811196-7e06-4fef-9a75-1cb5265be024?usp=sharing",
    category: "ai",
    topics: [
      "AI Safety",
      "Chatbots",
      "GenAI Applications",
      "Generative Models",
      "Prompt Engineering",
    ],
  },
  {
    id: "langchain-llm-application-development",
    title: "LangChain for LLM Application Development",
    issuer: "DeepLearning.AI × LangChain",
    date: "May 2025",
    url: "https://www.deeplearning.ai/accomplishments/2388a9dd-d6bc-4650-9d14-b4b27e64b4c0?usp=sharing",
    category: "ai",
    topics: [
      "AI Frameworks",
      "Agents",
      "Chatbots",
      "Generative Models",
      "Prompt Engineering",
      "RAG",
    ],
  },
  {
    id: "chatgpt-prompt-engineering-developers",
    title: "ChatGPT Prompt Engineering for Developers",
    issuer: "DeepLearning.AI × OpenAI",
    date: "April 2025",
    url: "https://www.deeplearning.ai/accomplishments/57216bc1-10e5-44a3-a17e-50f42ec87524?usp=sharing",
    category: "ai",
    topics: ["Chatbots", "GenAI Applications", "Prompt Engineering"],
  },
  {
    id: "langchain-chat-with-your-data",
    title: "LangChain: Chat with Your Data",
    issuer: "DeepLearning.AI × LangChain",
    date: "April 2025",
    url: "https://www.deeplearning.ai/accomplishments/1bcfc586-3652-48ef-8475-e476a37858f9?usp=sharing",
    category: "ai",
    topics: [
      "Computer Vision",
      "Document Processing",
      "Embeddings",
      "RAG",
      "Vector Databases",
    ],
  },
  {
    id: "isc2-training-certificate-domain-05",
    title: "Domain 5: Security Operations",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/13CnnYt6WGhSILmGzf2JAb81BIBcxa2B_/view?usp=sharing",
    category: "security",
  },
  {
    id: "isc2-training-certificate-domain-04",
    title: "Domain 4: Network Security",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1jVE1Eedxl0ZUsWZMuVGcwHHX5z39lbvG/view?usp=sharing",
    category: "security",
  },
  {
    id: "isc2-training-certificate-domain-03",
    title: "Domain 3: Access Control Concepts",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1joBti9lDK_9xQwHjTTShvFHW20nUCOcl/view?usp=sharing",
    category: "security",
  },
  {
    id: "isc2-training-certificate-domain-02",
    title: "Domain 2: IR, BC and DR Concepts",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1RJ2FhY0VGAKigctjrQ9UOIp_Ao_yg_RH/view?usp=sharing",
    category: "security",
  },
  {
    id: "isc2-training-certificate-domain-01",
    title: "Domain 1: Security Principles",
    issuer: "ISC2",
    date: "July 2024",
    url: "https://drive.google.com/file/d/1l6efgPj9zyNik-ev4SUGXEYPxwyuzep1/view?usp=sharing",
    category: "security",
  },
];

export const technicalSkills: Skill[] = [
  {
    category: "Programming & Query Languages",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "PHP",
      "C",
      "C++",
      "SQL",
    ],
  },
  {
    category: "Frontend & UI",
    items: [
      "ReactJS",
      "Next.js",
      "jQuery",
      "Tailwind CSS",
      "Bootstrap",
      "HTML",
      "CSS",
      "Framer",
    ],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "FastAPI", "Flask", "Laravel", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB"],
  },
  {
    category: "Developer Tools",
    items: [
      "Jupyter Notebook",
      "Google Colab",
      "Kaggle",
      "Postman",
      "Jira",
      "Visual Studio Code",
      "IntelliJ IDEA",
      "NetBeans",
      "Slack",
    ],
  },
  {
    category: "AI / ML & LLM Engineering",
    items: [
      "LLMs",
      "RAG",
      "ML",
      "Generative AI",
      "Hugging Face",
      "Ollama",
      "LM Studio",
      "ComfyUI",
      "MoneyPrinterTurbo",
    ],
  },
  {
    category: "AI IDEs",
    items: [
      "Cursor",
      "Windsurf (Devin)",
      "Google Antigravity",
      "OpenAI Codex",
      "Anthropic Claude",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (EC2, IAM)",
      "Terraform",
      "Linux",
      "Docker",
      "CI/CD",
      "Git & GitHub",
    ],
  },
  {
    category: "Cybersecurity",
    items: [
      "OWASP Top 10",
      "Burp Suite",
      "Wireshark",
      "Nmap",
      "Networking",
      "Cisco Packet Tracer",
      "PuTTY",
      "Cryptography",
    ],
  },
  {
    category: "IT Operations & Support",
    items: [
      "Troubleshooting",
      "Microsoft Office",
      "Technical Documentation",
      "User Training",
      "Customer Support",
    ],
  },
];

export const softSkills = [
  {
    title: "Communication",
    description:
      "I explain technical ideas clearly, whether I'm talking with fellow developers or with people outside tech. I keep my documentation and written updates concise so teammates and clients always know where a project stands.",
  },
  {
    title: "Problem Solving",
    description:
      "I like taking a tricky problem apart, finding the root cause, and fixing it step by step. Debugging, testing, and improving reliability are a regular part of my work.",
  },
  {
    title: "Consulting & Client Guidance",
    description:
      "I help people understand what they should do before they build or buy. I raise awareness about the right tools, common pitfalls, and best practices, so they can make informed technical decisions instead of guessing.",
  },
  {
    title: "Teamwork",
    description:
      "I work well with others, sharing progress through Git, GitHub, and Jira. I'm open to feedback, happy to help teammates when they're stuck, and flexible about adjusting to different workflows.",
  },
  {
    title: "Punctuality & Time Management",
    description:
      "I'm punctual and respect deadlines, showing up on time for meetings and delivering work when promised. I handle several projects at once by setting priorities, breaking work into smaller tasks, and tracking progress.",
  },
  {
    title: "Adaptability & Learning",
    description:
      "I pick up new tools and technologies quickly, from AI frameworks to web stacks, and apply them in real projects. Continuous learning through courses and hands-on practice keeps my skills current.",
  },
];

export const contactInfo: ContactInfo = {
  email: "zeeshanjaved28@hotmail.com",
  location: "Karachi, Pakistan",
  phone: "+923352126014",
  socialLinks: {
    linkedin: "https://linkedin.com/in/zeeshanjaved28",
    github: "https://github.com/ZeeshanJaved28",
  },
};
