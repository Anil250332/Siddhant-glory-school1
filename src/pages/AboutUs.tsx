import { motion } from 'framer-motion';
import { Award, BookOpen, Monitor, Heart, Star, Quote } from 'lucide-react';

const AboutUs = () => {
   return (
      <div className="bg-white selection:bg-primary selection:text-white">

         {/* Dynamic Hero Section */}
         <section className="relative min-h-[50vh] flex items-center pt-32 pb-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
               <img
                  src="/images/home7.JPG"
                  className="w-full h-full object-cover scale-105 blur-[5px]"
                  alt="School Campus"
               />
               <div className="absolute inset-0 bg-linear-to-r from-secondary/75 via-secondary/60 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
               <div className="max-w-3xl">
                  <motion.div
                     initial={{ opacity: 0, x: -50 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.8 }}
                     className="space-y-10"
                  >
                     <div className="space-y-4">
                        <h1 className="text-6xl md:text-8xl  font-fredoka font-bold text-white leading-[1.1]">
                           Our
                           <span className=" ml-3 text-primary">School</span>
                        </h1>
                        <div className="w-44 h-2 bg-primary rounded-full"></div>
                     </div>

                     <p className="text-white/90 font-quicksand text-xl md:text-2xl leading-relaxed max-w-2xl italic">
                        "KCS strives & continuously works to weed out what is undesirable & carefully nurture what is desirable."
                     </p>

                     {/* <div className="flex flex-wrap gap-6 pt-4">
                        <Link to="/admission">
                           <button className="bg-primary text-white px-10 py-5 rounded-2xl font-fredoka font-bold text-lg hover:bg-white hover:text-secondary transition-all flex items-center space-x-3 shadow-2xl shadow-primary/30 group">
                              <span>Admission Open</span>
                              <ArrowUpRight size={22} className="group-hover:rotate-45 transition-transform" />
                           </button>
                        </Link>
                     </div> */}
                  </motion.div>
               </div>
            </div>
         </section>

         {/* The Philosophy - 14 Powers */}
         <section className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
               <div className="grid lg:grid-cols-2 gap-20 items-center">
                  <motion.div
                     initial={{ opacity: 0, x: -30 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="space-y-8"
                  >
                     <h2 className="text-4xl md:text-5xl font-fredoka font-bold text-secondary">The Ideal School Ideology</h2>
                     <p className="text-slate-600 font-quicksand text-lg leading-relaxed">
                        The word 'School' strikes our mind as an acquaintance of knowledge, liberal ideas, perfection, success, socialism, and fidelity in decisions. At Kiddy's Corner, we embody the <b>14 super national powers</b> that strengthen the ideal school.
                     </p>
                     <div className="grid grid-cols-2 gap-4">
                        {[
                           "Socialism & Fidelity",
                           "Reverence & Mementos",
                           "Discipline & Severity",
                           "Acknowledgment",
                           "Exploration",
                           "Success & Perfection"
                        ].map((power, i) => (
                           <div key={i} className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                              <Star size={18} className="text-primary" />
                              <span className="font-quicksand font-bold text-secondary text-sm">{power}</span>
                           </div>
                        ))}
                     </div>
                  </motion.div>
                  <div className="relative">
                     <img src="/images/about.JPG" className="rounded-[3rem] shadow-2xl" alt="School Ideology" />
                     <div className="absolute -bottom-10 -left-10 bg-secondary p-10 rounded-4xl text-white shadow-3xl hidden md:block max-w-xs">
                        <p className="font-quicksand italic text-sm opacity-80">
                           "Balance between academic pursuits & extra-curricular activities leads to the all-round development of a child."
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </section>


         {/* Leadership Messages */}
         <section className="py-24 bg-primary/10">
            <div className="max-w-7xl mx-auto px-6">

               <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-fredoka font-bold text-secondary mb-4 uppercase tracking-tight">Our Leadership</h2>
                  <div className="w-80 h-1.5 bg-primary mx-auto rounded-full"></div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">

  {/* Director's Card */}
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.1 }}
                     className="bg-white rounded-4xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between"
                  >
                     <div>
                        <div className="flex items-center space-x-4 mb-8">
                           <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                              <Quote size={24} />
                           </div>
                           <div>
                              <h3 className="text-secondary font-fredoka font-bold text-xl uppercase tracking-wider">Director's Words</h3>
                              <p className="text-xs font-quicksand font-bold text-slate-400 uppercase tracking-widest">Leadership Message</p>
                           </div>
                        </div>
                        <div className="space-y-6 text-slate-600 font-quicksand text-lg leading-relaxed">
                           <p className="text-secondary font-bold italic text-xl border-l-4 border-secondary/20 pl-4 mb-6">
                              "Wishes backed by correct action only can help us reach great heights".
                           </p>
                           <p>
                              "Today, as we are proud of our academic achievements & the laurels which are sports, yoga, karate & dance stars have brought at the national & international level. We too experience, the feel good phenomenon which is sweeping over our nation in such a big way. The whole & sole assest of our organization is our staff, who teach our students the values of life & help them to become complete human beings."
                           </p>
                           <p>
                              "Last but not least my special thanks to my staff who work tirelessly to make an indelible mark in the life of every student. I would like to sum up with the hope that every student of Kiddy's will be labelled with a mark of distinction in the coming future."
                           </p>
                           <p className="text-secondary font-bold">Good luck to them.</p>
                        </div>
                     </div>
                     <div className="mt-10 pt-8 border-t border-slate-50">
                        <div className="text-secondary font-fredoka font-bold text-2xl"></div>
                        <div className="text-secondary font-quicksand font-bold uppercase tracking-widest text-xs mt-1">Managing Director</div>
                     </div>
                  </motion.div>

                  {/* Principal's Card */}
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="bg-white rounded-4xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between"
                  >
                     <div>
                        <div className="flex items-center space-x-4 mb-8">
                           <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                              <Quote size={24} />
                           </div>
                           <div>
                              <h3 className="text-primary font-fredoka font-bold text-xl uppercase tracking-wider">Principal's Words</h3>
                              <p className="text-xs font-quicksand font-bold text-slate-400 uppercase tracking-widest">Leadership Message</p>
                           </div>
                        </div>
                        <div className="space-y-6 text-slate-600 font-quicksand text-lg leading-relaxed">
                           <p className="text-primary font-bold italic">Respected all,</p>
                           <p>
                              "Number of glorious years ! It speaks volumes of the hard work & dedication put in to make a mark in history. We are proud to have lived up to the expectations of our founders. We, at Kiddy's, strongly believe that the education is not only what text books teach but an imprint left by all interaction that a child under goes during his school life."
                           </p>
                           <p>
                              "Therefore, we strive to create, to instill traditional values in them, keeping in mind the tides of constant change in the present scenario."
                           </p>
                           <p className="italic">
                              "So, let us together, teachers & parents, become partners in the faithful development of our children and in their success which lies on the realization of our dreams."
                           </p>
                        </div>
                     </div>
                     <div className="mt-10 pt-8 border-t border-slate-50">
                        <div className="text-secondary font-fredoka font-bold text-2xl">Mr. Jeetendra Singh Rajput</div>
                        <div className="text-primary font-quicksand font-bold uppercase tracking-widest text-xs mt-1">Principal</div>
                     </div>
                  </motion.div>

                

               </div>
            </div>
         </section>

         {/* Facilities - Modern Minimal UI */}
         <section className="py-24 bg-primary/20">
            <div className="max-w-7xl mx-auto px-6">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                  {/* Kinder Garden */}
                  <motion.div
                     whileHover={{ y: -5 }}
                     className="group bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 relative overflow-hidden"
                  >
                     <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
                     <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-300">
                        <Heart size={24} strokeWidth={2.5} />
                     </div>
                     <div className="space-y-4">
                        <h3 className="text-2xl font-fredoka font-bold text-secondary tracking-tight">Kinder Garden</h3>
                        <p className="text-slate-500 font-quicksand font-bold text-sm leading-relaxed">
                           From P.G. to U.K.G., innovative activities are spread throughout the year as <span className="text-primary italic">Activity Days</span>.
                        </p>
                     </div>
                     <div className="mt-8 pt-6 border-t border-slate-50 flex flex-wrap gap-2">
                        {["Creative", "Hygienic", "Playful"].map(tag => (
                           <span key={tag} className="text-[10px] font-fredoka font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">{tag}</span>
                        ))}
                     </div>
                  </motion.div>

                  {/* IT Facility */}
                  <motion.div
                     whileHover={{ y: -5 }}
                     className="group bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 relative overflow-hidden"
                  >
                     <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
                     <div className="w-14 h-14 bg-secondary/5 rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:scale-110 transition-transform duration-300">
                        <Monitor size={24} strokeWidth={2.5} />
                     </div>
                     <div className="space-y-4">
                        <h3 className="text-2xl font-fredoka font-bold text-secondary tracking-tight">IT Facility</h3>
                        <p className="text-slate-500 font-quicksand font-bold text-sm leading-relaxed">
                           Our networked universe of multi-media enables students to become computer savvy and learn programming skills.
                        </p>
                     </div>
                     <div className="mt-8 pt-6 border-t border-slate-50">
                        <span className="text-[10px] font-fredoka font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-lg italic">Digital First Education</span>
                     </div>
                  </motion.div>

                  {/* Library */}
                  <motion.div
                     whileHover={{ y: -5 }}
                     className="group bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-amber-400/20 transition-all duration-300 relative overflow-hidden"
                  >
                     <div className="absolute top-0 left-0 w-full h-1 bg-amber-400"></div>
                     <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-8 group-hover:scale-110 transition-transform duration-300">
                        <BookOpen size={24} strokeWidth={2.5} />
                     </div>
                     <div className="space-y-4">
                        <h3 className="text-2xl font-fredoka font-bold text-secondary tracking-tight">The Library</h3>
                        <p className="text-slate-500 font-quicksand font-bold text-sm leading-relaxed">
                           Well-stocked with books ranging from Science to Religion, encouraging students to spend time in intellectual refinement.
                        </p>
                     </div>
                     <div className="mt-8 pt-6 border-t border-slate-50">
                        <span className="text-[10px] font-fredoka font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-lg italic">Nerve Center of School</span>
                     </div>
                  </motion.div>

               </div>
            </div>
         </section>

         {/* Academic Excellence Section */}
         <section className="py-20 md:py-28 bg-primary/20">
            <div className="max-w-5xl mx-auto px-6">
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-primary/20 p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] border-2 border-dashed border-primary/20 relative flex flex-col items-center text-center group overflow-hidden"
               >
                  {/* Background Glow */}
                  <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-xl flex items-center justify-center mb-8 relative z-10">
                     <Award size={48} className="text-primary" />
                  </div>

                  <h2 className="text-3xl md:text-5xl font-fredoka font-bold text-secondary mb-8 relative z-10">Academic Excellence</h2>

                  <div className="relative z-10 max-w-3xl mx-auto">
                     <span className="text-primary/10 font-serif text-[8rem] absolute -top-20 -left-12 pointer-events-none select-none md:block hidden">"</span>
                     <p className="text-lg md:text-2xl font-quicksand font-bold text-secondary/70 leading-relaxed italic relative px-4">
                        "Our students are the <span className="text-primary italic">precious gems studded in the crown of fame</span> of our school. We appreciate their outstanding performance and wish for their bright future."
                     </p>
                     <span className="text-primary/10 font-serif text-[8rem] absolute -bottom-32 -right-12 pointer-events-none select-none md:block hidden">"</span>
                  </div>

                  <div className="mt-8 md:mt-12 flex justify-center space-x-2 relative z-10">
                     {[...Array(5)].map((_, i) => (
                        <motion.div
                           key={i}
                           animate={{ scale: [1, 1.1, 1] }}
                           transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                        >
                           <Star size={24} className="text-primary fill-primary shadow-lg" />
                        </motion.div>
                     ))}
                  </div>
               </motion.div>
            </div>
         </section>



      </div>
   );
};

export default AboutUs;
