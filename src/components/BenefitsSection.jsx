import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function BenefitsSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Horizontal motion mapping (unchanged)
  const x = useTransform(scrollYProgress, [0, 3], ["0%", "-300%"]);

  return (
    <section
      id="benefits"
      ref={ref}
      className="relative bg-black/30 text-white "
    >
      {/* Scroll container for sticky horizontal animation */}
      <div className="relative h-[500vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full w-[400vw]"
          >
            {/* PANEL 1 */}
            <div className="w-screen h-full flex items-center justify-center bg-black/30">

              <motion.div
                className="max-w-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-6xl font-semibold mb-6">
                  Less cognitive load
                </h2>
                <p className="text-white/70 text-lg">
                  Clean interfaces designed to reduce mental fatigue.
                </p>
              </motion.div>
            </div>

            {/* PANEL 2 */}
            <div className="w-screen h-full flex items-center justify-center bg-black/30 ">

              <motion.div
                className="max-w-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-6xl font-semibold mb-6">
                  Faster decision making
                </h2>
                <p className="text-white/70 text-lg">
                  Information appears only when you need it.
                </p>
              </motion.div>
            </div>

            {/* PANEL 3 */}
            <div className="w-screen h-full flex items-center justify-center bg-black/30 ">

              <motion.div
                className="max-w-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h2 className="text-6xl font-semibold mb-6">
                  Consistent flow state
                </h2>
                <p className="text-white/70 text-lg">
                  Designed to keep you immersed, not interrupted.
                </p>
              </motion.div>
            </div>

            {/* PANEL 4 */}
           <div className="w-screen h-full flex items-center justify-center bg-black/30 ">

              <motion.div
                className="max-w-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <h2 className="text-6xl font-semibold mb-6">
                  Human-first design
                </h2>
                <p className="text-white/70 text-lg">
                  Built around how people think and work.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Optional release space */}
      
    </section>
  );
}

export default BenefitsSection;
