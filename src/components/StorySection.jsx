import { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

function StorySection({ product }) {
  const textRef = useRef();
  const [visible, setVisible] = useState(false);
  const controls = useAnimation(); // control floating independently

  // Trigger text fade-in on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (textRef.current) observer.observe(textRef.current);

    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
    };
  }, []);

  // Start floating animation for image
  useEffect(() => {
    controls.start({
      y: [-20, 20], // float up/down
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    });
  }, [controls]);

  // Assign gradients per product id
  const bgGradient =
    product.id === 1
      ? "linear-gradient(135deg, #1A1A2E, #162447)"
      : product.id === 2
      ? "linear-gradient(135deg, #162447, #1F4068)"
      : product.id === 3
      ? "linear-gradient(135deg, #1F4068, #1B1B2F)"
      : "linear-gradient(135deg, #1B1B2F, #0D0D1A)";

  return (
    <>
      <section
        style={{ background: bgGradient }}
        className="h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 text-white"
      >
        {/* Text Section */}
        <div
          ref={textRef}
          className={`max-w-xl transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold transition-transform duration-300 hover:scale-105 hover:text-yellow-300">
            {product.name}
          </h2>
          <p className="mt-4 text-xl text-white/80">{product.tagline}</p>
          <p className="mt-6 text-white/60">{product.description}</p>
        </div>

        {/* Image Section */}
        <div className="mt-10 md:mt-0 md:ml-20">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-64 md:w-96 rounded-xl shadow-lg"
            animate={controls}              // floating animation continues
            whileHover={{ scale: 1.1 }}     // zoom on hover only
            transition={{ duration: 0.3 }}   // smooth zoom
          />
        </div>
      </section>

      {/* CTA Button for last product */}
      {product.id === 4 && (
        <div className="flex justify-center py-10 bg-gray-900">
          <button className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-500 hover:shadow-[0_0_20px_#facc15] transition-all duration-300">
            Explore More
          </button>
        </div>
      )}
    </>
  );
}

export default StorySection;
