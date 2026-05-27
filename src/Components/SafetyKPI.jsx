import { motion } from "framer-motion";

export default function SafetyKPI() {
  const mainKpis = [
    {
      label: "Fatal Incidents (Career-Wide)",
      value: "0",
      status: "Zero Harm Achieved",
    },
    {
      label: "Average Compliance Score",
      value: "98%",
      status: "Above Target",
    },
    {
      label: "Training Hours Delivered",
      value: "5.2k",
      status: "Verified Training Impact",
    },
    {
      label: "Workers Trained",
      value: "12k+",
      status: "Growing Safety Culture",
    },
  ];

  const rangeKpis = [
    {
      label: "TRIR Reduction (Career Average)",
      percent: 81,
      status: "Improved",
    },
    {
      label: "Regulatory Compliance Achievement",
      percent: 98,
      status: "Consistent Standards",
    },
    {
      label: "Near-Miss Reporting Culture Index",
      percent: 94,
      status: "Strong Culture",
    },
  ];

  return (
    <section id="safety-kpi" className="w-full bg-[#111314] text-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Safety <span className="text-[#00C853]">KPI Dashboard</span>
        </motion.h2>

        {/* 4 Main KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {mainKpis.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-[#1A1C1F] border border-white/10 rounded-xl shadow-md 
                        hover:shadow-[#00C853]/20 transition-all"
            >
              <h3 className="text-4xl font-bold text-[#00C853] mb-2">
                {item.value}
              </h3>

              <p className="text-lg font-semibold text-white">{item.label}</p>

              <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                {item.status}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3 Range Bar KPIs */}
        <div className="grid gap-8">
          {rangeKpis.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="bg-[#1A1C1F] border border-white/10 rounded-xl p-6 shadow-md"
            >
              <div className="flex justify-between mb-2">
                <p className="text-lg font-semibold text-white">{item.label}</p>
                <span className="text-[#00C853] font-semibold">{item.percent}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#00C853] rounded-full"
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>

              <p className="text-gray-400 text-sm mt-2">{item.status}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}