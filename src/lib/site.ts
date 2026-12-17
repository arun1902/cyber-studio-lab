export const site = {
  name: "CYBER STUDIO LAB",
  shortName: "CSL",
  domain: "cyberstudiolab.com",
  url: "https://cyberstudiolab.com",
  description:
    "CYBER STUDIO LAB is a next-generation technology education platform. Master AI, DevOps, Python, Full Stack, and Cybersecurity through 12-week instructor-led programs with a 7-day free trial.",
  tagline: "Learn. Build. Launch.",
  promise: "Master tomorrow's technology through hands-on learning, real-world projects and industry-focused training.",
  year: 2026,
  pricing: "₹15,000–₹16,000",
  duration: "12 weeks",
  trialDays: 7,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#courses", label: "Courses" },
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
