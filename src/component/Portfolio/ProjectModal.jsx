import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Sparkles,
  Layers,
  ChevronLeft,
  ChevronRight,
  Images
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const images = useMemo(() => {
    if (!project) return [];
    if (project.images && project.images.length > 0) {
      return project.images;
    }
    return project.image ? [project.image] : [];
  }, [project]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset active image index whenever a new project is selected
  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  // Lock body scroll and handle keyboard navigation (Escape, Left, Right)
  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, images.length]);

  if (!project) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        />

        {/* Modal Dialog Window */}
        <motion.div
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[var(--color-bg-secondary)] border border-black/10 dark:border-white/10 shadow-2xl z-10 flex flex-col"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white/90 hover:text-white backdrop-blur-md transition-all duration-200 border border-white/15 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
            aria-label="Close project details"
          >
            <X size={20} />
          </button>

          {/* ======================================================== */}
          {/* MULTI-IMAGE GALLERY HERO HEADER                          */}
          {/* ======================================================== */}
          <div className="relative w-full bg-black/60 flex flex-col">
            {/* Main Featured Image Display */}
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[26rem] overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={images[activeImageIndex]}
                  alt={`${project.title} - View ${activeImageIndex + 1}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Gradient overlays for readable text and depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-secondary)] via-black/20 to-black/60 pointer-events-none"></div>

              {/* Previous / Next Arrow Controls */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-xl z-20"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-xl z-20"
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              {/* Gallery Image Counter Badge */}
              {images.length > 1 && (
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 shadow-lg">
                  <Images size={14} className="text-[var(--color-accent-primary)]" />
                  <span>
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </div>
              )}

              {/* Title & Category Badge at bottom of hero */}
              <div className="absolute bottom-4 left-5 right-5 sm:left-7 sm:right-7 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white shadow-md mb-2">
                  <Layers size={13} />
                  {project.categoryLabel || "Project"}
                </span>
                <h2
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Thumbnail Navigation Strip */}
            {images.length > 1 && (
              <div className="p-3 bg-black/40 border-b border-white/10 flex items-center gap-3 overflow-x-auto scrollbar-none">
                <span className="text-xs font-medium text-white/50 pl-2 shrink-0 hidden sm:inline">
                  Screenshots:
                </span>
                <div className="flex items-center gap-2.5">
                  {images.map((imgUrl, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative rounded-xl overflow-hidden h-14 w-22 sm:h-16 sm:w-26 shrink-0 transition-all duration-200 cursor-pointer border ${
                          isActive
                            ? "border-[var(--color-accent-primary)] ring-2 ring-blue-500/50 scale-105 opacity-100 shadow-md"
                            : "border-white/10 opacity-55 hover:opacity-100 hover:border-white/30"
                        }`}
                        aria-label={`View screenshot ${idx + 1}`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {isActive && (
                          <div className="absolute inset-0 bg-blue-500/10 pointer-events-none"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ======================================================== */}
          {/* MODAL CONTENT BODY                                       */}
          {/* ======================================================== */}
          <div className="p-6 sm:p-8 space-y-8 text-[var(--color-text-secondary)]">
            
            {/* Tagline / Key Impact Banner */}
            {project.impact && (
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-500/20 text-[var(--color-text-primary)]">
                <Sparkles className="text-[var(--color-accent-primary)] shrink-0 mt-0.5" size={20} />
                <div>
                  <span className="text-xs font-semibold text-[var(--color-accent-primary)] uppercase tracking-wider block">
                    Key Outcome & Business Impact
                  </span>
                  <p className="text-sm sm:text-base font-medium mt-0.5">
                    {project.impact}
                  </p>
                </div>
              </div>
            )}

            {/* Overview / Detailed Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>📋</span> Project Overview
              </h3>
              <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Core Features & Capabilities */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                  <span>✨</span> Core Features & Capabilities
                </h3>
                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="glass flex items-start gap-3 p-3.5 rounded-xl border border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 transition-colors"
                    >
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-[var(--color-text-primary)] leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>🛠️</span> Technologies & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[var(--color-text-primary)] shadow-sm hover:border-[var(--color-accent-primary)]/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons Section */}
            {project.category !== "powerplatform" && (project.live || project.github) ? (
              <div className="pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <ExternalLink size={18} />
                      <span>Launch App</span>
                    </motion.a>
                  )}

                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-[var(--color-text-primary)] glass hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Github size={18} />
                      <span>View GitHub</span>
                    </motion.a>
                  )}
                </div>

                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="pt-6 border-t border-black/10 dark:border-white/10 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/5 dark:hover:bg-white/5 border border-black/5 dark:border-white/5 transition-colors cursor-pointer"
                >
                  Close & Return
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
