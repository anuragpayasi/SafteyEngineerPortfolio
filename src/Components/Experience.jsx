import { motion } from "framer-motion";

export default function Experience() {
  const experience = [
    {
      role: "HSE Safety Engineer",
      company: "L&T Construction",
      period: "2021 – Present",
      points: [
        "Implemented safety protocols reducing workplace incidents by 34%",
        "Conducted daily site audits ensuring 98% compliance",
        "Led emergency response planning for high-risk zones",
      ],
    },
    {
      role: "Safety Officer",
      company: "Adani Infrastructure",
      period: "2019 – 2021",
      points: [
        "Executed risk assessments (HIRA/TRA) for major construction operations",
        "Supervised PTW system with 100% documentation accuracy",
        "Delivered toolbox talks improving safety awareness across teams",
      ],
    },
    {
      role: "Junior HSE Executive",
      company: "TATA Projects",
      period: "2017 – 2019",
      points: [
        "Supported EHS audits, inspections and hazard identification",
        "Monitored scaffolding, lifting operations and confined space entry",
        "Coordinated fire safety drills & emergency evacuation training",
      ],
    },
  ];

  return (
    <section id="experience" className="w-full bg-[#111314] text-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Professional <span className="text-[#00C853]">Experience</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l border-white/20 ml-4">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="mb-12 ml-6"
            >
              {/* Dot */}
              <div className="w-4 h-4 rounded-full bg-[#00C853] absolute -left-[9px] mt-1.5"></div>

              <div className="bg-[#1A1C1F] border border-white/10 rounded-xl p-6 shadow-md hover:shadow-[#00C853]/20 transition-all">
                <h3 className="text-2xl font-semibold mb-1">{exp.role}</h3>
                <p className="text-[#00C853] font-medium mb-2">{exp.company}</p>
                <p className="text-gray-400 text-sm mb-4">{exp.period}</p>

                <ul className="space-y-2 text-gray-300 leading-relaxed">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#00C853] mt-1">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}