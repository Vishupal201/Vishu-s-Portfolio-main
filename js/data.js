/* =====================================================================
   EDIT EVERYTHING HERE. This is the only file you need to change.
   - Photo:    replace images/profile.jpg
   - Resume:   replace resume.pdf
   - Project pictures: put files in images/ and change the "image" path
   After editing, just refresh the browser.
   ===================================================================== */
const DATA = {
  name: "Vishu Pal",
  logo: "V.",
  role: "Full Stack Developer",
  location: "Noida, India",
  email: "vishup817@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishu-pal-a11567200/",
  github: "https://github.com/Vishupal201",
  resume: "resume.pdf",
  profileImage: "images/profile.jpg",

  hero: {
    greeting: "Hello, I'm Vishu.",
    headline: "Building Digital Experiences Through Code.",
    description: "I'm a passionate developer who loves creating modern, responsive and user-friendly web applications.",
    tags: [ "React.js", "Node.js","Express.js", "Generative AI"]
  },

  about: {
    title: "Full-stack developer with a Generative AI edge.",
    paragraphs: [
      "I'm a B.Tech graduate in Computer Science specializing in full-stack development with Generative AI integration.",
      "I build production-ready applications with real-time AI features, secure authentication and cloud deployment, using Java, React.js, Node.js and MongoDB.",
      "I'm comfortable across the stack: from Spring Boot and REST APIs to responsive React interfaces, and from Docker and CI/CD to shipping on Vercel and Railway."
    ]
  },

  skills: [
    { category: "Languages", icon: "code", items: ["C++", "JavaScript", "Python (fundamentals)", "C"] },
    { category: "Frontend", icon: "layout", items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Framer Motion"] },
    { category: "Backend", icon: "server", items: [, "Microservices", "Hibernate", "Node.js", "Express.js", "REST APIs", "JWT Auth", "RBAC", "Apache Kafka"] },
    { category: "Database", icon: "db", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
    { category: "Generative AI", icon: "ai", items: ["LLMs", "AI API Integration", "Groq Cloud", "ClipDrop"] },
    { category: "Tools & DevOps", icon: "tool", items: ["Git", "GitHub", "Docker", "Kubernetes", "GitHub Actions (CI/CD)", "Vercel", "Render", "Railway", "Postman", "VS Code"] }
  ],
  certifications: ["Artificial Intelligence using Python (Infosys Springboard)", "Frontend Web Development using React (ABESIT)"],

  // Leave experience = [] to show "learningJourney" instead.
  experience: [
    {
      position: "Web Developer Intern", company: "Zidio Development", start: "Aug 2025", end: "Oct 2025",
      description: [
        "Developed and maintained web applications using JavaScript technologies, building responsive user interfaces and reliable backend services with distributed teams in an agile workflow.",
        "Built and integrated REST APIs using Node.js and Express.js, connecting React.js frontends with MongoDB-backed backend services.",
        "Used Git and GitHub for version control and followed agile practices, including code reviews and sprint-based delivery."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Git"]
    }
  ],
  learningJourney: [],

  education: [
    { degree: "Bachelor of Technology in Computer Science and Engineering", institution: "ABES Institute of Technology (AKTU), Ghaziabad", start: "", end: "Aug 2026", description: "" },
    { degree: "Class 12th (CBSE)", institution: "Dehradun  Public School, Muzaffarnagar", start: "Apr 2021", end: "May 2022", description: "" },
    { degree: "Class 10th (CBSE)", institution: "Dehradun  Public School, Muzaffarnagar", start: "Mar 2019", end: "Jun 2020", description: "" }
  ],

  // image: path in images/ (swap the SVG covers for real screenshots, e.g. "images/medical.png")
  // live: put your deployed link, or leave "" to show "Demo coming soon"
  projects: [
    { title: "AI-Powered Medical Passport", image: "images/medical.jpg",
      description: "Full-stack medical passport for secure digital storage and retrieval of patient records, with JWT authentication and role-based workflows for doctors and patients.",
      tech: ["React.js", "Node.js", "Express.js", "JWT", "Vercel", "Railway"], live: "", repo: "https://github.com/Vishupal201/AI-Powered-Medical-Passport" },
    { title: "FitVoice AI – Voice & Video Gym Coach", image: "images/gym.jpg",
      description: "Real-time AI gym coach with an LLM-powered voice engine for personalised coaching and a live video interface with pose overlays.",
      tech: ["Python", "Machine Learning", "LLM", "Streamlit"], live: "", repo: "https://github.com/Vishupal201/RealTime-Voice-Video-AI-Gym-Coach-main" },
    { title: "WheelShare – Car Rental", image: "images/car.jpg",
      description: "Car rental management system to browse vehicles, book rentals and manage returns, with automated pricing and rental history.",
      tech: ["Java", "Spring Boot", "Spring MVC", "MySQL", "Thymeleaf", "Bootstrap 5"], live: "", repo: "https://github.com/Vishupal201/WHEELSHARE-__CAR_RENTAL" },
    { title: "PlayStation Clone", image: "images/playstation.jpg",
      description: "Responsive front-end clone of the PlayStation website, focused on layout, styling and interaction.",
      tech: ["HTML", "CSS", "JavaScript"], live: "", repo: "https://github.com/Vishupal201/Playstation--Clone-" },
    { title: "Grow", image: "images/grow.jpg",
      description: "A web application built to help users track and grow their progress.",
      tech: ["JavaScript", "Web App"], live: "", repo: "https://github.com/Vishupal201/Grow" },
    { title: "Weather Status App", image: "images/weather.jpg",
      description: "Weather app that shows current conditions for a searched city using a weather API.",
      tech: ["JavaScript", "REST API"], live: "", repo: "https://github.com/Vishupal201/Weather-status-app" },
    { title: "App Literacy", image: "images/applit.jpg",
      description: "A learning-focused app that promotes literacy through simple, accessible lessons.",
      tech: ["JavaScript"], live: "", repo: "https://github.com/Vishupal201/app_literacy" }
  ],

  footer: { madeWith: "Made with ♥ by Vishu", copyright: "© 2026 Vishu. All Rights Reserved.", sayHello: "Say Hello" }
};
