// src/data/portfolio.js
// ⚠️ DATA ONLY — no JSX, no <div>, no components here.

export const profile = {
  name: "Pethias Kasempa Lawrence",
  title: "Software Developer | Network Engineer | Applications Support | IT Support",
  location: "Lusaka, Copperbelt, Zambia",
  phone: "+260 769 532 920",
  email: "pethiaskay10@gmail.com",
  summary:
    "Computer Science graduate and ICT professional with experience in application development, systems maintenance, user support, data integrity and technical troubleshooting. Currently working as a Developer within the Zambia Revenue Authority's Innovation and Project Management function, contributing to internal applications, workflow automation and maintenance of existing systems. Previous experience includes IT support and system maintenance at Mulonga Water Supply & Sanitation Company, alongside data systems and reporting work. Knowledge of network security fundamentals through academic study and ongoing Cisco CCNA training. Skilled in Python, Java, C#, JavaScript, SQL, REST APIs and modern application frameworks.",
  photo: "/images/profile.jpeg",
};

export const competencies = [
  "Network and connectivity troubleshooting",
  "Application development, customization and maintenance",
  "IT technical support and end-user assistance",
  "Systems maintenance and performance monitoring",
  "Network security fundamentals and cybersecurity awareness",
  "Data integrity, reporting and workflow automation",
  "Technical documentation and cross-functional collaboration",
  "Problem analysis, incident resolution and continuous improvement",
];

export const services = [
  {
    id: "web-development",
    name: "Web Development",
    icon: "fas fa-globe",
    description:
      "Modern, responsive websites and web apps built with React, Angular, .NET Core, Flask and REST APIs.",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "mobile-development",
    name: "Mobile Application Development",
    icon: "fas fa-mobile-alt",
    description:
      "Native and cross-platform mobile apps for Android and iOS — offline-first and integrated with your backend.",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "game-development",
    name: "Game Development",
    icon: "fas fa-gamepad",
    description:
      "2D/3D game development, interactive experiences, and gamified learning or training tools.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "system-integration",
    name: "System Integration",
    icon: "fas fa-plug",
    description:
      "Seamlessly connect existing systems, third-party APIs, payment gateways, ERP/CRM tools and databases.",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "it-support",
    name: "IT Support & Maintenance",
    icon: "fas fa-shield-alt",
    description:
      "End-user support, hardware/software troubleshooting, system upgrades and preventative maintenance.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "data-analytics",
    name: "Data Analysis & Reporting",
    icon: "fas fa-database",
    description:
      "Data cleaning, analysis, dashboards and automated reporting using Python, Pandas, SQL and BI tools.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "network-security",
    name: "Network & Security Solutions",
    icon: "fas fa-network-wired",
    description:
      "Network design, connectivity troubleshooting, security audits, firewall setup and cybersecurity training.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "ai-automation",
    name: "AI & Automation",
    icon: "fas fa-robot",
    description:
      "Machine learning models, NLP chatbots, OCR pipelines and workflow automation that reduce manual work.",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "cloud-devops",
    name: "Cloud & DevOps",
    icon: "fas fa-cloud",
    description:
      "Cloud deployment, Docker containerization, CI/CD pipelines and scalable infrastructure setup.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "custom-software",
    name: "Custom Software Development",
    icon: "fas fa-code",
    description:
      "Tailor-made internal tools, SDKs and business applications designed around your exact workflows.",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "ui-ux",
    name: "UI/UX Design",
    icon: "fas fa-palette",
    description:
      "User research, wireframing, prototyping and interface design that makes products intuitive and accessible.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: "technical-consulting",
    name: "Technical Consulting & Documentation",
    icon: "fas fa-file-alt",
    description:
      "Architecture reviews, technology guidance, technical writing and cross-functional collaboration.",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&auto=format",
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Zambia Revenue Authority (ZRA)",
    period: "Aug 2026 – Present",
    points: [
      "Design and develop internal applications to streamline revenue collection and reporting processes.",
      "Collaborate with cross-functional teams to implement digital solutions that support taxpayer services.",
      "Maintain and enhance existing systems with attention to availability, reliability and data integrity.",
      "Participate in Agile activities: planning, code reviews and technical documentation.",
    ],
  },
  {
    role: "Data Analyst, IT Department (Production)",
    company: "Mopani Copper Mines Plc",
    period: "Sep 2025 – Aug 2026",
    points: [
      "Collected, cleaned and analysed mining production data to support operational reporting.",
      "Worked with engineers to interpret production data and respond to reporting requirements.",
      "Supported improvements to data monitoring and reporting systems.",
    ],
  },
  {
    role: "Data Entry and Analysis Specialist",
    company: "Higher Education Loans and Scholarships Board (HELSB)",
    period: "Aug 2024 – Dec 2024",
    points: [
      "Managed data entry and verification for the online student loan application system.",
      "Checked applicant records to support data accuracy and integrity.",
      "Assisted with system usage and application reporting.",
    ],
  },
  {
    role: "IT Consultant",
    company: "Mulonga Water Supply & Sanitation Company",
    period: "Sep 2023 – Dec 2023",
    points: [
      "Provided IT support and system maintenance across departments.",
      "Troubleshot hardware and software issues and restored normal system operations.",
      "Supported users and maintained smooth day-to-day IT operation.",
    ],
  },
];

export const projects = [
  {
    title: "Heart Disease Detection System",
    tech: ["Python", "Scikit-learn", "Pandas", "Angular"],
    description:
      "Machine-learning model and Angular dashboard for risk prediction and data visualization; reported model accuracy of 92%.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop&auto=format",
  },
  {
    title: "Warehouse Inventory System",
    tech: ["React", "Flask", "MySQL"],
    description:
      "Full-stack inventory management app with real-time stock tracking, barcode scanning, automated reorder alerts and interactive dashboard.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&auto=format",
  },
  {
    title: "Bluetooth Chat Application",
    tech: ["Java", "Android"],
    description:
      "Android app supporting offline peer-to-peer messaging over Bluetooth for environments with limited connectivity.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=400&fit=crop&auto=format",
  },
  {
    title: "Land Management System",
    tech: ["Python", "Flask", "OCR", "Blockchain"],
    description:
      "Final year project — document-processing and application-tracking system using Tesseract OCR and role-based access. Reduced manual data entry by ~70%.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop&auto=format",
  },
  {
    title: "VAT Assistant Chatbot",
    tech: ["Python", "NLP", "REST APIs"],
    description:
      "AI-powered chatbot to assist users with VAT-related queries, calculations and compliance guidance using NLP.",
    image:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop&auto=format",
  },
  {
    title: "Software Development Kit (SDK)",
    tech: ["Python", "JavaScript", "REST APIs"],
    description:
      "Standalone SDK to simplify integration of services into business systems with developer-friendly API, docs and samples.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&auto=format",
  },
];

export const skills = {
  Programming: ["Python", "Java", "C#", "C++", "JavaScript", "SQL", "HTML", "CSS"],
  "Application Development": ["React.js", "Angular", ".NET Core", "Flask", "REST APIs"],
  "Databases & Tools": ["MySQL", "Git", "GitHub", "Docker", "Agile"],
  "Networking & Security": [
    "Network Security Fundamentals",
    "Connectivity Troubleshooting",
    "Cisco CCNA (studying)",
  ],
  "Data & Analytics": ["Data Cleaning", "Analysis", "Reporting", "Pandas"],
};

export const education = [
  {
    degree: "BSc Computer Science",
    school: "Copperbelt University",
    period: "2020 – 2025",
    detail:
      "Data Structures, Algorithms, Web Development, Machine Learning, Network Security.",
  },
  {
    degree: "School Certificate",
    school: "Kabundi Secondary School",
    period: "2016 – 2018",
  },
];

export const certifications = [
  { name: "Cisco Cybersecurity Essentials", status: "In Progress" },
  { name: "ZRA Hackathon Grand Finale", status: "2025" },
];

export const languages = [
  "English (Fluent)",
  "Bemba (Native)",
  "Nyanja (Proficient)",
  "Kaonde (Basic)",
];