export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface CredentialItem {
  title: string;
  score: string;
  date: string;
  detail: string;
}

export interface FeaturedSubproject {
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  position: string;
  employmentType?: string;
  organization?: string;
  period: string;
  summary: string;
  responsibilities: string[];
  featuredSubproject?: FeaturedSubproject;
  tags: string[];
  variant?: "primary" | "earlier";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: "chart" | "message" | "sparkles" | "film" | "globe";
  items: Array<{
    name: string;
    detail?: string;
  }>;
}

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  tags: string[];
  href?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const portfolioData = {
  identity: {
    name: "Hoàng Đức Chí",
    monogram: "HC",
    portfolioLabel: "PERSONAL PORTFOLIO • 2026",
    headline: "Exploring Business, Economics & Data.",
    heroDescription:
      "I'm an International Economics student at Foreign Trade University, interested in international business and market research. I enjoy combining analytical thinking, data-driven exploration, and hands-on organizational experience to understand how businesses and people create value.",
    interests: [
      "International Business",
      "Market Research",
      "Data Analysis",
    ],
    location: "Hanoi, Vietnam",
    institutionShort: "Foreign Trade University",
    // Set to `${basePath}/hoang-duc-chi-cv.pdf` when a real PDF exists in /public, or null to hide.
    cvPath: `${basePath}/hoang-duc-chi-cv.pdf` as string | null,
    cvDownloadName: "Hoang-Duc-Chi-CV.pdf",
  },

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "education", label: "Education", href: "#education" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  about: {
    sectionNumber: "01 / ABOUT",
    heading: "A curious mind with an analytical approach.",
    paragraphs: [
      "I am a first-year student at Foreign Trade University with strong English proficiency and a solid academic record. My primary academic and career interests center on international business and market research, supported by foundational data analysis skills in Stata, Excel, and Python.",
      "Alongside coursework, I apply an organized, receptive mindset in practical roles across academic administration, student training, and event coordination. Working across faculty, peers, and student organizations has strengthened my ability to communicate clearly and adapt quickly in dynamic, international environments.",
    ],
    profilePanel: [
      { label: "LOCATION", value: "Hanoi, Vietnam" },
      { label: "UNIVERSITY", value: "Foreign Trade University" },
      { label: "FIELD OF STUDY", value: "International Economics" },
      { label: "PROGRAM", value: "High-Quality Program" },
      { label: "CURRENT STATUS", value: "Undergraduate Student" },
    ] satisfies ProfileFact[],
  },

  education: {
    sectionNumber: "02 / EDUCATION",
    heading: "Academic Foundation",
    institution: "Foreign Trade University (FTU), Hanoi",
    degree: "Bachelor of International Economics",
    program: "High-Quality Program",
    period: "September 2025 – Present",
    gpaPrimary: "4.0 / 4.0",
    gpaSecondary: "8.96 / 10",
    focusNote:
      "Building a rigorous foundation in international economics, quantitative methods, and English-medium academic inquiry.",
    credentials: [
      {
        title: "IELTS Academic",
        score: "8.0",
        date: "August 2023",
        detail: "Overall band score demonstrating strong written and verbal English proficiency.",
      },
      {
        title: "SAT Reasoning",
        score: "1490",
        date: "August 2024",
        detail: "Standardized academic assessment across quantitative and evidence-based reading.",
      },
    ] satisfies CredentialItem[],
  },

  experience: {
    sectionNumber: "03 / EXPERIENCE",
    heading: "Where I Turn Ideas Into Action.",
    items: [
      {
        id: "ibc-ftu",
        position: "Human Resources Specialist",
        employmentType: "Part-time",
        organization: "International Business Club – IBC FTU",
        period: "November 2025 – Present",
        summary:
          "Supporting internal capability building, club operations, and large-scale student competition logistics within FTU's International Business Club.",
        responsibilities: [
          "Designed and delivered training sessions for club members.",
          "Managed internal activities, including preparing materials and tracking attendance.",
          "Assisted in organizing INTERCHAIN 2026, a logistics competition with 300+ participants and 15,000+ social media followers.",
        ],
        featuredSubproject: {
          title: "INTERCHAIN 2026",
          description:
            "Contributed to the organization of a logistics competition involving more than 300 participants and a social media presence of over 15,000 followers.",
        },
        tags: [
          "Human Resources",
          "Training",
          "Event Coordination",
          "Internal Operations",
        ],
        variant: "primary",
      },
      {
        id: "seib-training",
        position: "Training Department Collaborator",
        employmentType: "Part-time",
        organization: "School of Economics and International Business",
        period: "October 2025 – Present",
        summary:
          "Combining day-to-day academic operations with structured stakeholder communication between faculty members and students.",
        responsibilities: [
          "Managed student records, course schedules, and academic programs for over 50 students.",
          "Organized workshops and scientific seminars with more than 300 participants.",
          "Maintained effective communication between faculty members and students.",
        ],
        tags: [
          "Academic Administration",
          "Coordination",
          "Communication",
          "Operations",
        ],
        variant: "primary",
      },
      {
        id: "ielts-tutor",
        position: "Private IELTS Tutor",
        employmentType: "Independent Instruction",
        period: "June 2024 – June 2025",
        summary:
          "Tailored one-on-one English language instruction focused on clarity, structured study habits, and measurable learner progress.",
        responsibilities: [
          "Delivered IELTS lessons across four skills, adapted to individual student needs.",
          "Improved student engagement and learning outcomes through structured teaching methods.",
          "Developed strong presentation skills through frequent instruction.",
        ],
        tags: ["Teaching", "Communication", "Presentation", "English"],
        variant: "earlier",
      },
    ] satisfies ExperienceItem[],
  },

  // Extensible project showcase: stays hidden while empty; no fabricated projects.
  projects: [] as ProjectItem[],

  skills: {
    sectionNumber: "04 / SKILLS",
    heading: "A Practical Toolkit for Learning and Execution.",
    categories: [
      {
        id: "data-tools",
        title: "Data Analysis & Technical Tools",
        subtitle: "Foundational quantitative and spreadsheet workflows",
        iconKey: "chart",
        items: [
          { name: "Stata" },
          { name: "Microsoft Excel" },
          { name: "Python" },
        ],
      },
      {
        id: "communication",
        title: "Communication & Professional Skills",
        subtitle: "Academic discourse, coordination, and execution",
        iconKey: "message",
        items: [
          { name: "Written and verbal communication in English" },
          { name: "Presentation" },
          { name: "Academic writing" },
          { name: "Task management" },
          { name: "Time management" },
        ],
      },
      {
        id: "productivity",
        title: "Productivity & AI Tools",
        subtitle: "Research synthesis and structured study assistance",
        iconKey: "sparkles",
        items: [
          { name: "NotebookLM" },
          { name: "Claude" },
          { name: "Google Gemini" },
        ],
      },
      {
        id: "creative",
        title: "Creative Tools",
        subtitle: "Visual communication and post-production",
        iconKey: "film",
        items: [
          { name: "Final Cut Pro" },
          { name: "Video editing" },
        ],
      },
      {
        id: "languages",
        title: "Languages",
        subtitle: "Multilingual communication profile",
        iconKey: "globe",
        items: [
          { name: "Vietnamese", detail: "Native" },
          { name: "English", detail: "IELTS 8.0 (August 2023)" },
          { name: "Mandarin", detail: "Basic" },
        ],
      },
    ] satisfies SkillCategory[],
  },

  highlights: {
    sectionNumber: "05 / HIGHLIGHTS",
    heading: "Some Numbers Behind the Journey.",
    subtitle:
      "Verified academic credentials alongside organizational events and operations I contributed to.",
    metrics: [
      {
        id: "gpa",
        value: "4.0 / 4.0",
        label: "Academic GPA",
        context: "Equivalent to 8.96/10 in FTU's High-Quality International Economics program.",
      },
      {
        id: "ielts",
        value: "8.0",
        label: "IELTS Overall Score",
        context: "Earned in August 2023, supporting English-medium study and tutoring.",
      },
      {
        id: "sat",
        value: "1490",
        label: "SAT Score",
        context: "Earned in August 2024.",
      },
      {
        id: "interchain-participants",
        value: "300+",
        label: "Participants in INTERCHAIN 2026",
        context: "Logistics competition I assisted in organizing with IBC FTU.",
      },
      {
        id: "interchain-followers",
        value: "15,000+",
        label: "Social media followers associated with INTERCHAIN 2026",
        context: "Combined campaign audience of the IBC FTU competition I supported.",
      },
      {
        id: "students-supported",
        value: "50+",
        label: "Students supported through academic administration",
        context: "Student records, course schedules, and programs managed as Training Collaborator.",
      },
      {
        id: "seminars-participants",
        value: "300+",
        label: "Participants across workshops and scientific seminars organized",
        context: "Academic events coordinated with the School of Economics and International Business.",
      },
    ] satisfies HighlightMetric[],
  },

  contact: {
    sectionNumber: "06 / CONTACT",
    heading: "Let's Connect.",
    description:
      "Whether it's an opportunity to collaborate, an interesting conversation, or a new professional connection, I'd be glad to hear from you.",
    email: "chieduvn@gmail.com",
    phoneDisplay: "+84 769 218 795",
    phoneHref: "tel:+84769218795",
    location: "Hanoi, Vietnam",
    linkedinUrl: "https://www.linkedin.com/in/chihoangduc/",
    linkedinHandle: "linkedin.com/in/chihoangduc",
  },
};
