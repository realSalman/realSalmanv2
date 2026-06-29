import { motion } from 'framer-motion';

const HomeAbout = () => {
  return (
    <div className="text-center w-full h-full flex flex-col items-center justify-center px-4 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-black text-gray-900 mb-8 mt-12 font-poppins"
      >

      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 shadow-sm p-6 md:p-10 w-full max-w-3xl mb-12 hover:shadow-md transition-all duration-300"
      >
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: Avatar/Brand Logo */}
          <div className="relative group flex-shrink-0">

          </div>

          {/* Right: Intro Text */}
          <div className="flex-1 text-left space-y-4">
            <h3 className="text-2xl font-bold text-gray-800 font-poppins">
              I'm Salman
            </h3>
            <p className="text-gray-600 font-poppins leading-relaxed">
              full-stack developer
            </p>
            <p className="text-gray-600 font-poppins leading-relaxed">
              I combine robust backend services (Node.js, Express, MongoDB) with smooth, interactive, and highly polished frontends (React, Tailwind CSS) to craft premium digital experiences.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomeAbout;
