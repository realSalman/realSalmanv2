import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const playerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isButtonClick = event.target.closest('.music-toggle-btn');
      if (playerRef.current && !playerRef.current.contains(event.target) && !isButtonClick) {
        setIsPlayerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => {
    if (path === '/home' && location.pathname === '/') return true;
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isHomeActive = isActive('/home') || location.pathname === '/';

  return (
    <div className="fixed top-4 left-0 right-0 z-[1000] flex justify-center pointer-events-none px-4 main-navigation-wrapper">
      <header
        role="banner"
        className="pointer-events-auto bg-white backdrop-blur-md border border-gray-200/50 shadow-xl rounded-2xl h-[70px] w-full max-w-6xl relative"
      >
        <div className="text-white flex justify-between lg:justify-start items-center w-full h-full px-6">
          <Link
            to="/home"
            className="block w-[160px] max-w-[40%] h-8 my-auto bg-no-repeat bg-contain transition-all"
            style={{
              backgroundImage: isHomeActive
                ? 'url(/assets/main-logo.png)'
                : 'url(/assets/logo_black.png)',
              backgroundPosition: 'left'
            }}
          >
          </Link>
          <nav
            role="navigation"
            className={`${isMenuOpen
              ? 'flex flex-col items-center justify-center absolute top-[calc(100%+10px)] left-0 right-0 bg-white shadow-xl rounded-2xl py-5 px-5 z-50 animate-slideDown border border-gray-100'
              : 'hidden lg:flex text-right flex-1 items-center justify-end'
              }`}
          >
            <Link
              to="/blogs"
              className={`text-black font-poppins text-lg font-medium no-underline py-2 inline-block transition-colors hover:text-gray-500 ${isActive('/blogs') ? 'text-gray-500' : ''
                } lg:ml-8 lg:my-0 my-2.5 py-3.5 lg:py-2 block lg:inline-block border-b lg:border-b-0 border-gray-200 ${isMenuOpen ? 'mx-auto text-center' : 'ml-8'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              BLOGS
            </Link>
            <Link
              to="/portfolio"
              className={`text-black font-poppins text-lg font-medium no-underline py-2 inline-block transition-colors hover:text-gray-500 ${isActive('/portfolio') ? 'text-gray-500' : ''
                } lg:ml-8 lg:my-0 my-2.5 py-3.5 lg:py-2 block lg:inline-block border-b lg:border-b-0 border-gray-200 ${isMenuOpen ? 'mx-auto text-center' : 'ml-8'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              PROJECTS
            </Link>
            <Link
              to="/contact"
              className={`text-black font-poppins text-lg font-medium no-underline py-2 inline-block transition-colors hover:text-gray-500 ${isActive('/contact') ? 'text-gray-500' : ''
                } lg:ml-8 lg:my-0 my-2.5 py-3.5 lg:py-2 block lg:inline-block border-b lg:border-b-0 border-gray-200 ${isMenuOpen ? 'mx-auto text-center' : 'ml-8'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              CONTACT
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsPlayerOpen(!isPlayerOpen);
              }}
              className={`music-toggle-btn flex items-center justify-center gap-2 text-black font-poppins text-lg font-medium bg-transparent border-none cursor-pointer py-2 transition-colors hover:text-[#1DB954] lg:ml-8 lg:my-0 my-2.5 py-3.5 lg:py-2 block lg:inline-block border-b lg:border-b-0 border-gray-200 ${isMenuOpen ? 'mx-auto text-center w-full' : 'ml-8'
                } ${isPlayerOpen ? 'text-[#1DB954]' : ''}`}
            >
              <svg className="w-5 h-5 inline-block align-middle" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.893-.982-.336.075-.668-.135-.744-.47-.076-.336.135-.668.47-.743 3.856-.88 7.15-.51 9.82 1.13.296.178.387.563.207.858zm1.225-2.72c-.227.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.077-1.182-.413.125-.847-.107-.972-.52-.125-.413.107-.847.52-.972 3.67-1.114 8.24-.57 11.343 1.336.368.228.487.708.26 1.076zm.105-2.81c-3.258-1.935-8.625-2.115-11.724-1.173-.5.15-1.025-.133-1.177-.633-.15-.5.133-1.025.633-1.177 3.585-1.087 9.516-.88 13.266 1.347.45.267.6.845.333 1.295-.267.45-.845.6-1.295.333z" />
              </svg>
              <span className="align-middle">MUSIC</span>
            </button>

          </nav>

          <button
            type="button"
            className="lg:hidden bg-transparent border-none cursor-pointer p-2 text-2xl transition-transform duration-300 hover:scale-110 active:scale-95"
            aria-label="Toggle menu"
            onClick={toggleMenu}
          >
            <div className="w-6 h-6 block relative">
              <svg
                className={`w-6 h-6 text-black absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`w-6 h-6 text-black absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </button>
        </div>

        {/* Floating Card */}
        <motion.div
          ref={playerRef}
          initial={false}
          animate={{
            opacity: isPlayerOpen ? 1 : 0,
            y: isPlayerOpen ? 0 : 10,
            scale: isPlayerOpen ? 1 : 0.95,
          }}
          transition={{ duration: 0.2 }}
          style={{
            pointerEvents: isPlayerOpen ? 'auto' : 'none',
            visibility: isPlayerOpen ? 'visible' : 'hidden',
          }}
          className="absolute right-6 top-[calc(100%+10px)] w-[360px] max-w-[calc(100vw-2rem)] bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/50 p-4 z-50 pointer-events-auto no-trail"
        >
          <div className="flex justify-between items-center mb-3 px-1">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#1DB954]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.893-.982-.336.075-.668-.135-.744-.47-.076-.336.135-.668.47-.743 3.856-.88 7.15-.51 9.82 1.13.296.178.387.563.207.858zm1.225-2.72c-.227.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.077-1.182-.413.125-.847-.107-.972-.52-.125-.413.107-.847.52-.972 3.67-1.114 8.24-.57 11.343 1.336.368.228.487.708.26 1.076zm.105-2.81c-3.258-1.935-8.625-2.115-11.724-1.173-.5.15-1.025-.133-1.177-.633-.15-.5.133-1.025.633-1.177 3.585-1.087 9.516-.88 13.266 1.347.45.267.6.845.333 1.295-.267.45-.845.6-1.295.333z" />
              </svg>
              <span className="font-poppins text-xs font-bold uppercase tracking-wider text-gray-500">My Playlist</span>
            </div>
            <button
              onClick={() => setIsPlayerOpen(false)}
              className="text-gray-400 hover:text-black transition-colors"
              aria-label="Close player"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <iframe
            data-testid="embed-iframe"
            title="Spotify Playlist Desktop Popover"
            src="https://open.spotify.com/embed/playlist/12EBNwfmgYT7iuqIOXZlZ9?utm_source=generator&theme=0"
            width="100%"
            height="156"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl shadow-inner border border-gray-100"
          ></iframe>
        </motion.div>
      </header>
    </div>
  );
};

export default Navigation;
