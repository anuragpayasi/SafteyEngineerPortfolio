import { motion } from "framer-motion";

export default function Feedback() {
  const testimonials = [
    {
      name: "Rajesh Sharma",
      role: "Project Manager, L&T Construction",
      feedback:
        "His safety leadership transformed our site operations. We recorded zero major incidents under his supervision.",
    },
    {
      name: "Amit Verma",
      role: "HSE Head, Adani Infra",
      feedback:
        "Outstanding commitment to compliance. He consistently maintained high safety standards and effective risk control.",
    },
    {
      name: "Sarah Williams",
      role: "Sr. EHS Auditor, Global Safety Corp",
      feedback:
        "His documentation, PTW system accuracy, and audit readiness were exceptional. Truly a world-class safety professional.",
    },
  ];

  return (
    <section
      id="feedback"
      className="w-full bg-[#111314] text-white py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Client <span className="text-[#00C853]">Feedback</span>
        </motion.h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#1A1C1F] border border-white/10 rounded-xl p-6 
                         shadow-md hover:shadow-[#00C853]/20 transition-all"
            >
              <p className="text-gray-300 leading-relaxed mb-6 text-[15.5px]">
                “{item.feedback}”
              </p>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-[#00C853] text-sm mt-1">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}