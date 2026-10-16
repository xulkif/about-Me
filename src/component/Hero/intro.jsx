import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const abilities = [
  "Microsoft Power Platform Developer",
  "Power Apps & Solution Specialist",
  "Power Automate & Cloud Workflows",
  "Power BI & Dataverse Architect",
];

export default function Intro() {
  const [currentAbility, setCurrentAbility] = useState(abilities[0]);
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  // Function to handle CV download
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/mycv.pdf";
    link.download = "Zulkif_Azher_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Function to scroll to portfolio section
  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // Effect for typing animation
  useEffect(() => {
    const typingInterval = setInterval(() => {
      if (index < currentAbility.length) {
        setDisplayedText((prev) => prev + currentAbility[index]);
        setIndex((prev) => prev + 1);
      } else {
        clearInterval(typingInterval);
      }
    }, 45);

    return () => clearInterval(typingInterval);
  }, [index, currentAbility]);

  // Effect for changing abilities
  useEffect(() => {
    const abilityChangeInterval = setInterval(() => {
      setIndex(0);
      setDisplayedText("");
      const nextIndex =
        (abilities.indexOf(currentAbility) + 1) % abilities.length;
      setCurrentAbility(abilities[nextIndex]);
    }, 3200);

    return () => clearInterval(abilityChangeInterval);
  }, [currentAbility]);

  return (
    <div className="flex flex-col gap-6">
      <motion.div className="space-y-3">
        <motion.h3
          className="text-lg md:text-xl font-medium text-[var(--color-accent-primary)] flex items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi There!
          <motion.span
            initial={{ rotate: 0 }}
            animate={{
              rotate: [0, 20, -20, 10, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="ml-2 inline-block origin-bottom"
          >
            👋
          </motion.span>
        </motion.h3>

        <motion.h2
          className="text-5xl md:text-7xl font-bold text-[var(--color-text-primary)] tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I&apos;m{" "}
          <span className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">
            Zulkif Azher
          </span>
        </motion.h2>

        <motion.div
          className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--color-text-secondary)] min-h-[3rem] flex items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.span
            key={currentAbility}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-block text-[var(--color-text-primary)]"
          >
            {displayedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="ml-1 text-[var(--color-accent-primary)] font-normal"
            >
              |
            </motion.span>
          </motion.span>
        </motion.div>

        <motion.p
          className="text-base sm:text-lg text-[var(--color-text-secondary)] max-w-xl leading-relaxed pt-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Results-driven Microsoft Power Platform Developer specializing in architecting enterprise Canvas & Model-driven apps, automated cloud workflows, and executive Power BI dashboards. Committed to delivering scalable, secure solutions for remote and global teams.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button
            className="px-8 py-3.5 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToPortfolio}
          >
            Explore Projects
          </motion.button>
          <motion.button
            className="px-8 py-3.5 border border-[var(--color-accent-primary)] text-[var(--color-accent-primary)] font-semibold rounded-full hover:bg-[var(--color-accent-primary)] hover:text-white transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={downloadCV}
          >
            Download CV
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
