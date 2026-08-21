import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

interface SubLink {
  name: string;
  href: string;
}

interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
  subMenu?: SubLink[];
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const isActive = (href: string) => location.pathname === href;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks: NavLink[] = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
    { name: 'TC Records', href: '/tc-records' },
    { name: 'Student Life', href: '/student-life' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed w-full z-100 px-4 md:px-10 transition-all duration-500 ${isScrolled ? 'top-2 md:top-4' : 'top-2 md:top-14'
        }`}
    >
      <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 px-4 lg:px-6 xl:px-10 h-14 md:h-18 rounded-2xl md:rounded-full border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] backdrop-blur-xl ${isScrolled ? 'bg-white/95 shadow-lg' : 'bg-white/70 shadow-sm'
        }`}>
        {/* Logo */}
        <Link to="/" ref={logoRef} className="flex items-center space-x-3 group cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full group-hover:scale-105 transition-transform duration-500 flex items-center justify-center overflow-hidden bg-white shadow-md p-1 border border-primary/20">
              <img src="/siddhant-logo.jpg" alt="Siddhant Glory School Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-base md:text-xl font-fredoka font-bold tracking-tight leading-none">
              <span className="text-[#0A0083] uppercase">Siddhant</span>
              <span className="text-primary ml-1 uppercase">Glory</span>
            </h1>
            <span className="text-[11px] font-fredoka font-semibold text-secondary uppercase tracking-[0.2em] mt-0.5">School • Gwalior</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center lg:space-x-4 xl:space-x-8">
          {navLinks.map((link, index) => (
            <div key={link.name} className="relative group">
              <Link
                to={link.href}
                ref={(el) => { if (el) menuItemsRef.current[index] = el as unknown as HTMLAnchorElement; }}
                className={`py-6 font-quicksand font-bold text-xs xl:text-sm tracking-tight transition-colors flex items-center ${isActive(link.href) ? 'text-primary' : 'text-secondary/80 hover:text-primary'
                  }`}
              >
                {link.name}
                {link.hasDropdown && <ChevronDown size={12} className="ml-1 opacity-50 group-hover:rotate-180 transition-transform" />}
                <span className={`absolute bottom-4 left-0 h-0.5 bg-primary transition-all duration-300 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </Link>

              {/* Dropdown Menu */}
              {link.hasDropdown && link.subMenu && (
                <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                  <div className="bg-white backdrop-blur-xl border border-slate-100 p-2 rounded-2xl shadow-xl min-w-[220px]">
                    {link.subMenu.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.href}
                        className={`flex items-center px-4 py-3 text-xs font-quicksand font-bold rounded-xl transition-all ${isActive(sub.href) ? 'text-primary bg-primary/5' : 'text-secondary/70 hover:text-primary hover:bg-primary/5'
                          }`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        {/* <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
          <Link to="/admission" className="bg-primary text-white px-5 xl:px-7 py-3 xl:py-3.5 rounded-full font-fredoka font-semibold text-[13px] xl:text-md shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5 transition-all active:scale-95 cursor-pointer">
            Addmission Open
          </Link>
        </div> */}

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-secondary"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-100 overflow-hidden shadow-2xl overflow-y-auto max-h-[80vh]"
            data-lenis-prevent
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.href}
                    className={`block text-xl font-fredoka font-bold transition-colors ${isActive(link.href) ? 'text-primary' : 'text-secondary hover:text-primary'
                      }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && link.subMenu && (
                    <div className="mt-4 ml-4 space-y-3 border-l-2 border-slate-100 pl-4">
                      {link.subMenu.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className={`block text-sm font-quicksand font-bold ${isActive(sub.href) ? 'text-primary' : 'text-secondary/60 hover:text-primary'
                            }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button className="w-full bg-primary text-white py-4 rounded-2xl font-fredoka font-bold shadow-lg">
                Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>

  );
};

export default Navbar;
