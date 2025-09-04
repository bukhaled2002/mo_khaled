import {
  CheckCircle,
  Wrench,
  BookOpen,
  Code2,
  Globe,
  Palette,
  Server,
} from "lucide-react";

// data.ts
export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A sleek, responsive portfolio for a creative professional, designed with React and Tailwind CSS to highlight services, case studies, and testimonials in an elegant way.",
    image: "/projects/dr-offers.jpg", // replace with your actual image path
  },
  {
    id: 2,
    title: "Smart Wearable Store",
    description:
      "A sleek, responsive portfolio for a creative professional, designed with React and Tailwind CSS to highlight services, case studies, and testimonials in an elegant way.",
    image: "/projects/al-araby.jpg",
  },
];

export const steps = [
  {
    id: 1,
    icon: CheckCircle,
    title: "Discovery & Planning",
    description:
      "We discuss your goals, target audience, and project scope to outline a clear roadmap that ensures your website aligns with your vision and business needs.",
  },
  {
    id: 2,
    icon: Wrench,
    title: "Design & Development",
    description:
      "I bring ideas to life with modern design and code, creating responsive, fast, and user-friendly websites tailored to your brand and functional requirements.",
  },
  {
    id: 3,
    icon: BookOpen,
    title: "Launch & Support",
    description:
      "After final testing, your website goes live on secure hosting platforms, with ongoing support to keep everything running smoothly and ready for future growth.",
  },
];

export const skills = [
  {
    title: "Programming Languages",
    description:
      "Proficient in modern programming languages including JavaScript, TypeScript, Python, and C#, enabling me to build efficient, scalable, and versatile solutions across different platforms.",
    icon: Code2,
  },
  {
    title: "Web Development",
    description:
      "Skilled in React, Next.js, Redux, TanStack Query, and React Router, delivering fast, dynamic, and interactive web applications with seamless user experiences.",
    icon: Globe,
  },
  {
    title: "Styling & UI Frameworks",
    description:
      "Experienced with Tailwind CSS, Bootstrap, Material UI, Chakra UI, and ShadCN, creating clean, responsive, and visually engaging designs tailored to client needs.",
    icon: Palette,
  },
  {
    title: "Backend & Deployment Solutions",
    description:
      "Hands-on expertise with Node.js, Express.js, and Mongoose, combined with deployment solutions like AWS, Vercel, and Netlify for secure and reliable hosting.",
    icon: Server,
  },
];
