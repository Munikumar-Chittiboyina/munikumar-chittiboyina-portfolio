// ============================================================
// portfolioData.js — Central content file for Munikumar Chittiboyina's portfolio
// This file controls all text, links, and structured lists across the site.
// ============================================================

export const personalInfo = {
  name: "Munikumar Chittiboyina",
  firstName: "Munikumar Chittiboyina",
  brandName: "Munikumar Chittiboyina", // shown in the preloader, navbar, and footer
  title: "Java Full Stack Developer",
  location: "Bengaluru, India",
  phone: "9390793269",
  emails: {
    primary: "chittiboyinamunikumar978@gmail.com",
    secondary: "",
  },
  summary:
    "Java Full Stack Developer with hands-on experience in building web applications using Java, Spring Boot, React.js, and MySQL.",
  resumeUrl: "/Kumar32.pdf", // place Kumar32.pdf inside /public
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/Munikumar-Chittiboyina",
  linkedin: "https://www.linkedin.com/in/muni-kumar-chittiboyina",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Munikumar Chittiboyina",
  titleHighlight: "Java Full Stack Developer",
  subtitle:
    "Hi, I'm Munikumar Chittiboyina, an aspiring Java Full Stack Developer. I have completed my B.Tech in Computer Science and Engineering from Siddartha Educational Academy Group of Institutions. I have successfully completed my placement training at TAP Academy, where I enhanced my technical skills in Java, Spring Boot, SQL, HTML, CSS, JavaScript, and React. I enjoy developing real-world applications, solving programming challenges, and continuously improving my coding skills. My goal is to become a skilled software developer, contribute to innovative projects, and build efficient, scalable, and user-friendly applications. I'm always eager to learn, grow, and take on new challenges in the software industry.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:chittiboyinamunikumar978@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Kumar32.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is rendered safely from this trusted local data file.
  bio: `Hi, I'm <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Munikumar Chittiboyina</span>, an aspiring Java Full Stack Developer. I have completed my B.Tech in Computer Science and Engineering from Siddartha Educational Academy Group of Institutions. I have successfully completed my placement training at TAP Academy, where I enhanced my technical skills in Java, Spring Boot, SQL, HTML, CSS, JavaScript, and React. I enjoy developing real-world applications, solving programming challenges, and continuously improving my coding skills. My goal is to become a skilled software developer, contribute to innovative projects, and build efficient, scalable, and user-friendly applications. I'm always eager to learn, grow, and take on new challenges in the software industry.`,
  techStack: ["Java", "Spring Boot", "React.js", "Hibernate", "MySQL"],
};

export const introVideo = {
  badge: "Introduction",
  heading: "Meet Me – My Introduction",
  description:
    "Hi, I'm Munikumar Chittiboyina, a Java Full Stack Developer focused on building reliable web applications with Java, Spring Boot, React.js, and MySQL.",
  videoUrl: "/intro.mp4",
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description:
    "From understanding requirements to testing and deployment, I build responsive full-stack web applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I understand the project requirements, research suitable technologies, and plan the portfolio structure.",
    },
    {
      number: "02",
      title: "Design",
      text: "I create a clean, modern, and responsive design that highlights my skills and projects.",
    },
    {
      number: "03",
      title: "Develop",
      text: "I build the portfolio using React.js, JavaScript, HTML, and CSS with reusable components.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "I test the website, fix issues, and prepare it for deployment so recruiters can easily view my work.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming & Core Java",
      skills: [
        { name: "Java" },
        { name: "OOP" },
        { name: "Collections" },
        { name: "Exception Handling" },
      ],
    },
    {
      title: "Frontend & CMS",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "React.js" },
        { name: "WordPress & WooCommerce" },
      ],
    },
    {
      title: "Backend & ORM",
      skills: [
        { name: "Spring Boot" },
        { name: "Servlets" },
        { name: "Hibernate" },
        { name: "JDBC" },
      ],
    },
    {
      title: "Databases & Tools",
      skills: [
        { name: "MySQL" },
        { name: "Git" },
        { name: "GitHub" },
      ],
    },
  ],
};

export const leadershipList = [
  {
    title: "TAI Platform — Coding Practice",
    description:
      "Solved 500+ coding problems on the TAI Platform at Tap Academy while actively practicing Java programming and building full-stack projects.",
    role: "Active Problem Solver",
    badge: "500+ Problems",
  },
  {
    title: "NPTEL Certifications",
    description:
      "Completed NPTEL certifications in Cloud Computing and Software Testing to strengthen core software engineering and quality assurance skills.",
    role: "Certified Learner",
    badge: "NPTEL",
  },
];

export const internshipsList = [
  {
    organization: "Tap Academy",
    role: "Java Full Stack Developer Intern",
    duration: "January 2026 - August 2026",
    skills: [
      "Full-stack web application development",
      "Backend development with Spring Boot and Hibernate",
      "Database integration with MySQL",
    ],
    tech: ["Java", "Spring Boot", "Hibernate", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    organization: "InternPe",
    role: "Java Programming Intern",
    duration: "June 2024",
    skills: [
      "Java programming using OOP principles",
      "Debugging and fixing code issues",
      "Improving overall code quality",
    ],
    tech: ["Java", "OOP"],
  },
];

export const softSkillsList = [
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Work smoothly with peers during training and project builds to share ideas and deliver features on time.",
  },
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Break complex coding and backend logic challenges into structured, testable Java solutions.",
  },
  {
    name: "Analytical Thinking",
    icon: "📈",
    desc: "Analyze application workflows, database schemas, and bugs systematically to identify root causes.",
  },
  {
    name: "Adaptability",
    icon: "⚡",
    desc: "Quickly learn new frameworks and tools across Java backend, React frontend, and WordPress projects.",
  },
];

export const projects = [
  {
    id: "food-delivery-application",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Food Delivery Application",
    description:
      "Developed a food delivery web application with user, cart, and order functionalities backed by relational database persistence.",
    techTags: ["Java", "Servlets", "JDBC", "MySQL", "HTML", "CSS"],
    links: {
      github: "https://github.com/Munikumar-Chittiboyina",
      demo: "",
    },
    isFlagship: true,
  },
  {
    id: "ecommerce-website",
    number: "02",
    badge: null,
    title: "E-Commerce Website",
    description:
      "Built an e-commerce application with product catalog, shopping cart, and checkout functionalities using Spring Boot and Hibernate.",
    techTags: ["Java", "Spring Boot", "Hibernate", "MySQL", "HTML", "CSS", "JavaScript"],
    links: {
      github: "",
      demo: "",
    },
    isFlagship: false,
  },
  {
    id: "ilu-lamps-ecommerce",
    number: "03",
    badge: null,
    title: "ILU Lamps E-Commerce Website",
    description:
      "Created an online store for personalized 3D-printed gifts featuring customized product pages and WooCommerce checkout.",
    techTags: ["WordPress", "WooCommerce", "Elementor", "HTML", "CSS"],
    links: {
      github: "",
      demo: "https://ilulamps.com",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    { name: "Cloud Computing", issuer: "NPTEL", icon: "☁️" },
    { name: "Software Testing", issuer: "NPTEL", icon: "🧪" },
  ],
  viewAllUrl: "https://www.linkedin.com/in/muni-kumar-chittiboyina",
};

export const education = {
  degree: "B.Tech Computer Science and Engineering (CSE)",
  institution: "Siddartha Educational Academy Group of Institutions",
  cgpa: "2022 - 2026",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Java Full Stack Developer | Building Real-World Web Applications",
    "Passionate About Coding | Focused on Continuous Learning",
    "Let's Connect and Build Something Great",
  ],
  credential: "B.Tech CSE · 2022–2026",
  copyright: `© ${new Date().getFullYear()} Munikumar Chittiboyina | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
