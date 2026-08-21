import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, ShoppingBag, MapPin, Phone, Info, ExternalLink, Calendar, Filter, FileText,ChevronDown, CheckCircle2, Download} from 'lucide-react';

interface CustomDropdownProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  icon: React.ElementType;
  label: string;
}

const CustomDropdown = ({ options, selected, onChange, icon: Icon, label }: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full sm:w-48" ref={dropdownRef}>
      <label className="text-[10px] font-fredoka font-bold text-slate-400 uppercase tracking-widest absolute -top-2 left-4 bg-white px-2 z-10">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 hover:border-primary/20 cursor-pointer flex justify-between items-center font-fredoka font-bold text-secondary transition-all shadow-sm"
      >
        <div className="flex items-center space-x-2">
          <Icon size={16} className="text-primary" />
          <span>{selected}</span>
        </div>
        <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute z-50 top-full left-0 w-full mt-2 bg-white border border-slate-100 rounded-4xl shadow-2xl overflow-hidden max-h-[300px] overflow-y-auto"
            data-lenis-prevent
          >
            {options.map((opt: string) => (
              <div 
                key={opt}
                onClick={() => { onChange(opt); setIsOpen(false); }}
                className={`px-5 py-3 hover:bg-primary/5 hover:text-primary transition-all cursor-pointer font-quicksand font-bold text-sm border-b border-slate-50 last:border-none flex items-center justify-between ${selected === opt ? 'text-primary bg-primary/5' : 'text-secondary'}`}
              >
                <span>{opt}</span>
                {selected === opt && <CheckCircle2 size={14} />}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StudentLife = () => {
  const [activeTab, setActiveTab] = useState('books');
  const [selectedSession, setSelectedSession] = useState('2023-24');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('April');

  const tabs = [
    { id: 'books', label: 'Book List', icon: Book, color: 'bg-primary' },
    { id: 'circular', label: 'Monthly Circular', icon: Calendar, color: 'bg-indigo-500' },
    { id: 'sellers', label: 'Authorized Sellers', icon: MapPin, color: 'bg-kid-green' },
    { id: 'copies', label: 'Copies List', icon: ShoppingBag, color: 'bg-amber-400' },
    { id: 'uniform', label: 'Uniform Info', icon: Info, color: 'bg-kid-blue' },
  ];

  const sessions = ['2023-24', '2024-25', '2025-26', '2026-27'];
  const classes = ['All', 'Nursery', 'Lkg', 'Ukg', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const circularsData = [
    { name: "Class 1st April Planner", class: "1st", file: "Class-1st-April-planner (1).pdf", session: "2023-24", month: "April" },
    { name: "Class 2nd April Planner", class: "2nd", file: "Class-2nd-April-month-planner.pdf", session: "2023-24", month: "April" },
    { name: "Class 3rd April Planner", class: "3rd", file: "Class-3rd-April-month-planner.pdf", session: "2023-24", month: "April" },
    { name: "Class 4th April Planner", class: "4th", file: "Class-4rth-April-month-planner.pdf", session: "2023-24", month: "April" },
    { name: "Class 5th April Planner", class: "5th", file: "Class-5th-April-month-planner.pdf", session: "2023-24", month: "April" },
    { name: "Class 6th April Planner", class: "6th", file: "Class-6th-April-month-planner.pdf", session: "2023-24", month: "April" },
    { name: "Class 7th April Planner", class: "7th", file: "Class-7th-April-month-planner1.pdf", session: "2023-24", month: "April" },
    { name: "Class 8th April Planner", class: "8th", file: "Class-8rth-April-month-planner.pdf", session: "2023-24", month: "April" },
  ];

  const filteredCirculars = circularsData.filter(item => {
    const matchesSession = item.session === selectedSession;
    const matchesClass = selectedClass === "All" || item.class === selectedClass;
    const matchesMonth = item.month === selectedMonth;
    return matchesSession && matchesClass && matchesMonth;
  });

  const bookSellers = [
    {
      name: "New Bhartiya Book Depot",
      address: "Ram Mandir Chourah, Patankar Bazaar",
      phone: "9425115534",
    },
    {
      name: "Aruna Book Centre",
      address: "Shaksham Plaza, Behind Mayur Plaza, Mayur Market, Thatipur",
      phone: "9826759525",
    },
    {
      name: "New Balaji Book House & Stationary",
      address: "Near Baradari chauraha, Sadar Bazar, Morar",
      phone: "7498624164",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen selection:bg-primary selection:text-white overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-kid-blue/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Hero Section - Restored Elite Style */}
      <section className="relative pt-40 pb-20 z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
          
            <h1 className="text-6xl md:text-8xl font-fredoka font-bold text-secondary tracking-tight">
              Student <span className="text-primary relative inline-block">
                Life
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-quicksand max-w-3xl mx-auto leading-relaxed">
              Empowering our students with the right tools for excellence. Explore resources, supplies, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Modern Tab Navigation */}
      <section className="pb-32 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex justify-center mb-16">
            <div className="bg-white/70 backdrop-blur-2xl p-2 rounded-[2.5rem] border border-white/50 shadow-2xl flex flex-wrap justify-center items-center gap-1 md:gap-2 w-full md:w-max max-w-full">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex cursor-pointer items-center space-x-2 md:space-x-3 px-4 md:px-8 py-3 md:py-4 rounded-4xl font-fredoka font-bold transition-all duration-500 group whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-secondary hover:text-secondary hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className={`absolute inset-0 ${tab.color} shadow-lg shadow-primary/20 rounded-4xl`}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <Icon size={20} className={`relative z-10 ${isActive ? 'animate-bounce' : 'group-hover:scale-110 transition-transform'}`} />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-[600px]">
            <AnimatePresence mode="wait">
              {activeTab === 'books' && (
                <motion.div
                  key="books"
                  initial={{ opacity: 0, scale: 0.98, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[3rem] p-6 md:p-10 shadow-3xl border border-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 flex space-x-3 z-20">
                       <a href="/documents/NOTEBOOKLIST.pdf" target="_blank" className="bg-slate-50 p-3 rounded-xl hover:bg-primary hover:text-white transition-all">
                          <ExternalLink size={20} />
                       </a>
                       <a href="/documents/NOTEBOOKLIST.pdf" download className="bg-primary text-white p-3 rounded-xl hover:bg-secondary transition-all shadow-lg shadow-primary/20">
                          <Download size={20} />
                       </a>
                    </div>
                    <div className="mb-8 pr-32">
                       <h2 className="text-3xl md:text-4xl font-fredoka font-bold text-secondary mb-2">School Book List</h2>
                       <p className="text-slate-500 font-quicksand font-bold uppercase tracking-widest text-sm">Official PDF Document • 2026-27 Session</p>
                    </div>
                    <div 
                      className="relative rounded-2xl overflow-hidden bg-[#F1F3F4] border-4 border-slate-50 shadow-inner group"
                      data-lenis-prevent
                    >
                      <iframe
                        src="/documents/NOTEBOOKLIST.pdf#toolbar=0&view=FitH"
                        className="w-full h-[600px] md:h-[1000px] border-none"
                        title="Book List PDF"
                      ></iframe>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'circular' && (
                <motion.div key="circular" className="space-y-8">
                  {/* TCRecords Style Controls - Month Filter Added, Search Removed */}
                  <div className="flex flex-col lg:flex-row gap-6 mb-8 items-center justify-center bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20">
                    <div className="flex flex-wrap justify-center gap-4 w-full">
                      <CustomDropdown options={sessions} selected={selectedSession} onChange={setSelectedSession} icon={Calendar} label="Select Session" />
                      <CustomDropdown options={months} selected={selectedMonth} onChange={setSelectedMonth} icon={Calendar} label="Select Month" />
                      <CustomDropdown options={classes} selected={selectedClass} onChange={setSelectedClass} icon={Filter} label="Select Class" />
                    </div>
                  </div>

                  {/* Monthly Circular Style List */}
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden">
                    <div className="hidden md:grid md:grid-cols-12 gap-4 px-10 py-6 bg-slate-50 border-b border-slate-100 text-slate-600 font-fredoka font-bold text-xs uppercase tracking-widest">
                      <div className="col-span-1">#</div>
                      <div className="col-span-5">Circular Title</div>
                      <div className="col-span-2">Standard</div>
                      <div className="col-span-2 text-center">Session</div>
                      <div className="col-span-2 text-right">Action</div>
                    </div>
                    <div className="divide-y divide-slate-50">
                      {filteredCirculars.length > 0 ? (
                        filteredCirculars.map((item, idx) => (
                          <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 md:px-10 py-5 items-center hover:bg-indigo-50 transition-all group">
                            <div className="hidden md:block col-span-1 font-quicksand font-bold text-slate-600">{(idx + 1).toString().padStart(2, '0')}</div>
                            <div className="col-span-1 md:col-span-5 flex items-center space-x-4">
                              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
                                <FileText size={20} />
                              </div>
                              <span className="font-fredoka font-bold text-secondary text-lg group-hover:text-indigo-600 transition-colors">{item.name}</span>
                            </div>
                            <div className="col-span-1 md:col-span-2">
                              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-quicksand font-bold text-xs uppercase tracking-wider">Class {item.class}</span>
                            </div>
                            <div className="col-span-1 md:col-span-2 text-center text-slate-700 font-quicksand font-bold text-sm uppercase">{item.session}</div>
                            <div className="col-span-1 md:col-span-2 text-right">
                              <a 
                                href={encodeURI(`/documents/monthly-calender/${item.file}`)} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="inline-flex items-center space-x-2 bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-fredoka font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-secondary transition-all cursor-pointer"
                              >
                                <span>View PDF</span>
                                <ExternalLink size={16} />
                              </a>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-20 text-center">
                           <FileText size={48} className="mx-auto text-slate-200 mb-4" />
                           <p className="text-slate-400 font-fredoka font-bold text-xl">No Circulars Found</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'sellers' && (
                <motion.div
                  key="sellers"
                  initial={{ opacity: 0, scale: 0.98, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -20 }}
                  className="grid grid-cols-1 gap-6"
                >
                  {bookSellers.map((seller, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -5 }}
                      className="bg-white p-8 rounded-4xl border border-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>
                      <div className="flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-linear-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:rotate-6 transition-transform">
                          <MapPin size={32} />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-2xl font-fredoka font-bold text-secondary">{seller.name}</h3>
                          <div className="flex items-center space-x-2 text-slate-500">
                             <MapPin size={16} className="text-primary/70" />
                             <span className="font-quicksand font-bold text-sm">{seller.address}</span>
                          </div>
                        </div>
                      </div>
                      <div className="relative z-10">
                        <a 
                          href={`tel:${seller.phone}`} 
                          className="bg-secondary text-white px-8 py-4 rounded-xl font-fredoka font-bold hover:bg-primary transition-all flex items-center space-x-2 shadow-lg"
                        >
                          <Phone size={18} />
                          <span>{seller.phone}</span>
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'copies' && (
                <motion.div
                  key="copies"
                  initial={{ opacity: 0, scale: 0.98, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -20 }}
                  className="bg-white rounded-[3rem] p-20 text-center shadow-3xl border border-white"
                >
                  <ShoppingBag size={64} className="mx-auto text-amber-500 mb-6 animate-bounce" />
                  <h2 className="text-4xl font-fredoka font-bold text-secondary mb-4">Stationery List Coming Soon</h2>
                  <p className="text-slate-500 font-quicksand font-bold">We are updating the requirements for the new session.</p>
                </motion.div>
              )}

              {activeTab === 'uniform' && (
                <motion.div
                  key="uniform"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col md:flex-row justify-center gap-8"
                >
                   <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white">
                      <img src="/uniform.jpg" alt="Uniform 1" className="w-full max-w-md h-auto rounded-4xl object-contain shadow-inner" />
                   </div>
                   <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white">
                      <img src="/uniform2.jpg" alt="Uniform 2" className="w-full max-w-md h-auto rounded-4xl object-contain shadow-inner" />
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;
