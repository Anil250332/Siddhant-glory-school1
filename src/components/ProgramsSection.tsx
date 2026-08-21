import { motion } from 'framer-motion';
import { Sparkles, Compass, GraduationCap, Check } from 'lucide-react';

const programs = [
  {
    number: "01",
    title: 'Pre-Primary Wing', 
    subtitle: 'Nursery to KG',
    desc: 'Activity-based foundational learning, playful discovery, creative arts, and early childhood care.',
    icon: <Sparkles size={28} />, 
    features: [
      "Play-way learning methodology",
      "Interactive sensory activities",
      "Basic motor skills & etiquette"
    ]
  },
  {
    number: "02",
    title: 'Primary & Middle', 
    subtitle: 'Class I to VIII',
    desc: 'CBSE interactive curriculum, smart AV classrooms, computer literacy, science projects, and sports.',
    icon: <Compass size={28} />, 
    features: [
      "Interactive smart classrooms",
      "Experiential science labs",
      "Co-curricular and sports leagues"
    ]
  },
  {
    number: "03",
    title: 'Senior Secondary', 
    subtitle: 'Class IX to XII',
    desc: 'Science & Commerce streams with advanced lab practicals, mentorship, and career counseling.',
    icon: <GraduationCap size={28} />, 
    features: [
      "Specialized stream choices",
      "CBSE Board prep classes",
      "University path counseling"
    ]
  }
];

const ProgramsSection = () => {
  return (
    <section className="bg-white px-6 py-24 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-20 right-[-10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-[-10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-white font-fredoka font-semibold text-xs md:text-sm uppercase tracking-[0.2em] bg-primary px-4 py-1.5 rounded-full">
            Specialized Curriculum
          </span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-secondary mt-4 mb-4 font-fredoka font-bold uppercase tracking-tight"
          >
            Our Academic Programs
          </motion.h2>
          <p className="text-base md:text-lg text-slate-500 font-quicksand font-bold max-w-xl mx-auto">
            Curated learning paths designed to foster growth, character, and curiosity in every student.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 relative group cursor-pointer"
            >
              {/* Giant Serif Number Overlay */}
              <span className="absolute top-6 right-8 text-7xl font-fredoka font-bold  select-none text-primary/10 transition-colors duration-500">
                {program.number}
              </span>

              <div>
                {/* Icon Container with hover swap */}
                <div className="w-14 h-14  text-white rounded-2xl flex items-center justify-center mb-8 shadow-sm bg-primary transition-all duration-500">
                  {program.icon}
                </div>

                {/* Subtitle / Age group */}
                <span className="text-[10px] md:text-xs font-quicksand font-bold text-primary uppercase tracking-widest mb-1.5 block">
                  {program.subtitle}
                </span>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl text-secondary mb-4 font-fredoka font-bold">
                  {program.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 font-quicksand font-medium text-sm md:text-base leading-relaxed mb-6">
                  {program.desc}
                </p>
              </div>

              {/* Features bullets */}
              <div className="pt-6 border-t border-slate-50">
                <ul className="space-y-3 text-left">
                  {program.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5 text-slate-600 font-quicksand font-semibold text-xs md:text-sm">
                      <div className="w-5 h-5 bg-primary/5 rounded-full flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/10">
                        <Check size={12} className="stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
