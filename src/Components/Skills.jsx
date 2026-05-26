// Skills.jsx
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { title: "Risk Assessment", badge: "HIRA / TRA", color: "#2962FF" },
    { title: "Workplace Safety", badge: "ISO 45001", color: "#00C853" },
    { title: "Emergency Response", badge: "Fire & Rescue", color: "#FFD600" },
    { title: "Incident Investigation", badge: "Root Cause Analysis", color: "#2962FF" },
    { title: "Safety Audits", badge: "Inspection & Compliance", color: "#00C853" },
    { title: "Permit to Work", badge: "PTW System", color: "#FFD600" },
    { title: "Construction Safety", badge: "Lifting, Scaffolding", color: "#2962FF" },
    { title: "Industrial Hygiene", badge: "Monitoring & Control", color: "#00C853" },
  ];

  return (
    <section
      id="skills"
      className="w-full bg-[#1E1E1E] text-white py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-10"
        >
          HSE Skills & <span className="text-[#00C853]">Expertise</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-300 text-center text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-16"
        >
          A strong foundation in industrial safety, hazard management, audits, 
          compliance, and emergency planning — ensuring safe, efficient, and 
          risk-free workplace environments.
        </motion.p>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#262626] border border-white/10 rounded-xl p-6 hover:scale-105 hover:border-[#2962FF] transition-all shadow-lg shadow-black/40"
            >
              <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>

              <span
                className="text-sm px-3 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: `${skill.color}20`,
                  color: skill.color,
                }}
              >
                {skill.badge}
              </span>

              {/* Decorative Line */}
              <div
                className="mt-5 w-16 h-[3px] rounded-full"
                style={{ backgroundColor: skill.color }}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}