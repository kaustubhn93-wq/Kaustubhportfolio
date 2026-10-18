/**
 * ─────────────────────────────────────────────────────────────
 *  Edit this file to personalize your portfolio.
 *  Every piece of text on the site comes from here.
 * ─────────────────────────────────────────────────────────────
 */
import type {
  About,
  Education,
  Experience,
  NavItem,
  Project,
  SiteConfig,
  SkillGroup,
  Stat,
} from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "Kaustubh Narkhede",
  firstName: "Kaustubh",
  initials: "KN",
  role: "Full-Stack Software Developer",
  rotatingRoles: [
    "Full-Stack Developer",
    "ERP Systems Builder",
    ".NET Core & Node.js Developer",
    "Next.js & AngularJS Developer",
  ],
  tagline:
    "I build scalable ERP systems and web applications with .NET Core, Node.js, SQL Server, AngularJS and Next.js, from requirement gathering to live production.",
  description:
    "Kaustubh Narkhede is a Software Developer with 2.5+ years of full-stack experience building scalable ERP systems and web applications using .NET Core, Node.js, SQL Server, JavaScript, AngularJS and Next.js.",
  location: "Kalyan, Maharashtra, India",
  email: "kauatubhnarkhede1111@gmail.com",
  phone: "+91 97534 24486",
  // Replace with your deployed domain.
  url: "https://your-domain.com",
  resumeUrl: "/Kaustubh_Narkhede_Resume.pdf",
  avatar: "/kaustubh-narkhede.jpg",
  availableForWork: true,
  copyrightYear: 2026,
  socials: [
    { platform: "email", label: "Email", href: "mailto:kauatubhnarkhede1111@gmail.com" },
    { platform: "phone", label: "Call", href: "tel:+919753424486" },
  ],
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const stats: Stat[] = [
  { value: "2.5+", label: "Years of full-stack experience" },
  { value: "4", label: "Industry sectors served" },
  { value: "16", label: "Modules in the TMC banking app" },
  { value: "3", label: "Payment gateways integrated" },
];

export const about: About = {
  heading: "Turning business challenges into reliable software",
  paragraphs: [
    "I'm a motivated, results-oriented Software Developer with over 2.5 years of experience in full-stack development. I build scalable ERP systems and web applications using .NET Core, Node.js, SQL, JavaScript, jQuery, AngularJS and Next.js.",
    "I manage the full software development lifecycle, from requirement analysis and database design to coding, testing, deployment and ongoing maintenance. I enjoy solving business challenges through technology.",
    "I'm looking to contribute to innovative, growth-oriented projects in a dynamic, collaborative environment.",
  ],
  highlights: [
    {
      icon: "layers",
      title: "End-to-end ownership",
      description: "Every SDLC phase, from requirements to deployment and maintenance.",
    },
    {
      icon: "briefcase",
      title: "ERP expertise",
      description: "Systems for the education, HR, banking and social networking sectors.",
    },
    {
      icon: "plug",
      title: "Secure integrations",
      description: "Payment gateways, WhatsApp API, SMS, email and real-time notifications.",
    },
    {
      icon: "bank",
      title: "Solo delivery",
      description: "Sole developer on the Bank Management System for Tata Memorial Centre.",
    },
  ],
  strengths: [
    "Fast Learner & Adaptable",
    "Strong Analytical Thinking",
    "Effective Communication & Teamwork",
    "Attention to Detail",
    "Eagerness to Learn and Grow in Fast-Paced Environments",
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
    { name: "Marathi", level: "Proficient" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming & Frameworks",
    icon: "code",
    gradient: "from-violet-500 to-fuchsia-500",
    skills: [
      "JavaScript",
      "C#",
      ".NET Core",
      "Node.js",
      "Next.js",
      "Angular",
      "AngularJS",
      "jQuery",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Databases",
    icon: "database",
    gradient: "from-sky-500 to-cyan-400",
    skills: [
      "Microsoft SQL Server",
      "SQL Database Design",
      "Query Optimization",
      "Stored Procedures",
      "Crystal Reports",
    ],
  },
  {
    title: "APIs & Integrations",
    icon: "plug",
    gradient: "from-orange-500 to-amber-400",
    skills: [
      "RESTful APIs",
      "Real-time Messaging",
      "Payment Gateway Integration",
      "WhatsApp API",
      "SMS & Email Services",
      "Role-Based Access Control",
    ],
  },
  {
    title: "AI Tools",
    icon: "sparkles",
    gradient: "from-pink-500 to-rose-400",
    skills: ["Claude AI"],
    note: "AI-assisted development, code generation and debugging.",
  },
  {
    title: "Tools & IDEs",
    icon: "wrench",
    gradient: "from-emerald-500 to-teal-400",
    skills: ["Visual Studio", "Visual Studio Code", "SQL Server Management Studio"],
  },
  {
    title: "Development Strengths",
    icon: "layers",
    gradient: "from-indigo-500 to-violet-400",
    skills: [
      "Full-Stack Application Development",
      "Modular & Reusable Code Design",
      "Cross-functional Team Collaboration",
      "End-to-End System Implementation",
    ],
  },
];

/** Technologies scrolled in the Skills marquee. */
export const marqueeSkills = [
  ".NET Core",
  "C#",
  "Node.js",
  "Next.js",
  "Angular",
  "AngularJS",
  "JavaScript",
  "jQuery",
  "SQL Server",
  "Crystal Reports",
  "RESTful APIs",
  "WhatsApp API",
  "Claude AI",
  "HTML",
  "CSS",
];

export const experiences: Experience[] = [
  {
    company: "Abuzz Webtech Pvt. Ltd.",
    role: "Software Developer",
    period: "May 2024 — Present",
    location: "Kalyan, Maharashtra",
    summary: "ERP systems and web applications",
    achievements: [
      "Developed and maintained ERP systems for the education, HR, banking and social networking sectors, handling the full cycle from requirement gathering to deployment and performance optimization.",
      "Built full-stack applications using .NET Core, Node.js, Next.js, Angular, AngularJS, C#, JavaScript, jQuery, HTML, CSS and SQL Server, delivering dynamic, real-time websites running in live production.",
      "Integrated payment gateways (AblePay, NTT Data, M-Pesa for Kenya eCommerce projects), WhatsApp API, SMS and email services to support secure transactions and user communication.",
      "Implemented secure payment processing, messaging systems, real-time notifications and role-based access control, ensuring scalable and reliable applications.",
      "Designed and optimized SQL Server databases, including stored procedures, queries and Crystal Reports, for fast and accurate data handling.",
      "Worked as sole developer on key client projects such as the Bank Management System for Tata Memorial Centre, managing database design, development and server deployment independently.",
      "Used AI tools like Claude AI to speed up development and debugging and to improve code quality.",
      "Participated in all SDLC phases, including requirement analysis, design, coding, testing, deployment and ongoing maintenance.",
    ],
    tech: [
      ".NET Core",
      "C#",
      "Node.js",
      "Next.js",
      "Angular",
      "AngularJS",
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "SQL Server",
      "Crystal Reports",
    ],
    integrations: ["AblePay", "NTT Data", "M-Pesa", "WhatsApp API", "SMS", "Email"],
  },
];

export const education: Education[] = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Bhabha University",
    location: "Bhopal",
    period: "Jun 2022 — Apr 2024",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    school: "The Bhopal School of Social Sciences",
    location: "Bhopal",
    period: "Jun 2019 — Apr 2022",
  },
];

export const projects: Project[] = [
  {
    slug: "bank-management-system",
    title: "Bank Management System",
    summary:
      "A full-stack banking web application for Tata Memorial Centre, built and deployed single-handedly.",
    description: [
      "A full-stack Bank Management Web Application developed and deployed for Tata Memorial Centre (TMC), using Node.js and SQL Server on the backend with a dynamic frontend built with AngularJS, jQuery and JavaScript.",
      "As the sole developer, I handled everything from SQL database design to the complex client-side architecture in AngularJS and the final server deployment.",
      "The application is actively used by internal users to manage financial operations efficiently.",
    ],
    category: "Banking",
    icon: "bank",
    client: "Tata Memorial Centre (TMC)",
    role: "Sole Developer",
    featured: true,
    tags: ["Node.js", "SQL Server", "AngularJS", "jQuery", "JavaScript"],
    gradient: "from-violet-600 via-fuchsia-500 to-orange-400",
    art: "bank",
    highlights: [
      "Sole developer: database design, development and server deployment",
      "Role-based access control for multiple users with different permissions",
      "Actively used by internal users for managing financial operations",
    ],
    modules: [
      "Account Section",
      "Member Management",
      "Savings Section",
      "Fixed Deposit (FD)",
      "Recurring Deposit (RD)",
      "Loan Section",
      "Loan Recovery",
      "Loan Reports",
      "Daily Transactions",
      "Accounting Module",
      "Auto Transfer Module",
      "Year End Process",
      "Payroll Integration",
      "Reports Module",
      "User & Security",
      "Master Module",
    ],
  },
  {
    slug: "matrimony-website",
    title: "Matrimony Website",
    summary:
      "A complete matrimony platform with profile search, messaging, membership payments and an admin panel.",
    description: [
      "A complete matrimony platform designed and developed as a solo project using AngularJS.",
      "It features user registration, advanced profile search, a messaging system, membership payment integration, an admin panel and WhatsApp contact integration, all behind a fully dynamic, user-friendly interface that makes profile management efficient.",
    ],
    category: "Web App",
    icon: "heart",
    role: "Solo Project",
    tags: ["AngularJS", "Payment Integration", "WhatsApp API"],
    gradient: "from-pink-500 via-rose-500 to-orange-400",
    art: "matrimony",
    highlights: [
      "User registration and advanced profile search",
      "Messaging system and WhatsApp contact integration",
      "Membership payment integration",
      "Admin panel for efficient profile management",
    ],
  },
  {
    slug: "cable-drawing-system",
    title: "Cable Drawing System",
    summary:
      "A Next.js web app for a cable company that generates cable drawings automatically from customer requirements.",
    description: [
      "A web application built with Next.js for a cable company. It automatically generates cable drawings from the customer's requirements.",
    ],
    category: "Web App",
    icon: "cable",
    tags: ["Next.js"],
    gradient: "from-cyan-500 via-sky-500 to-indigo-500",
    art: "cable",
    highlights: ["Automatic cable drawing generation from customer requirements"],
  },
  {
    slug: "school-college-erp",
    title: "School & College ERP System",
    summary:
      "ERP modules for student and staff data, academic tracking, attendance, exams, admissions and reporting.",
    description: [
      "An ERP system for schools and colleges. I developed modules covering student and staff data, academic tracking, attendance, exams, admissions and reporting.",
    ],
    category: "ERP",
    icon: "school",
    tags: ["ERP", "Education"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    art: "school",
    highlights: [
      "Student and staff data management",
      "Academic tracking and attendance",
      "Exams and admissions",
      "Reporting",
    ],
  },
  {
    slug: "hrms-payroll",
    title: "HRMS & Payroll Management",
    summary:
      "Automated employee data management, including salary computation, attendance and performance tracking.",
    description: [
      "An HRMS and payroll system that automates employee data management, including salary computation, attendance and performance tracking.",
    ],
    category: "ERP",
    icon: "users",
    tags: ["ERP", "HR", "Payroll"],
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    art: "hrms",
    highlights: ["Automated salary computation", "Attendance tracking", "Performance tracking"],
  },
  {
    slug: "abuzz-marketing-admin-panel",
    title: "Abuzz Marketing Admin Panel",
    summary: "An admin panel with reusable master pages and full CRUD operations.",
    description: [
      "An admin panel for Abuzz Marketing, built with .NET Core and SQL Server, featuring reusable master pages and full CRUD operations.",
    ],
    category: "Admin Panel",
    icon: "layout",
    tags: [".NET Core", "SQL Server"],
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
    art: "admin",
    highlights: ["Reusable master pages", "Full CRUD operations"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
