import { useState, useEffect } from "react";

function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6 md:px-20 overflow-hidden">
  {/* Floating shapes */}
  <div className="absolute w-72 h-72 bg-yellow-400/20 rounded-full top-10 left-10 animate-float-slow"></div>
  <div className="absolute w-64 h-64 bg-pink-500/20 rounded-full bottom-20 right-16 animate-float-slower"></div>
  <div className="absolute w-40 h-40 bg-indigo-400/20 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float-slow"></div>

  {/* Hero content */}
  <h1
    className={`text-5xl md:text-6xl font-bold mb-6 text-center transition-all duration-1000 
      ${visible ? "opacity-100 translate-y-0 animate-float" : "opacity-0 translate-y-6"}`}
  >
    Welcome to Website X
  </h1>
  <p
    className={`text-xl md:text-2xl text-center text-white/80 max-w-2xl transition-all duration-1000 delay-300 
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
  >
    Products that feel less like technology and more like experiences.
    Scroll to discover four carefully crafted products designed to
    elevate how you live, work, and focus.
  </p>
</section>
  );
}

export default Hero;
