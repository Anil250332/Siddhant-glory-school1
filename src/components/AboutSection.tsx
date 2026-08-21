import { motion } from 'framer-motion';
import { LayoutGrid, BookOpen, ShieldCheck, Palette, Calendar, GraduationCap } from 'lucide-react';

const imgAbout1 = "/Siddharth-Sxhool.jpg";

const features = [
  { 
    icon: <LayoutGrid size={24} />, 
    title: "Day & Boarding",
    desc: "Premium residential & day scholar facilities from Nursery to Class 12."
  },
  { 
    icon: <BookOpen size={24} />, 
    title: "Smart Classes",
    desc: "Audio-visual learning and state-of-the-art computer & science labs."
  },
  { 
    icon: <ShieldCheck size={24} />, 
    title: "CBSE Curriculum",
    desc: "Academic excellence driven by standardized national education boards."
  },
  { 
    icon: <Palette size={24} />, 
    title: "Sports & Arts",
    desc: "Holistic growth with regular co-curricular programs & physical sports."
  },
];

const AboutSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-10 left-[-5%] w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Bento Grid (Glitch-Free & Professional) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 auto-rows-[140px] md:auto-rows-[150px] items-stretch p-2">
            
            {/* Main Campus Image (Span 8 cols, 2 rows) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01 }}
              className="col-span-8 row-span-2 rounded-[2rem] overflow-hidden border border-slate-100 shadow-lg relative bg-slate-50"
            >
              <img 
                src={imgAbout1} 
                alt="Siddhant Glory School Campus" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
              <div className="absolute bottom-4 left-5 text-white z-20 font-fredoka font-bold text-sm sm:text-base">
                Main Campus Building
              </div>
            </motion.div>

            {/* Stats Card: 37+ Years (Span 4 cols, 1 row) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -3 }}
              className="col-span-4 bg-primary text-white p-5 rounded-[2rem] flex flex-col justify-between shadow-lg"
            >
              <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
                <Calendar size={18} className="text-white" />
              </div>
              <div>
                <h4 className="font-fredoka font-bold text-2xl sm:text-3xl">37+</h4>
                <p className="font-quicksand font-bold text-[10px] sm:text-xs uppercase tracking-wider opacity-90 mt-0.5">Years of Legacy</p>
              </div>
            </motion.div>

            {/* Secondary Image: Legacy (Span 4 cols, 1 row) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.01 }}
              className="col-span-4 rounded-[2rem] overflow-hidden border border-slate-100 shadow-md relative bg-slate-50"
            >
              <img 
                src="/about_legacy.png" 
                alt="School Legacy" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* School Crest Logo & Tag Card (Span 12 cols, 1 row) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -3 }}
              className="col-span-12 bg-[#F8EFDE]/50 border border-primary/10 px-6 py-4 rounded-[2rem] flex items-center gap-5 shadow-sm"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-2 shadow-md border border-slate-100 text-primary shrink-0">
                <GraduationCap size={28} />
              </div>
              <div className="flex flex-col">
                <h5 className="font-fredoka font-bold text-secondary text-sm sm:text-base leading-tight">
                  Siddhant Glory Educational Society
                </h5>
                <p className="font-quicksand font-medium text-xs text-slate-500 mt-0.5">
                  Nurturing character, academic excellence, and modern leadership values since 1986.
                </p>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Copywriting & Clean Card Grid */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left space-y-8">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-primary border border-primary/20 px-4 py-1.5 rounded-full text-white font-fredoka text-sm font-semibold self-start"
            >
              <Calendar size={14} />
              <span>Established in 1986</span>
            </motion.div>

            {/* Typography Heading */}
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-5xl font-fredoka font-bold text-secondary leading-tight"
              >
                Welcome to <span className="text-primary relative inline-block">Siddhant Glory School<span className="absolute left-0 bottom-1 w-full h-[6px] bg-primary/20 -z-10 rounded-full" /></span>, Gwalior
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-slate-600 font-quicksand font-medium text-base sm:text-lg leading-relaxed"
              >
                Managed by the <span className="font-bold text-secondary">Siddhant Glory Educational Society</span>, Siddhant Glory School is a premier CBSE co-educational institution situated near Ghosipura Station Rd, Shri Vihar Colony, Ghosipura, Gwalior.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-slate-500 font-quicksand font-medium text-sm sm:text-base leading-relaxed"
              >
                We foster a stimulating learning environment with a comprehensive day-boarding and full boarding structure, modern science & computer labs, audio-visual smart classes, and interactive recreational infrastructure.
              </motion.p>
            </div>

            {/* Premium Interactive Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {features.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="flex gap-4 p-5 bg-[#F8EFDE]/30 hover:bg-[#F8EFDE]/60 border border-slate-100 hover:border-primary/20 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 text-primary flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-fredoka font-bold text-secondary text-base group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="font-quicksand text-xs text-slate-500 font-medium leading-normal mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
