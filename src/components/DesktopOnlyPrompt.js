import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DesktopOnlyPrompt = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      // Trigger if screen width is less than 1024px
      setIsMobile(window.innerWidth < 1024);
    };

    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="fixed inset-0 z-[9999999] flex flex-col items-center justify-center bg-zinc-950 text-white p-6 text-center select-none">
      <div className="max-w-md flex flex-col items-center">

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-zinc-400 font-poppins leading-relaxed mb-8 text-sm md:text-base px-2"
        >
          got no time to code for mobile responsiveness
          <br />
          turn on desktop mode 😭
        </motion.p>

      </div>
    </div>
  );
};

export default DesktopOnlyPrompt;
