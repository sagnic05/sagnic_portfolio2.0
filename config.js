// Edit this file to update content. Nothing here is invented: only details from your brief and existing portfolio.
const REMOTE = "https://sagnic05.github.io/sagnic-portfolio/"; // fallback host for your original assets
window.CONFIG = {
  user: "sagnic05",
  email: "bhattacharyya.sagnic@gmail.com",
  linkedin: "https://linkedin.com/in/sagnic-bhattacharyya",
  github: "https://github.com/sagnic05",
  resume: "assets/resume/Sagnic_Bhattacharyya_Resume.pdf",
  // Repos shown in the featured section are hidden from the archive
  featured: ["c", "multi-break-os", "campus-companion", "career-os", "cn-visual-lab"],
  projects: [
    { title: "Campus Companion", cat: "Web apps", layout: "browser", img: "campus_companion.png", repo: "https://github.com/sagnic05/campus-companion", live: "https://campus-companion-tawny-five.vercel.app/",
      text: "A digital assistant for university life: interactive campus navigation, schedule tracking and centralized resource management.",
      tech: ["React.js", "Vite", "Supabase", "Capacitor"] },
    { title: "Developer Career OS", cat: "Web apps", layout: "wide", img: "developer_career_os.png", repo: "https://github.com/sagnic05/CAREER-OS", live: "https://career-os-sable.vercel.app/",
      text: "A workspace for developers that tracks project timelines, skill progression and job applications in one dashboard.",
      tech: ["React.js", "Tailwind CSS", "Node.js"] },
    { title: "CN Visual Lab", cat: "Web apps", layout: "split", feats: ["Roadmap and visual explorer","Subnetting lab, topology builder, protocol simulator","Packet flow simulator","Progress dashboard and viva questions"], img: "", repo: "https://github.com/sagnic05/CN-VISUAL-LAB", live: "https://sagnic05.github.io/CN-VISUAL-LAB/",
      text: "A browser-based learning platform for Computer Networks: a roadmap and visual explorer, practice labs (subnetting, topology builder, protocol simulator), a packet flow simulator, viva questions and a progress dashboard.",
      tech: ["HTML5", "CSS3", "JavaScript"] },
    { title: "BrainOS", cat: "Web apps", layout: "browser", img: "", repo: "https://github.com/sagnic05/brain_os", live: "https://sagnic05.github.io/brain_os/",
      text: "A web-based operating system built entirely with React that simulates a desktop in the browser: boot sequence, lock screen, draggable windows, taskbar and a suite of integrated apps.",
      feats: ["Spotify search and playback, YouTube player, WebSurfer browser", "Camera and gallery saved to localStorage", "Solitaire, Calculator, Notepad, Terminal"],
      tech: ["React.js", "Spotify Web API", "WebRTC", "localStorage"] },
    { title: "C-Break OS", cat: "Operating systems", layout: "split", img: "image_05164b.png", repo: "https://github.com/sagnic05/c", live: "https://sagnic05.github.io/c/",
      text: "A gamified learning platform for C programming with survival-based mechanics and modular training sessions that simulate an operating system interface.",
      tech: ["C", "Web Technologies", "Gamification"] },
    { title: "Multi-Break OS", cat: "Operating systems", layout: "wide", img: "image_0512a9.png", repo: "https://github.com/sagnic05/multi-break-os", live: "https://sagnic05.github.io/multi-break-os/",
      text: "An iteration of C-Break OS that expands the system architecture with multi-tasking capabilities.",
      tech: ["C++", "Concurrency", "Architecture"] }
  ],
  skills: {
    Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
    Programming: ["Java", "Kotlin", "C", "C++", "Python"],
    Backend: ["Node.js", "Spring Boot", "REST APIs"],
    Database: ["SQL", "Firebase", "Supabase"],
    Tools: ["Git", "GitHub", "VS Code"]
  },
  leetcode: { user: "Sagnic05", url: "https://leetcode.com/u/Sagnic05/" },
  experience: [
    { org: "InAmigos Foundation", role: "AI Web Development Intern", period: "28 Jul – 10 Aug 2026",
      kind: "Certificate of Internship", doc: "assets/images/certs/inamigos-internship.jpg", docAlt: "InAmigos Foundation certificate of internship",
      meta: [["Certificate date", "14 September 2026"]], text: "AI web development internship at InAmigos Foundation." },
    { org: "Brihaspathi Technologies Limited", role: "Projects Department Intern", period: "24 Sep – 23 Oct 2026", kind: "Internship experience letter", doc: "assets/images/certs/brihaspathi-internship.jpg", docAlt: "Brihaspathi Technologies Limited internship letter",
      meta: [["Department", "Projects Department"], ["Project", "West Bengal by Elections"]],
      chips: ["Operational activities", "Sales support", "Backend coordination", "Project execution"] }
  ],
  credentials: [
    { name: "Fortinet Certified Associate in Cybersecurity", org: "Fortinet", date: "Achieved 28 February 2024" },
    { name: "Fortinet Certified Fundamentals in Cybersecurity", org: "Fortinet", date: "Achieved 28 February 2024" }
  ],
  sihPhoto: "assets/images/sih.jpg" // add your real SIH event photo with this name; a placeholder shows until it exists
};
