const Footer = () => {
  return (
    <footer className="py-8 text-center border-t border-white/5">
      <p className="text-white/40 text-sm">
        © {new Date().getFullYear()} Sadam Hussain. All rights reserved. <br/>
        Built with React & Tailwind CSS.
      </p>
    </footer>
  );
};

export default Footer;
