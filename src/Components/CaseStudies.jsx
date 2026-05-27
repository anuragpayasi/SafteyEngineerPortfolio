import { motion } from "framer-motion";

export default function CaseStudies() {
  const studies = [
    {
      title: "Metro Rail Safety Transformation",
      company: "L&T Metro · 2023",
      desc: "Introduced structured inspections, emergency readiness protocols and improved PTW workflow across multi-station metro operations.",
      points: [
        "Reduced incident rate consistently over 18 months",
        "42% improvement in audit tracking accuracy",
        "Emergency drills across all stations",
      ],
    },
    {
      title: "High-Rise Fall Protection Program",
      company: "Adani Realty · 2022",
      desc: "Executed working-at-height inspections, scaffolding audits and construction safety awareness programs across multiple tower sites.",
      points: [
        "57% reduction in fall-related hazards",
        "Improved scaffolding & rigging compliance",
        "Weekly safety briefings for 1200+ workers",
      ],
    },
    {
      title: "Fire & Chemical Safety Enhancement",
      company: "TATA Advanced Materials · 2021",
      desc: "Conducted fire risk analysis, emergency simulation drills and chemical storage restructuring following NFPA & OSHA standards.",
      points: [
        "Fire compliance score improved to 97%",
        "Optimized chemical storage zoning",
        "Emergency evacuation training across teams",
      ],
    },
  ];

  return (
    <section className="w-full bg-[#0D0F10] py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-white tracking-tight">
            Case Studies & Real Impact
          </h2>
          <p className="text-gray-400 text-lg mt-2">
            Real safety challenges solved through structured HSE practices.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {studies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#151719] border border-white/10 rounded-xl p-6 
                         hover:border-[#2962FF] transition-all duration-300 
                         hover:shadow-lg hover:shadow-[#2962FF]/10"
            >
              <h3 className="text-xl font-semibold text-white mb-1">
                {item.title}
              </h3>

              <p className="text-[#00C853] text-sm font-medium mb-4">
                {item.company}
              </p>

              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {item.desc}
              </p>

              <ul className="text-gray-400 text-sm space-y-2">
                {item.points.map((pt, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#00C853] text-lg leading-none">•</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}