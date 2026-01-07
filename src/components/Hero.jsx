import { motion } from "framer-motion";

function Hero() {
  return (
    <section 
    id="home"
    className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={`${process.env.PUBLIC_URL}/videos/hero.mp4`}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight max-w-4xl"
        >
          Intelligence That Moves With You
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl"
        >
          Transforming off-the-shelf drones into fully autonomous assets.
        </motion.p>
        <button
  className="
    mt-8
    px-8 py-3
    border border-white
    text-white
    font-medium
    rounded-full
    transition-all duration-300
    hover:bg-white
    hover:text-black
  "
>
  Know More
</button>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-10 text-sm tracking-widest text-white/70"
        >
          SCROLL
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
