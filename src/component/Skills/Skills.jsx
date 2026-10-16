import { motion } from "framer-motion";
import { useState } from "react";

const skillCategories = [
  {
    name: "Power Platform Core Ecosystem",
    skills: [
      { name: "Power Apps (Canvas & Model-Driven)", level: 95, color: "#742774" },
      { name: "Power Automate (Cloud Flows & Approvals)", level: 94, color: "#0066FF" },
      { name: "Power BI & DAX Calculations", level: 88, color: "#F2C811" },
      { name: "Microsoft Dataverse Architecture", level: 90, color: "#0078D4" },
      { name: "SharePoint Online Solutions & Lists", level: 92, color: "#038387" },
      { name: "Copilot Studio & AI Builder", level: 85, color: "#8E44AD" }
    ]
  },
  {
    name: "Enterprise Integration & Governance",
    skills: [
      { name: "Custom Connectors & REST APIs", level: 90, color: "#3B82F6" },
      { name: "Business Process Flows (BPF)", level: 92, color: "#8B5CF6" },
      { name: "Dataverse Role-Based Security", level: 94, color: "#10B981" },
      { name: "Power Platform ALM & Solutions", level: 88, color: "#F59E0B" },
      { name: "Office 365 & Teams Automation", level: 90, color: "#0078D4" },
      { name: "Automated Approval Pipelines", level: 95, color: "#EC4899" }
    ]
  },
  {
    name: "Software & Technical Foundation",
    skills: [
      { name: "JavaScript & PCF Components", level: 86, color: "#F7DF1E" },
      { name: "React & Modern Web", level: 88, color: "#61DAFB" },
      { name: "SQL & Relational Data Modeling", level: 85, color: "#336791" },
      { name: "Git & GitHub Actions CI/CD", level: 90, color: "#F05032" },
      { name: "PowerShell & CLI Automation", level: 82, color: "#5391FE" },
      { name: "HTML/CSS & Responsive UI", level: 92, color: "#06B6D4" }
    ]
  }
];

const additionalSkills = [
  { name: "Dataverse Security Roles", icon: "🔒" },
  { name: "Business Process Flows", icon: "🔄" },
  { name: "Custom API Connectors", icon: "🌐" },
  { name: "Cloud Approval Pipelines", icon: "⚡" },
  { name: "Power Platform ALM", icon: "🚀" },
  { name: "SharePoint Modern Lists", icon: "📁" },
  { name: "Desktop RPA Workflows", icon: "⚙️" },
  { name: "DAX Modeling & Metrics", icon: "📊" },
  { name: "PCF Custom Components", icon: "🧩" },
  { name: "Office 365 Connectors", icon: "✉️" },
  { name: "Agile / Scrum Delivery", icon: "📋" },
  { name: "Remote Team Collaboration", icon: "🌍" }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl lg:text-6xl font-bold mb-4 text-[var(--color-text-primary)]">
          My <span className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">Skills</span>
        </h2>
        <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          A comprehensive overview of my technical expertise across the Microsoft Power Platform, enterprise cloud integrations, and software engineering.
        </p>
      </motion.div>

      {/* Category Tabs */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {skillCategories.map((category, index) => (
          <motion.button
            key={category.name}
            onClick={() => setActiveCategory(index)}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeCategory === index
                ? "bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white shadow-lg shadow-blue-500/25"
                : "glass text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)]/40"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {category.name}
          </motion.button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Skill Bars */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-8">
            {skillCategories[activeCategory].name} Skills
          </h3>
          <div className="space-y-6">
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[var(--color-text-primary)] font-medium">{skill.name}</span>
                  <span className="text-[var(--color-text-secondary)] text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: skill.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-8">
            Additional Expertise
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {additionalSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass flex items-center gap-3 p-4 rounded-xl hover:bg-white/10 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-2xl">{skill.icon}</span>
                <span className="text-[var(--color-text-primary)] font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Experience Section */}
      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-bold text-[var(--color-text-primary)] mb-8">
          Experience & Achievements
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            className="p-6 glass rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Enterprise Automation</h4>
            <p className="text-[var(--color-text-secondary)]">
              Proven track record replacing manual spreadsheet bottlenecks with auditable, automated Power Platform workflows.
            </p>
          </motion.div>
          
          <motion.div
            className="p-6 glass rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-4">🚀</div>
            <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Rapid Delivery & ALM</h4>
            <p className="text-[var(--color-text-secondary)]">
              Accelerating solution deployment with managed Solution packaging, environment segregation, and CI/CD pipelines.
            </p>
          </motion.div>
          
          <motion.div
            className="p-6 glass rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-4">🌍</div>
            <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Remote Collaboration</h4>
            <p className="text-[var(--color-text-secondary)]">
              Disciplined self-management, proactive asynchronous communication, and reliable execution across global time zones.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}