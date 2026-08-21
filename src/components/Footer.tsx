import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-12 pb-8 relative z-20">
      {/* Curved SVG Top Boundary */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[99%] pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]"
        >
          <defs>
         
          </defs>
          <path
            d="M0,120 C360,0 1080,0 1440,120 L1440,120 L0,120 Z"
            fill="var(--color-secondary)"
          />
          <path
            d="M0,120 C360,0 1080,0 1440,120"
            stroke="url(#footer-grad)"
            strokeWidth="8"
            fill="none"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24 mb-12">

          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-4 group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-2 shadow-xl  transition-transform duration-500">
                <img src="/siddhant-logo.jpg" alt="Siddhant Glory School Logo" className="w-full h-full rounded-full object-contain" />
              </div>
            
              <div className="flex flex-col">
              <span className="text-2xl font-fredoka font-bold text-white tracking-tight uppercase">SIDDHANT GLORY SCHOOL</span>
              <span className="text-primary font-fredoka font-bold text-xs uppercase tracking-widest">Ghosipura, Gwalior</span>
              </div>
            </Link>
            <p className="text-slate-400 font-quicksand font-medium text-base leading-relaxed max-w-sm">
              Established under Siddhant Glory Educational Society. Empowering young minds through CBSE education, moral values, and day-cum-boarding infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-fredoka font-bold text-2xl uppercase tracking-widest relative inline-block pb-2">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="grid grid-cols-1 gap-3">
              {[
                { name: 'Home', link: '/' },
                { name: 'About Us', link: '/about-us' },
                { name: 'Mandatory Disclosure', link: '/mandatory-disclosure' },
                { name: 'TC Records', link: '/tc-records' },
                { name: 'Gallery', link: '/gallery' },
                { name: 'Contact Us', link: '/contact-us' }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    className="text-slate-400 hover:text-primary flex items-center group transition-all duration-300 font-quicksand font-bold relative"
                  >
                    <ArrowRight size={16} className="absolute -left-6 opacity-0 group-hover:left-0 group-hover:opacity-100 transition-all duration-300" />
                    <span className="group-hover:pl-6 transition-all duration-300">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="space-y-6">
            <h3 className="font-fredoka font-bold text-2xl uppercase tracking-widest relative inline-block pb-2">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-5 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shrink-0">
                  <MapPin size={22} />
                </div>
                <span className="text-slate-400 font-quicksand font-bold text-sm leading-relaxed flex-1">
                  Near Ghosipura Station Rd, Shri Vihar Colony, Ghosipura, Gwalior, Madhya Pradesh 474012
                </span>
              </li>
              <li className="flex items-center space-x-5 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shrink-0">
                  <Phone size={22} />
                </div>
                <a href="tel:7773002655" className="text-slate-400 hover:text-primary font-quicksand font-bold text-sm transition-colors">
                  7773002655 / 0751-2342655
                </a>
              </li>
              <li className="flex items-center space-x-5 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shrink-0">
                  <Mail size={22} />
                </div>
                <a href="mailto:siddhantgloryschool@gmail.com" className="text-slate-400 hover:text-primary font-quicksand font-bold text-sm transition-colors">
                  siddhantgloryschool@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-slate-500 font-quicksand font-bold text-sm text-center md:text-left">
            © {currentYear} Siddhant Glory School, Gwalior. Managed by Siddhant Glory Educational Society. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 text-slate-500 font-quicksand font-bold text-xs">
            {/* <div className="border-l border-white/10 pl-8">
              Designed & Developed by <span className="text-primary hover:text-white transition-colors cursor-pointer">Adryter</span>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
