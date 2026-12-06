      "use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  github: string;
  githubBackend?: string;
  live: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Mactec",
    description:
      "A location-based social networking and marketplace platform that connects people, encourages community interaction, and helps users discover content and opportunities around them.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Tailwind CSS",
      "Lucide React",
      "Socket.io",
      "Zustand",
    ],
    github: "https://github.com/milesplat/mactec-frontend",
    githubBackend: "https://github.com/milesplat/mactec-backend",
    live: "https://mactec-sigma.vercel.app",
    image: "/images/mactec.png",
  },
  {
    title: "Bonny Verify",
    description:
      "A community platform for Bonny Island that brings together job opportunities, community programmes, and Ibani language and cultural heritage resources.",
    techStack: [
      "React",
      "JavaScript",
      "Supabase",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "TanStack Query",
      "Lucide React",
    ],
    github: "https://github.com/fidjumbo/bonny-verify",
    live: "https://bonny-verify.vercel.app/",
    image: "/images/bonny-verify.png",
  },
  {
    title: "SAFI - Safety Operations",
    description:
      "An industrial safety operations platform designed to improve workplace safety visibility, track permits, and monitor job closure records.",
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Supabase",
      "TanStack Query",
      "Lucide React",
      "Socket.io",
      "Zustand",
    ],
    github: "https://github.com/fidjumbo/safi-safetyapp",
    live: "https://safi-safetyapp.vercel.app/",
    image: "/images/safi.png",
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 scroll-mt-24 px-6 sm:px-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10">
          Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ scale: 1.02 }}
              className="border border-blue-300 bg-gray-50/60 rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col"
            >
              <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-gray-100 text-gray-700 border border-blue-400 rounded-md px-2 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-2">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-0 text-center bg-blue-500 text-white text-xs sm:text-sm py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Live Preview
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-0 text-center border border-blue-500 text-blue-500 text-xs sm:text-sm py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  {project.githubBackend ? "Frontend" : "GitHub"}
                </a>
                {project.githubBackend && (
                  <a
                    href={project.githubBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 text-center border border-blue-500 text-blue-500 text-xs sm:text-sm py-2 rounded-lg hover:bg-blue-50 transition"
                  >
                    Backend
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;