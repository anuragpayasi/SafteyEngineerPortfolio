// About.jsx
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#111314] text-white py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        




        {/* Left Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-xl overflow-hidden border border-[#2962FF]/30 shadow-xl shadow-black/40">
            <img
              src="https://i.pinimg.com/736x/7c/25/74/7c25747aa214fa6eedec7cd13bf06a64.jpg"
              alt="HSE Engineer"
              className="w-full h-full object-cover"
            />
            {/* Accent Border */}
            <div className="absolute inset-0 border-2 border-[#00C853]/50 rounded-xl"></div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            About <span className="text-[#00C853]">Me</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
            I am a certified <span className="text-[#FFD600] font-semibold">HSE Safety Engineer</span> 
            with hands-on experience in workplace safety, risk assessments, audits, 
            and ensuring compliance across industrial environments.  
            My mission is to create a safer workplace through proper hazard control,
            training, and proactive safety management.
          </p>

          <p className="text-lg text-gray-400 leading-relaxed mb-10">
            I combine strong technical knowledge with modern safety standards 
            to deliver efficient and reliable solutions in industries such as construction, 
            manufacturing, fabrication, and heavy engineering.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            <motion.div
              className="p-5 rounded-xl bg-[#262626] border border-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-3xl font-bold text-[#2962FF]">4+</h3>
              <p className="text-gray-400 text-sm mt-1">Years Experience</p>
            </motion.div>

            <motion.div
              className="p-5 rounded-xl bg-[#262626] border border-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-3xl font-bold text-[#FFD600]">20+</h3>
              <p className="text-gray-400 text-sm mt-1">Safety Projects</p>
            </motion.div>

            <motion.div
              className="p-5 rounded-xl bg-[#262626] border border-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-3xl font-bold text-[#00C853]">15+</h3>
              <p className="text-gray-400 text-sm mt-1">Certifications</p>
            </motion.div>

            <motion.div
              className="p-5 rounded-xl bg-[#262626] border border-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-3xl font-bold text-[#2962FF]">100%</h3>
              <p className="text-gray-400 text-sm mt-1">Client Satisfaction</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}