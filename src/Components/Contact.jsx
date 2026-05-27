import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="w-full bg-[#111314] text-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Let's <span className="text-[#00C853]">Connect</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE — Contact Info / Branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#1A1C1F] border border-white/10 rounded-2xl p-10 shadow-lg
                       hover:shadow-[#00C853]/20 transition-all"
          >
            <h3 className="text-3xl font-bold mb-4">Let's Talk Safety</h3>
            <p className="text-gray-400 leading-relaxed mb-10">
              Whether you're looking to improve workplace safety, reduce incidents,
              build compliance frameworks, or need expert EHS consultation — I'm here to help.
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-lg font-semibold">yourmail@gmail.com</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="text-lg font-semibold">+91 9876543210</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-lg font-semibold">India · Available Worldwide</p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-10">
              <button className="w-10 h-10 rounded-lg bg-[#0F1112] border border-white/10
                                 flex items-center justify-center hover:border-[#00C853] transition">
                <i className="fa-brands fa-linkedin-in text-[#00C853]"></i>
              </button>
              <button className="w-10 h-10 rounded-lg bg-[#0F1112] border border-white/10
                                 flex items-center justify-center hover:border-[#00C853] transition">
                <i className="fa-brands fa-instagram text-[#00C853]"></i>
              </button>
              <button className="w-10 h-10 rounded-lg bg-[#0F1112] border border-white/10
                                 flex items-center justify-center hover:border-[#00C853] transition">
                <i className="fa-brands fa-github text-[#00C853]"></i>
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#1A1C1F]/70 backdrop-blur-xl border border-[#00C853]/20 
                       p-10 rounded-2xl shadow-xl"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="space-y-6">

                <div>
                  <label className="text-sm text-gray-300">Your Name</label>
                  <input
                    required
                    className="w-full mt-1 px-4 py-3 bg-[#0D0F10] border border-white/10 
                               rounded-lg text-white focus:border-[#00C853] outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300">Your Email</label>
                  <input
                    required
                    type="email"
                    className="w-full mt-1 px-4 py-3 bg-[#0D0F10] border border-white/10 
                               rounded-lg text-white focus:border-[#00C853] outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300">Message</label>
                  <textarea
                    required
                    rows="4"
                    className="w-full mt-1 px-4 py-3 bg-[#0D0F10] border border-white/10 
                               rounded-lg text-white focus:border-[#00C853] outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#00C853] text-black text-lg font-semibold 
                             rounded-lg shadow-lg hover:shadow-[#00C853]/30 
                             transition-all"
                >
                  Send Message
                </button>

                {sent && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-[#00C853] mt-4 font-medium"
                  >
                    Message Sent Successfully ✔
                  </motion.p>
                )}

              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}