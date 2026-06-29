import { motion } from 'framer-motion';

const HomeGreeting = () => {
  return (
    <div className="text-center w-full h-full flex flex-col items-center justify-center px-4">
      <motion.h1
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="text-xl md:text-8xl font-black tracking-tight text-gray-900 leading-none mb-6 mt-10 font-poppins"
      >
        Hi!
      </motion.h1>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="text-sm font-bold text-gray-400 tracking-widest uppercase flex flex-col items-center gap-2 mt-40"
      >
        <span>Scroll</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7-7-7" />
        </svg>
      </motion.div>
    </div>
  );
};

export default HomeGreeting;
