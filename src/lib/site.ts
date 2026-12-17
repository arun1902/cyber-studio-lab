export const site = {
  name: "CYBER STUDIO LAB",
  shortName: "CSL",
  domain: "cyberstudiolab.com",
  url: "https://cyberstudiolab.com",
  description:
    "Cyber Studio Lab is a technology learning company. Practical courses, live training, hands-on projects, and mentorship for students, graduates, beginners, and working professionals.",
  tagline: "Learn Technology. Build Skills. Create Your Future.",
  promise:
    "Practical technology learning through structured programs, live training, hands-on projects, expert mentorship, and career-focused skill development.",
  year: 2026,
  duration: "12 weeks",
  trialDays: 7,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#courses", label: "Programs" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/#projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerCourseLinks = [
  { href: "/courses/ai-development", label: "AI Development" },
  { href: "/courses/devops-engineering", label: "DevOps Engineering" },
  { href: "/courses/python-development", label: "Python Development" },
  { href: "/courses/full-stack-development", label: "Full Stack Development" },
  { href: "/courses/cybersecurity", label: "Cybersecurity" },
] as const;
