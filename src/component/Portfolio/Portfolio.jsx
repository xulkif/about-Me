import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Eye, Layers } from "lucide-react";
import { projects, categories } from "./projectsData";
import ProjectModal from "./ProjectModal";

export default function Portfolio() {
  // Default to Power Platform Projects as explicitly requested
  const [selectedCategory, setSelectedCategory] = useState("powerplatform");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  const filterProjects = (category) => {
    setSelectedCategory(category);
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 relative">
      {/* Section Header */}
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 border border-white/10 text-[var(--color-accent-primary)] mb-4">
          <Layers size={14} /> Featured Works & Solutions
        </div>
        <h2 className="text-5xl lg:text-6xl font-bold mb-4 text-[var(--color-text-primary)]">
          My <span className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">Portfolio</span>
        </h2>
        <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-3xl mx-auto leading-relaxed">
          Showcasing enterprise Microsoft Power Platform automation, custom Telegram bots, and robust full-stack software solutions.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mb-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {categories.map((category, index) => {
          const isActive = selectedCategory === category.id;

          return (
            <motion.button
              key={category.id}
              onClick={() => filterProjects(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white shadow-lg shadow-blue-500/25 scale-105"
                  : "glass text-[var(--color-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 hover:text-[var(--color-text-primary)]"
              }`}
              whileHover={{ scale: isActive ? 1.05 : 1.03 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              viewport={{ once: true }}
            >
              <span>{category.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="group relative glass rounded-2xl overflow-hidden hover:border-[var(--color-accent-primary)]/40 transition-all duration-300 border border-black/10 dark:border-white/10 flex flex-col cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-blue-500/10"
            >
              {/* Project Card Image & Hover Overlay */}
              <div className="relative h-52 overflow-hidden bg-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-secondary)] via-transparent to-black/30"></div>

                {/* Category Pill on Card */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white border border-white/15">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Hover Overlay displaying 'View Project Details' */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-xs p-4 text-center">
                  <motion.div 
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white text-sm font-semibold flex items-center gap-2 shadow-xl shadow-blue-500/30"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye size={16} />
                    <span>View Project Details</span>
                  </motion.div>
                  <p className="text-xs text-white/75 mt-2 font-medium">Click to view screenshots, workflow & specs</p>
                </div>
              </div>

              {/* Project Card Info */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent-primary)] transition-colors flex items-start justify-between gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 text-[var(--color-accent-primary)] transition-all shrink-0 mt-1" />
                  </h3>

                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Chips and Detail CTA button */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-black/5 dark:bg-white/5 text-xs rounded-lg text-[var(--color-text-secondary)] border border-black/5 dark:border-white/5 group-hover:border-black/10 dark:group-hover:border-white/10 transition-colors font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 bg-black/5 dark:bg-white/5 text-xs rounded-lg text-[var(--color-text-secondary)] font-medium">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs font-semibold text-[var(--color-accent-primary)] group-hover:underline">
                    <span>Explore solution details</span>
                    <span className="text-base">&rarr;</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Call to Action */}
      <motion.div
        className="text-center mt-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-[var(--color-text-secondary)] mb-6 text-lg">
          Have an automation challenge, Power Platform project, or business process modernization in mind?
        </p>
        <motion.button
          className="px-8 py-4 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContact}
        >
          Let&apos;s Collaborate
        </motion.button>
      </motion.div>
    </div>
  );
}