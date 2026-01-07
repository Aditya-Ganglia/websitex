import { motion } from "framer-motion";

function ContactUs() {
  return (
    <section
      id="contact"
      className="relative h-screen flex items-center bg-black/30 text-white  overflow-hidden"
    >
      <div className="max-w-6xl w-full flex flex-col md:flex-row gap-10">
        {/* Left: Message Box */}
        <motion.div
          className="flex-1 border-2 border-white/40 rounded-xl p-6 md:p-10 h-96 md:h-auto bg-white/5"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <textarea
            placeholder="Your Message"
            className="w-full h-full bg-transparent text-white placeholder-white/70 p-4 rounded-lg resize-none border-none outline-none"
          />
        </motion.div>

        {/* Right: Form Fields */}
        <motion.div
          className="flex-1 flex flex-col gap-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Title */}
          <div className="mb-6">
            <h2 className="text-5xl font-bold mb-2">How we can help you?</h2>
            <p className="text-white/70 text-lg">
              Fill out the form and we'll be in touch soon!
            </p>
          </div>

          {/* Form Fields */}
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-lg bg-white/5 text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none transition"
          />
          <input
            type="email"
            placeholder="Your Email Address"
            className="p-4 rounded-lg bg-white/5 text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none transition"
          />
          <input
            type="text"
            placeholder="Your Subject"
            className="p-4 rounded-lg bg-white/5 text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none transition"
          />

          {/* Submit Button */}
          <button className="mt-4 bg-transparent border-2 border-white text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-white hover:text-black transition-all duration-300 w-max">
            Send Message
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactUs;
