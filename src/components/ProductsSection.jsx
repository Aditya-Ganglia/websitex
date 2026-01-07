import { motion } from "framer-motion";

function ProductsSection() {
  return (
    <section
  id="products"
  className="relative h-screen flex items-center bg-black/30 text-white  overflow-hidden"
>
      <div className="container mx-auto px-10 flex flex-col md:flex-row items-center justify-between gap-16">

        {/* LEFT — TEXT */}
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-light tracking-tight leading-tight">
            Intelligence,<br />shaped for humans.
          </h2>

          <p className="mt-6 text-lg text-white/70">
            We design AI products that blend seamlessly into real-world
            workflows — quiet, powerful, and purpose-built.
          </p>

          <button
            className="mt-10 px-8 py-3 border border-white text-white rounded-full
                       transition-all duration-500 ease-out
                       hover:bg-white hover:text-black hover:scale-105"
          >
            Know More →
          </button>
        </div>

        {/* RIGHT — VISUAL */}
        <motion.div
          className="w-72 md:w-96"
          animate={{ y: [-15, 15] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.08,
            transition: { duration: 0.4 },
          }}
        >
          <img
            src="/product.png"  // replace with your actual product image
            alt="Product Visual"
            className="rounded-xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default ProductsSection;
