import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Send, User, Calendar, Phone, MapPin, GraduationCap, Users, ChevronDown, Check } from 'lucide-react';

const Admission = () => {
  const [classOpen, setClassOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("Select Class");
  
  const [genderOpen, setGenderOpen] = useState(false);
  const [selectedGender, setSelectedGender] = useState("Select Gender");

  const classRef = useRef<HTMLDivElement>(null);
  const genderRef = useRef<HTMLDivElement>(null);

  const classes = ["Play Group", "Nursery", "L.K.G", "U.K.G", ...[...Array(12)].map((_, i) => `Class ${i + 1}`)];
  const genders = ["Male", "Female", "Other"];

  // Click outside to close logic
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (classRef.current && !classRef.current.contains(event.target as Node)) {
        setClassOpen(false);
      }
      if (genderRef.current && !genderRef.current.contains(event.target as Node)) {
        setGenderOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-slate-50 selection:bg-primary selection:text-white min-h-screen ">
      
      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-fredoka font-bold text-white uppercase tracking-tight">
              Registration <span className="text-primary">Form</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 -mt-10 px-6 shadow-2xl drop-shadow-2xl shadow-primary">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 p-8 md:p-16 border border-white"
          >
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              
              {/* Academic Info */}
              <div className="space-y-8">
                <div className="flex items-center space-x-3 text-secondary border-b border-slate-100 pb-4">
                  <GraduationCap size={24} />
                  <h2 className="text-xl font-fredoka font-bold uppercase tracking-wide">Academic Information</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Custom Class Dropdown */}
                  <div className="space-y-2 relative" ref={classRef}>
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Class Sought For <span className="text-red-500">*</span></label>
                    <div 
                      onClick={() => setClassOpen(!classOpen)}
                      className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary flex items-center justify-between cursor-pointer hover:border-primary/30 transition-all"
                    >
                      <span>{selectedClass}</span>
                      <ChevronDown size={18} className={`transition-transform duration-300 ${classOpen ? 'rotate-180' : ''}`} />
                    </div>
                    
                    <AnimatePresence>
                      {classOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute z-40 top-full left-0 w-full mt-2 bg-white/95 backdrop-blur-2xl border border-slate-100 rounded-2xl shadow-2xl p-2 max-h-60 overflow-y-auto custom-scrollbar"
                          data-lenis-prevent
                        >
                          {classes.map((c) => (
                            <div
                              key={c}
                              onClick={() => { setSelectedClass(c); setClassOpen(false); }}
                              className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary/10 hover:text-primary font-quicksand font-bold text-sm transition-all cursor-pointer group"
                            >
                              <span>{c}</span>
                              {selectedClass === c && <Check size={14} className="text-primary" />}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Last Class Attended & Result</label>
                    <input type="text" placeholder="e.g. Class 2 - Passed (85%)" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                </div>
              </div>

              {/* Child Info */}
              <div className="space-y-8">
                <div className="flex items-center space-x-3 text-secondary border-b border-slate-100 pb-4">
                  <User size={24} />
                  <h2 className="text-xl font-fredoka font-bold uppercase tracking-wide">Child's Personal Details</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Full Name of the Child <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Enter full name" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Date of Birth <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input type="date" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                      <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={20} />
                    </div>
                  </div>
                  
                  {/* Custom Gender Dropdown */}
                  <div className="space-y-2 relative" ref={genderRef}>
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Gender <span className="text-red-500">*</span></label>
                    <div 
                      onClick={() => setGenderOpen(!genderOpen)}
                      className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary flex items-center justify-between cursor-pointer hover:border-primary/30 transition-all"
                    >
                      <span>{selectedGender}</span>
                      <ChevronDown size={18} className={`transition-transform duration-300 ${genderOpen ? 'rotate-180' : ''}`} />
                    </div>
                    
                    <AnimatePresence>
                      {genderOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute z-40 top-full left-0 w-full mt-2 bg-white/95 backdrop-blur-2xl border border-slate-100 rounded-2xl shadow-2xl p-2"
                        >
                          {genders.map((g) => (
                            <div
                              key={g}
                              onClick={() => { setSelectedGender(g); setGenderOpen(false); }}
                              className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary/10 hover:text-primary font-quicksand font-bold text-sm transition-all cursor-pointer group"
                            >
                              <span>{g}</span>
                              {selectedGender === g && <Check size={14} className="text-primary" />}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Parents Info */}
              <div className="space-y-8">
                <div className="flex items-center space-x-3 text-secondary border-b border-slate-100 pb-4">
                  <Users size={24} />
                  <h2 className="text-xl font-fredoka font-bold uppercase tracking-wide">Parents' Information</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Father's Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Mr. Name" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Mother's Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Mrs. Name" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Contact No. (Father) <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input type="tel" placeholder="10 Digit Number" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                      <Phone className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={20} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Contact No. (Mother)</label>
                    <input type="tel" placeholder="10 Digit Number" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Whatsapp No. (For Official Updates)</label>
                    <input type="tel" placeholder="Whatsapp Number" className="w-full bg-slate-100 border border-slate-100 rounded-2xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500" />
                  </div>
                </div>
              </div>

              {/* Address Info */}
              <div className="space-y-8">
                <div className="flex items-center space-x-3 text-secondary border-b border-slate-100 pb-4">
                  <MapPin size={24} />
                  <h2 className="text-xl font-fredoka font-bold uppercase tracking-wide">Address & Past School</h2>
                </div>
                
                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-xs font-fredoka font-bold text-slate-800 uppercase tracking-widest ml-1">Full Residential Address <span className="text-red-500">*</span></label>
                    <textarea rows={3} placeholder="Enter your full home address" className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-6 py-4 font-quicksand font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500 resize-none"></textarea>
                  </div>
                 
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <button type="submit" className="w-full bg-primary text-white py-6 rounded-3xl font-fredoka font-bold text-xl shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-1 transition-all active:scale-[0.98] flex items-center justify-center space-x-4 group">
                   <span>Submit Registration</span>
                   <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                </button>
                <p className="text-center text-slate-400 font-quicksand font-bold text-xs mt-6 uppercase tracking-widest">Our team will contact you within 24-48 hours</p>
              </div>

            </form>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Admission;
