import { motion } from 'framer-motion';
import { ArrowRight, Star, GraduationCap } from 'lucide-react';

const slide = {
  image: "/Siddharth-Sxhool.jpg",
  tagline: "Welcome to Siddhant Glory School ",
  title: "Shape Your Child's Future With Excellence",
  desc: "Providing quality CBSE education from Nursery to Class 12 with state-of-the-art residential & day-boarding facilities.",
  color: "from-[#FF4757] to-[#D63031]",
  accentColor: "#FF4757",
  stats: [
    { label: "Established", value: "1986" },
    { label: "Affiliation", value: "CBSE" },
    { label: "Campus", value: "Smart Labs" }
  ]
};

const Hero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen w-full bg-[#2D3436] overflow-hidden pt-16 md:pt-20">
      {/* Full bleed backdrop image */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover scale-105 animate-ken-burns blur-md"
        />
        {/* Modern rich gradients for dark theme contrast & readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3436]/90 via-[#2D3436]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436] via-transparent to-transparent opacity-85 z-10" />
      </div>

      {/* Main Content Area */}
      <div className="relative h-full w-full flex items-center z-10 px-6 sm:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column (Text Details) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">


            {/* Animated Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white text-3xl sm:text-5xl lg:text-6xl font-fredoka font-bold leading-tight mt-5 drop-shadow-xl"
            >
              {slide.title.split(' ').map((word, idx) => {
                const highlightWords = ["Future", "Excellence", "Nurturing", "Holistic", "Modern"];
                const isHighlighted = highlightWords.some(hw => word.toLowerCase().includes(hw.toLowerCase()));
                return (
                  <span
                    key={idx}
                    className={isHighlighted ? "text-primary drop-shadow-[0_0_15px_rgba(83,114,124,0.4)]" : ""}
                  >
                    {word}{' '}
                  </span>
                );
              })}
            </motion.h1>

            {/* Slide Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/80 font-quicksand font-semibold text-sm sm:text-base md:text-lg mt-5 max-w-xl leading-relaxed"
            >
              {slide.desc}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {/* Admissions Open */}
              <a
                href="#admissions"
                className="relative group overflow-hidden bg-primary text-white px-7 py-3.5 rounded-full font-fredoka font-bold text-base md:text-lg shadow-[0_8px_30px_rgba(83,114,124,0.4)] hover:shadow-[0_8px_35px_rgba(83,114,124,0.6)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5"
              >
                <span className="relative z-10">Admissions Open 2026-27</span>
                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#628591] to-[#53727C] opacity-0  transition-opacity duration-500 rounded-full" />
              </a>

              {/* Explore Campus */}
              <a
                href="#about"
                className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 hover:border-white hover:bg-white hover:text-[#2D3436] px-7 py-3.5 rounded-full font-fredoka font-bold text-base md:text-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
              >
                <span>Explore Campus</span>
              </a>
            </motion.div>

            {/* Mini Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 border-t border-white/10 mt-10 pt-6 max-w-xl"
            >
              {slide.stats.map((stat, sIdx) => (
                <div key={sIdx} className="flex flex-col">
                  <span className="text-[#FFCE3E] font-fredoka font-bold text-lg md:text-xl">{stat.value}</span>
                  <span className="text-white/60 font-quicksand font-bold text-[10px] md:text-xs uppercase tracking-wider mt-0.5">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column (Double-Frame Showcase) */}
          <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-md aspect-square"
            >
              {/* Decorative Rotated Frame */}
              <div className="absolute inset-0 border-[3px] border-[#FFCE3E] rounded-[2.5rem] rotate-3 translate-x-2.5 translate-y-2.5 opacity-80" />

              {/* Outer Glow Backdrop */}
              <div className="absolute w-[110%] h-[110%] bg-gradient-to-tr from-primary/20 to-transparent blur-3xl -z-10 rounded-full" />

              {/* Main Image Frame */}
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden border-[6px] border-white shadow-2xl relative bg-[#2D3436]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700"
                />
                {/* Shadow Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Badge 1 - Top Left */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-6 bg-white/95 border border-white/20 p-3 rounded-2xl shadow-xl flex items-center gap-2.5 max-w-[190px] backdrop-blur-md text-secondary"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-primary shrink-0">
                  <Star className="fill-current w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-fredoka font-bold text-xs text-[#2D3436] leading-tight">Academic Honor</h4>
                  <p className="font-quicksand text-[9px] text-[#2D3436]/60 font-bold leading-none mt-0.5">Top-Tier School</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 - Bottom Right */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute -bottom-4 -right-6 bg-white/95 border border-white/20 p-3 rounded-2xl shadow-xl flex items-center gap-2.5 max-w-[190px] backdrop-blur-md text-secondary"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <GraduationCap className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-fredoka font-bold text-xs text-[#2D3436] leading-tight">CBSE Affiliated</h4>
                  <p className="font-quicksand text-[9px] text-[#2D3436]/60 font-bold leading-none mt-0.5">Nursery to Class 12</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
