import { useEffect, useRef, useState } from "react";
import img from "../../assets/myCS.jpg";
import { motion } from "framer-motion";
import { Workflow, BarChart3, Database, ShieldCheck } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    if (ref.current) {
      const { top, bottom } = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (top < windowHeight && bottom > 0) {
        setIsVisible(true);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const focusAreas = [
    {
      icon: <Workflow className="text-[var(--color-accent-primary)]" size={22} />,
      title: "Power Apps & Low-Code",
      description: "Responsive Canvas Apps and Model-Driven business applications tailored for desktop and mobile."
    },
    {
      icon: <Database className="text-emerald-500" size={22} />,
      title: "Cloud Flows & Automation",
      description: "Automated multi-level approval hierarchies, scheduled background tasks, and RPA with Power Automate."
    },
    {
      icon: <BarChart3 className="text-amber-500" size={22} />,
      title: "Analytics & Power BI",
      description: "Advanced DAX modeling, interactive executive KPI dashboards, and automated scheduled reporting."
    },
    {
      icon: <ShieldCheck className="text-blue-500" size={22} />,
      title: "Dataverse & Architecture",
      description: "Relational Dataverse schemas, SharePoint Online, role-based security matrices, and ALM governance."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Section Title */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-accent-primary)] block mb-2">
          Professional Background & Expertise
        </span>
        <h2 className="text-5xl lg:text-6xl font-bold mb-4 text-[var(--color-text-primary)]">
          About{" "}
          <span className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">
            Me
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] mx-auto rounded-full"></div>
      </motion.div>

      {/* Grid Content */}
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Text & Badges */}
        <motion.div
          ref={ref}
          initial={{ x: -80, opacity: 0 }}
          animate={isVisible ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-6 text-lg text-[var(--color-text-secondary)] leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-[var(--color-text-primary)] font-medium leading-relaxed"
            >
              👋 Hi there! I&apos;m{" "}
              <span className="font-semibold text-[var(--color-accent-primary)]">
                Zulkif Azher
              </span>
              , a dedicated{" "}
              <span className="text-[var(--color-text-primary)] font-semibold underline decoration-[var(--color-accent-primary)] decoration-2 underline-offset-4">
                Microsoft Power Platform Developer
              </span>{" "}
              specializing in delivering high-impact business applications, automated cloud workflows, and data solutions for modern remote organizations.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              💼 With a strong background in software engineering, I bridge low-code agility with pro-development architecture. I design and implement robust enterprise systems across the <span className="text-[var(--color-text-primary)] font-medium">Microsoft Power Platform</span> — including <span className="text-[var(--color-text-primary)] font-medium">Power Apps (Canvas & Model-Driven), Power Automate, Power BI, Microsoft Dataverse, and SharePoint Online</span>. My core focus is replacing error-prone manual spreadsheets and bottlenecks with seamless, auditable digital tools.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              🌐 As a remote-ready professional, I take complete end-to-end ownership of project delivery — from business requirements analysis and relational data modeling to custom connector integrations, Solution ALM packaging, and post-deployment enablement. I prioritize clear communication, self-driven execution, and measurable business ROI.
            </motion.p>
          </div>

          {/* Core Focus Cards */}
          <motion.div
            className="grid sm:grid-cols-2 gap-4 pt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {focusAreas.map((area, index) => (
              <div
                key={index}
                className="glass p-4 rounded-2xl border border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 transition-colors flex items-start gap-3.5"
              >
                <div className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 shrink-0">
                  {area.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--color-text-primary)]">
                    {area.title}
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-snug">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Quick Badges */}
          <motion.div
            className="flex flex-wrap gap-3 pt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="glass flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[var(--color-text-primary)] border border-black/5 dark:border-white/5">
              <span className="text-[var(--color-accent-primary)]">⚡</span>
              <span>Power Platform Specialist</span>
            </div>
            <div className="glass flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[var(--color-text-primary)] border border-black/5 dark:border-white/5">
              <span className="text-emerald-500">🔄</span>
              <span>Cloud Flows & RPA</span>
            </div>
            <div className="glass flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[var(--color-text-primary)] border border-black/5 dark:border-white/5">
              <span className="text-blue-500">🌍</span>
              <span>Remote Collaboration Ready</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative group w-80 h-96 lg:w-96 lg:h-[28rem]">
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-accent-primary)] via-indigo-500 to-blue-600 rounded-3xl blur-2xl opacity-35 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-[var(--color-bg-secondary)]">
              <img
                src={img}
                alt="Zulkif Azher - Microsoft Power Platform Developer"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)] via-transparent to-transparent opacity-80"></div>
              
              {/* Overlay Tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-strong border border-black/10 dark:border-white/10">
                <p className="text-xs font-semibold text-[var(--color-accent-primary)] uppercase tracking-wider">
                  Core Specialization
                </p>
                <p className="text-base font-bold text-[var(--color-text-primary)] mt-0.5">
                  Microsoft Power Platform Developer
                </p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                  Power Apps • Power Automate • Power BI • Dataverse
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
