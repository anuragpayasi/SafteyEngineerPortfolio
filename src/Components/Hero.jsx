import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className=" min-h-screen w-full bg-[#111314] overflow-hidden pt-28">
      
      {/* --- Floating Background Beams --- */}
      {/* <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[80%] h-[80%] bg-[#2962FF] blur-[160px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[70%] h-[70%] bg-[#00C853] blur-[160px] rounded-full"></div>
      </div> */}

      {/* --- Industrial Grid --- */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px]"></div> */}

      {/* --- Content Wrapper --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-6 flex flex-col md:flex-row items-center">

        {/* LEFT TEXT BLOCK */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="md:w-1/2"
        >
          <h1 className="text-5xl md:text-6xl font-bold leading- tracking-tight text-white">
            <span className="text-[#FFD600]">  I am Vipin Shukla </span> <br /><span className="text-5xl">HSE Safety Engineer</span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            Specialized in workplace safety, hazard analysis, risk mitigation, 
            emergency response, and building safer industrial environments with 
            compliance-driven safety frameworks.
          </p>

          {/* --- Buttons --- */}
          <div className="mt-8 flex gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              className="px-6 py-3 bg-[#536ebb] border border-transparent text-white rounded-lg font-semibold shadow-lg hover:border hover:border-[#536ebb] hover:bg-transparent"
            >
              View My Work
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              className="px-6 py-3 border border-[#b0971b] text-[#87782b] rounded-lg font-semibold hover:bg-[#847111] hover:text-black transition"
            >
              Contact Me
            </motion.a>
          </div>

          {/* --- Stats --- */}
          <div className="mt-10 grid grid-cols-2 gap-6">
            {[
              ["12+", "Years Experience"],
              ["340+", "Incidents Prevented"],
              ["98%", "Compliance Rate"],
              ["60+", "Sites Audited"]
            ].map(([value, label], i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="bg-[#232323] border border-gray-700 p-5 rounded-xl"
              >
                <h3 className="text-3xl font-bold text-[#00C853]">{value}</h3>
                <p className="text-sm text-gray-400">{label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT VISUAL BLOCK */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="md:w-1/2 mt-16 md:mt-0 relative"
        >
          {/* Profile Glow */}
          <div className="absolute inset-0 bg-[#FFD600] opacity-20 blur-[120px] rounded-full"></div>

          {/* Main Image Placeholder */}
          <div className="relative w-full flex justify-center ">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-[340px] h-[440px] bg-[#0F0F0F] border border-gray-700 rounded-2xl flex items-center justify-center text-gray-500 "
            >
             <img className="rounded-3xl" src="https://i.pinimg.com/736x/db/c5/82/dbc582cb4a5ef9df9fc7e82e283947b2.jpg" alt="" />
            </motion.div>
          </div>

          {/* Floating Safety Icons */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute top-8 left-8 text-5xl"
          >
            ⚠️
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute bottom-10 right-8 text-5xl"
          >
            🛡️
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}