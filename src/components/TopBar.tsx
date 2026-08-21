import { Phone, Mail } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="hidden lg:block bg-primary text-white py-2 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-[15px] font-fredoka font-medium  ">
        <div className="flex items-center space-x-6">
          <a href="tel:7773002655" className="flex items-center hover:text-white/80 transition-colors">
            <Phone size={12} className="mr-1.5" />
            <span>7773002655 / 0751-2342655</span>
          </a>
          <a href="mailto:siddhantgloryschool@gmail.com" className="flex items-center hover:text-white/80 transition-colors">
            <Mail size={12} className="mr-1.5" />
            <span>siddhantgloryschool@gmail.com</span>
          </a>
        </div>

        <div className="flex gap-5 items-end text-[15px] leading-tight opacity-90">
          <span>Affiliated to CBSE, New Delhi | Ghosipura, Gwalior</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

