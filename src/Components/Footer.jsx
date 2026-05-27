import { motion } from "framer-motion";

export default function Footer() {
  const socials = [
    { icon: "fa-brands fa-linkedin-in", link: "#" },
    { icon: "fa-brands fa-instagram", link: "#" },
    { icon: "fa-brands fa-github", link: "#" },
    { icon: "fa-brands fa-twitter", link: "#" },
  ];

  return (
    <footer className="w-full bg-[#0C0E0F] text-white pt-20 pb-10 px-6 md:px-10 border-t border-white/10">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">

        {/* BRAND */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-3 tracking-wide">
            HSE<span className="text-[#00C853]">Portfolio</span>
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm">
            Safety isn't a checkbox—it's my mission.  
            I build safer workplaces with compliance, strategy,  
            and strong safety culture.
          </p>

          {/* Socials */}
          <div className="flex gap-4 mt-6">
            {socials.map((s, index) => (
              <motion.a
                key={index}
                href={s.link}
                whileHover={{ scale: 1.12 }}
                className="w-10 h-10 flex items-center justify-center rounded-lg 
                           bg-[#111314] border border-white/10 
                           hover:border-[#00C853] transition-all"
              >
                <i className={`${s.icon} text-[#00C853] text-lg`}></i>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            {["About Me", "Experience", "Projects", "Certifications", "Contact"].map((l) => (
              <li key={l} className="hover:text-[#00C853] transition cursor-pointer">
                {l}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
          
          <p className="text-gray-300 text-sm mb-3">
            📍 India · Available Worldwide
          </p>
          <p className="text-gray-300 text-sm mb-3">
            📧 yourmail@gmail.com
          </p>
          <p className="text-gray-300 text-sm">
            📞 +91 9876543210
          </p>
        </motion.div>

      </div>

      {/* Bottom Bar */}
      <div className="mt-16 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} HSE Portfolio. All Rights Reserved.
      </div>
    </footer>
  );
}