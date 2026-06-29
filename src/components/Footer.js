const Footer = () => {
  return (
    <footer id="footer" className="text-center bg-gray-500 w-full mt-12 pt-16 pb-10 block">
      <div className="mb-10 max-w-[940px] mx-auto px-5">
        <img
          src="/assets/white-logo-thick.png"
          loading="lazy"
          width="Auto"
          alt="smoothyDEV Logo"
          className="w-[250px] max-w-[50vw] mx-auto"
        />
      </div>
      <div className="text-white text-sm">
        <p>© {new Date().getFullYear()} realSalman. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

