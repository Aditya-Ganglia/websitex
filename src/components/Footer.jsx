function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left: Navigation Links */}
        <div className="flex flex-wrap gap-6 text-gray-300 font-medium text-lg justify-center md:justify-start">
          <a
            href="#home"
            className="hover:text-white transform hover:scale-110 transition-transform duration-300"
          >
            Home
          </a>
          <a
            href="#products"
            className="hover:text-white transform hover:scale-110 transition-transform duration-300"
          >
            Products
          </a>
          <a
            href="#benefits"
            className="hover:text-white transform hover:scale-110 transition-transform duration-300"
          >
            Benefits
          </a>
        </div>

        {/* Center: Logo */}
        <div className="text-2xl font-bold tracking-wider text-white text-center md:text-center">
          WEBSITEX
        </div>

        {/* Right: Copyright */}
        <div className="text-gray-400 text-sm text-center md:text-right">
          Copyright © 2026 WEBSITEX. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
