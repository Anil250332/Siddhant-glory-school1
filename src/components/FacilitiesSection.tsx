import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { 
  ChevronLeft, 
  ChevronRight, 
  Monitor, 
  BookOpen, 
  History, 
  Heart,
  ArrowUpRight
} from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const facilities = [
  {
    title: "Indoor & Outdoor Activities",
    tag: "Recreation",
    description: "Extensive playgrounds and indoor arenas fostering physical growth, team spirit, and sportsmanship.",
    image: "/images/home4.JPG",
    color: "primary"
  },
  {
    title: "Labs & Library",
    tag: "Academics",
    description: "State-of-the-art scientific laboratories and an exhaustive library collection to fuel academic curiosity.",
    image: "/images/hpme3.JPG",
    color: "secondary"
  },
  {
    title: "Smart Classrooms",
    tag: "Innovation",
    description: "Digitally integrated spaces equipped with audio-visual tools to make complex learning simple.",
    image: "/images/home5.jpg",
    color: "accent"
  },
  {
    title: "Boarding Facilities",
    tag: "Campus Life",
    description: "A secure, comfortable, and nurturing day-boarding and full boarding environment for holistic care.",
    image: "/images/home6.jpg",
    color: "kid-green"
  }
];

// Helper maps for badge and button coloring on hover
const badgeColorMap: Record<string, string> = {
  primary: "bg-primary/80 text-white border-primary/30",
  secondary: "bg-secondary/80 text-white border-secondary/30",
  accent: "bg-accent/90 text-slate-800 border-accent/30",
  "kid-green": "bg-kid-green/80 text-white border-kid-green/30"
};

const buttonHoverMap: Record<string, string> = {
  primary: "group-hover:bg-primary group-hover:border-primary group-hover:text-white",
  secondary: "group-hover:bg-secondary group-hover:border-secondary group-hover:text-white",
  accent: "group-hover:bg-accent group-hover:border-accent group-hover:text-slate-800",
  "kid-green": "group-hover:bg-kid-green group-hover:border-kid-green group-hover:text-white"
};


const FacilitiesSection = () => {
  const sectionRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  return (
    <section 
      ref={sectionRef} 
      className="py-20 px-6 md:px-12 bg-soft-bg overflow-hidden relative"
    >
      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* Header Area */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between mb-16 gap-12">
          {/* Left: Title & Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="xl:w-1/2 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-fredoka font-bold text-secondary leading-tight">
                Infrastructure <br />
                <span className="text-primary italic">Designed for Growth.</span>
              </h2>
              <div className="w-24 h-2 bg-primary rounded-full"></div>
            </div>
            <p className="text-slate-600 font-quicksand text-lg md:text-xl leading-relaxed max-w-2xl">
              Our infrastructure provides students with not just academic space for intellectual refinement, but also dedicated zones for <b>recreation, rest, and extra-curricular activities</b> vital for all-round development.
            </p>
          </motion.div>

          {/* Right: Features Grid & Nav */}
          <div className="xl:w-1/2 space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Monitor, title: "Networked Multi-media", desc: "A digital universe for programming and design." },
                { icon: BookOpen, title: "The Nerve Center", desc: "A well-stocked library for multi-disciplinary research." },
                { icon: History, title: "Educational Excursions", desc: "Vital real-world exposure beyond the classroom." },
                { icon: Heart, title: "Joint Celebrations", desc: "Fostering belonging and community brotherhood." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="p-6 bg-white rounded-3xl border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-20px_rgba(255,107,53,0.15)] hover:border-primary/30 transition-all duration-500 group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-primary text-primary group-hover:text-white transition-all duration-500  group-hover:shadow-lg group-hover:shadow-primary/30">
                      <item.icon size={28} />
                    </div>
                    <div className="space-y-2 pt-1">
                      <h4 className="font-fredoka font-bold text-secondary text-lg group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-500 font-quicksand leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between sm:justify-end items-center space-x-6">
              <span className="font-quicksand font-bold text-slate-400 text-sm uppercase tracking-widest hidden md:block">Scroll to explore</span>
              <div className="flex space-x-4">
                <motion.button
                  ref={prevRef}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-slate-200 flex items-center justify-center text-secondary hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                >
                  <ChevronLeft size={24} />
                </motion.button>
                <motion.button
                  ref={nextRef}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary flex items-center justify-center text-white hover:bg-secondary transition-all duration-300 shadow-xl shadow-primary/20 cursor-pointer relative group"
                >
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20 group-hover:hidden"></div>
                  <ChevronRight size={24} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            speed={1000}
            grabCursor={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            onBeforeInit={(swiper) => {
              // @ts-expect-error: Swiper navigation elements are assigned after init
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-expect-error: Swiper navigation elements are assigned after init
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 2, spaceBetween: 30 },
              1280: { slidesPerView: 3, spaceBetween: 40 },
            }}
            className="facilities-swiper pb-20!"
          >
            {facilities.map((facility, index) => (
              <SwiperSlide key={index}>
                <div className="relative pt-6 pb-20 px-2 sm:px-4 group">
                  {/* Card Container with custom shape and shadow */}
                  <div className="relative h-[400px] sm:h-[450px] md:h-[500px] rounded-3xl md:rounded-4xl overflow-hidden transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-2 bg-white">
                    {/* Main Image */}
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    {/* Top Tag / Category Badge */}
                    <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                      <span className={`px-4 py-2 rounded-full font-quicksand font-bold text-xs uppercase tracking-wider backdrop-blur-md border flex items-center gap-1.5 shadow-sm ${badgeColorMap[facility.color] || 'bg-white/30 text-white'}`}>
                        {facility.tag}
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-all"></div>

                    {/* Content */}
                    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end z-10">
                      <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out space-y-3 max-w-[80%]">
                        <h3 className="text-2xl md:text-3xl font-fredoka font-bold text-white leading-tight">
                          {facility.title}
                        </h3>
                        <p className="text-white/80 font-quicksand text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3 leading-relaxed">
                          {facility.description}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Floating Button */}
                    <button 
                      className={`absolute bottom-6 right-6 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white text-secondary flex items-center justify-center shadow-lg transition-all duration-500 cursor-pointer border border-slate-100 z-20 ${buttonHoverMap[facility.color] || 'group-hover:bg-primary group-hover:text-white'}`}
                    >
                      <ArrowUpRight className="w-5 h-5 md:w-7 md:h-7 transition-transform duration-500 group-hover:rotate-45" />
                    </button>
                  </div>


                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .facilities-swiper .swiper-pagination-bullet {
          background: #2D3436;
          opacity: 0.2;
          transition: all 0.3s ease;
        }
        .facilities-swiper .swiper-pagination-bullet-active {
          background: #F16334 !important;
          width: 30px;
          border-radius: 10px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default FacilitiesSection;
