import MovingBackground from "./background";
import { motion } from "framer-motion";
import Intro from "./intro";
import About from "./About";
import Portfolio from "../Portfolio/Portfolio";
import Skills from "../Skills/Skills";
import Contact from "../Contact/Contact";
import { Workflow, BrainCircuit, Sparkles, ShieldCheck, Layers } from "lucide-react";

export default function Hero() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-bg-primary)]">
        <MovingBackground />
        
        {/* Background Text Animation */}
        <motion.div
          className="absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none select-none z-0"
          initial={{ x: "100%" }}
          animate={{ x: "-100%" }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <h1 className="text-[10rem] md:text-[15rem] font-bold text-black/[0.04] dark:text-white/[0.02] whitespace-nowrap leading-none">
            MICROSOFT POWER PLATFORM DEVELOPER
          </h1>
        </motion.div>

        <div className="container mx-auto px-4 sm:px-6 z-10 relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
            
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex-1 w-full lg:w-7/12"
            >
              <Intro />
            </motion.div>
            
            {/* Tech Architecture & Ecosystem Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="hidden lg:flex flex-1 w-full lg:w-5/12 justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md">
                {/* Ambient glow behind card */}
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-60"></div>
                
                <div className="relative glass-strong rounded-3xl p-6 sm:p-7 border border-black/10 dark:border-white/10 shadow-2xl space-y-6">
                  {/* Status Indicator Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Available for Remote Roles
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-[var(--color-accent-primary)] font-mono">
                      Power Platform
                    </span>
                  </div>

                  {/* Core Focus Headline */}
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                      Enterprise Low-Code & Automation
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-1 leading-relaxed">
                      Architecting end-to-end business applications, automated cloud flows, and data-driven solutions for global remote teams.
                    </p>
                  </div>

                  {/* Interactive Tech Stack Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 shrink-0">
                        <Layers size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--color-text-primary)]">Power Apps</div>
                        <div className="text-[10px] text-[var(--color-text-secondary)]">Canvas & Model-Driven</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 shrink-0">
                        <Workflow size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--color-text-primary)]">Power Automate</div>
                        <div className="text-[10px] text-[var(--color-text-secondary)]">Automated Cloud Flows</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--color-text-primary)]">Power BI</div>
                        <div className="text-[10px] text-[var(--color-text-secondary)]">DAX & Dashboards</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--color-text-primary)]">Dataverse & SPO</div>
                        <div className="text-[10px] text-[var(--color-text-secondary)]">Relational Architecture</div>
                      </div>
                    </div>
                  </div>

                  {/* Micro stats banner */}
                  <div className="pt-2 flex items-center justify-between text-xs text-[var(--color-text-secondary)] border-t border-black/5 dark:border-white/10">
                    <span className="flex items-center gap-1.5 font-medium">
                      <BrainCircuit size={14} className="text-blue-500" />
                      ALM, Governance & Custom Connectors
                    </span>
                    <span className="font-semibold text-[var(--color-accent-primary)]">Remote Ready</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="w-6 h-10 border-2 border-black/20 dark:border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-[var(--color-accent-primary)] rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[var(--color-bg-secondary)]">
        <About />
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-[var(--color-bg-primary)]">
        <Portfolio />
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-[var(--color-bg-secondary)]">
        <Skills />
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[var(--color-bg-primary)]">
        <Contact />
      </section>
    </div>
  );
}
