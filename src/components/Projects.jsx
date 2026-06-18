import { ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: "my.store — Premium E-Commerce Portal",
      description:
        "A modern, blazing-fast, and visually stunning e-commerce portal built with React 19, Vite, and Tailwind CSS v4. Features client-side routing, popover menus, and an extensive mock database layer with over 10,000 lines of curated product catalogs.",
      image:
        "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop",
      tags: ["React 19", "Vite", "Tailwind CSS v4", "React Router 7"],
      githubUrl: "https://github.com/SadamHussain752",
      liveUrl: "#",
    },
    {
      title: "Book Lab — Library Portal",
      description:
        "A fully responsive library management web interface featuring books cataloging, detailed listings, search functions, and student records. Built using semantic HTML5, CSS3, custom typography, and vanilla JavaScript.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1000&auto=format&fit=crop",
      tags: ["HTML5", "CSS3", "JavaScript", "Vanilla JS"],
      githubUrl: "https://github.com/SadamHussain752",
      liveUrl: "#",
    },
    {
      title: "Mental Mentor — Desktop App",
      description:
        "A desktop utility helper designed for mental wellness tracking, mood logging, mindfulness prompts, and interactive wellness dashboarding.",
      image:
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1000&auto=format&fit=crop",
      tags: ["Python", "Desktop App", "UI Design"],
      githubUrl: "https://github.com/SadamHussain752",
      liveUrl: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="glass-panel overflow-hidden group flex flex-col h-full animate-slide-up delay-100"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-accent-primary/20 group-hover:bg-transparent transition-colors z-10"></div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>

                <p className="text-white/60 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-accent-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-accent-primary transition-colors"
                  >
                    <GithubIcon size={18} />
                    Code
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-accent-secondary transition-colors ml-auto"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;