import { motion } from "framer-motion";

export default function Certifications() {
  const certs = [
    {
      title: "NEBOSH IGC",
      org: "NEBOSH UK",
      year: "2023",
    },
    {
      title: "OSHA – Occupational Safety & Health",
      org: "OSHA Academy",
      year: "2022",
    },
    {
      title: "First Aid & CPR Certification",
      org: "Red Cross",
      year: "2021",
    },
    {
      title: "Fire & Industrial Safety Diploma",
      org: "Industrial Safety Institute",
      year: "2020",
    },
  ];

  return (
    <section className="w-full bg-[#0D0F10] py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-white tracking-tight">
            Certifications & Qualifications
          </h2>
          <p className="text-gray-400 text-lg mt-2">
            Verified safety credentials backed by international standards.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {certs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-[#151719] border border-white/10 rounded-xl 
                         hover:border-[#2962FF] hover:shadow-lg hover:shadow-[#2962FF]/10
                         transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-white mb-1">
                {item.title}
              </h3>

              <p className="text-[#00C853] text-sm mb-1 font-medium">
                {item.org}
              </p>

              <p className="text-gray-400 text-sm tracking-wide">
                Year Completed: {item.year}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}