import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import Portfolio from './Portfolio';
import Contact from './Contact';
import Footer from '../components/Footer';
import HomeGreeting from '../components/HomeGreeting';
import HomeSkills from '../components/HomeSkills';
import HomeAbout from '../components/HomeAbout';

const sections = ['hi', 'about', 'skills', 'portfolio', 'contact'];

const Home = () => {
  const [activeSection, setActiveSection] = useState('hi');
  const [direction, setDirection] = useState('down');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleNext = useCallback(() => {
    const idx = sections.indexOf(activeSection);
    if (idx < sections.length - 1 && !isAnimating) {
      setDirection('down');
      setIsAnimating(true);
      setActiveSection(sections[idx + 1]);
      setTimeout(() => setIsAnimating(false), 800);
    }
  }, [activeSection, isAnimating]);

  const handlePrev = useCallback(() => {
    const idx = sections.indexOf(activeSection);
    if (idx > 0 && !isAnimating) {
      setDirection('up');
      setIsAnimating(true);
      setActiveSection(sections[idx - 1]);
      setTimeout(() => setIsAnimating(false), 800);
    }
  }, [activeSection, isAnimating]);

  const checkBoundary = (dir) => {
    const container = document.getElementById('active-scroll-container');
    if (!container) return true;

    const isAtTop = container.scrollTop <= 5;
    const isAtBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 5;

    if (dir === 'up' && isAtTop) return true;
    if (dir === 'down' && isAtBottom) return true;

    return false;
  };

  useEffect(() => {
    let touchStartY = 0;

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (isAnimating) return;

      const touchEndY = e.touches[0].clientY;
      const diffY = touchStartY - touchEndY;

      if (Math.abs(diffY) > 50) {
        if (diffY > 0) {
          if (checkBoundary('down')) {
            if (e.cancelable) e.preventDefault();
            handleNext();
          }
        } else {
          if (checkBoundary('up')) {
            if (e.cancelable) e.preventDefault();
            handlePrev();
          }
        }
      }
    };

    const handleWheel = (e) => {
      if (isAnimating) return;

      const container = document.getElementById('active-scroll-container');
      if (container) {
        const isAtBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 10;
        const isAtTop = container.scrollTop <= 10;

        if (e.deltaY > 5 && !isAtBottom) {
          return;
        }
        if (e.deltaY < -5 && !isAtTop) {
          return;
        }
      }

      e.preventDefault();

      if (e.deltaY > 5) {
        handleNext();
      } else if (e.deltaY < -5) {
        handlePrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeSection, isAnimating, handleNext, handlePrev]);

  const slideVariants = {
    initial: (direction) => ({
      y: direction === 'down' ? '100vh' : '-100vh',
      opacity: 0
    }),
    animate: {
      y: 0,
      opacity: 1
    },
    exit: (direction) => ({
      y: direction === 'down' ? '-100vh' : '100vh',
      opacity: 0
    })
  };

  return (
    <div className="home-page animate-fadeIn min-h-screen bg-gray-300 relative overflow-hidden">

      {/* Full screen slideshow container */}
      <div className="fixed inset-0 z-40 bg-gray-300 overflow-hidden">
        <AnimatePresence custom={direction}>
          {activeSection === 'hi' && (
            <motion.div
              key="hi"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gray-300 px-4"
            >
              <HomeGreeting />
            </motion.div>
          )}

          {activeSection === 'about' && (
            <motion.div
              key="about"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gray-300 px-4"
            >
              <HomeAbout />
            </motion.div>
          )}

          {activeSection === 'skills' && (
            <motion.div
              key="skills"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gray-300 px-4"
            >
              <HomeSkills />
            </motion.div>
          )}

          {activeSection === 'portfolio' && (
            <motion.div
              key="portfolio"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full bg-gray-300"
            >
              <div id="active-scroll-container" className="w-full h-full overflow-y-auto no-scrollbar">
                <Portfolio />
              </div>
            </motion.div>
          )}

          {activeSection === 'contact' && (
            <motion.div
              key="contact"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full bg-gray-300"
            >
              <div id="active-scroll-container" className="w-full h-full overflow-y-auto no-scrollbar">
                <Contact />
                <Footer />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default Home;
