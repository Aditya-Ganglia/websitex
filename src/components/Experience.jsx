import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function Experience() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 3], ["0%", "-300%"]);

  return (
    <section
      id="experience"
      ref={ref}
      className="relative bg-black/30 text-white "
    >
      {/* SCROLL AREA (controls horizontal animation) */}
      <div className="relative h-[400vh]">
        {/* STICKY CONTAINER */}
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full w-[400vw]"
          >
            {/* PANEL 1 */}
            <div className="w-screen h-full flex items-center justify-center bg-black/30 ">

              <motion.div
                className="max-w-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-6xl font-semibold mb-6">
                  Focus without noise
                </h2>
                <p className="text-white/70 text-lg">
                  Designed to remove distractions and keep you in flow.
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
                  Calm by design
                </h2>
                <p className="text-white/70 text-lg">
                  Visuals that respect your attention and energy.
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
                  Adaptive flow
                </h2>
                <p className="text-white/70 text-lg">
                  Interfaces that move with you, not against you.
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
                  Human experience
                </h2>
                <p className="text-white/70 text-lg">
                  Technology that feels natural and intuitive.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      
    </section>
  );
}

export default Experience;
