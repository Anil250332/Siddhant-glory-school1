import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Search, 
  ExternalLink, 
  ChevronDown
} from 'lucide-react';

const tcData = [
  { name: "Abhinav kumar vimal", class: "9th", file: "Abhinav kumar vimal class 9th.pdf", year: "2025-26" },
  { name: "Advik singh sisodia", class: "6th", file: "Advik singh sisodia class 6th.pdf", year: "2025-26" },
  { name: "Akanksha Jatav", class: "8th", file: "Akanksha Jatav class 8th.pdf", year: "2025-26" },
  { name: "Akrati Bharadwaj", class: "8th", file: "Akrati Bharadwaj 8th.pdf", year: "2025-26" },
  { name: "Altamas Kabir", class: "Ukg", file: "Altamas Kabir class Ukg.pdf", year: "2025-26" },
  { name: "Anjal Tomar", class: "6th", file: "Anjal Tomar class 6th.pdf", year: "2025-26" },
  { name: "Ansh Dhakad", class: "6th", file: "Ansh Dhakad 6th.pdf", year: "2025-26" },
  { name: "Anshika Batham", class: "9th", file: "Anshika Batham class 9th.pdf", year: "2025-26" },
  { name: "Arohi dubey", class: "5th", file: "Arohi dubey class 5th.pdf", year: "2025-26" },
  { name: "Arpit Sharma", class: "6th", file: "Arpit Sharma class 6th.pdf", year: "2025-26" },
  { name: "Ayaan Shrivastava", class: "2nd", file: "Ayaan Shrivastava class 2nd.pdf", year: "2025-26" },
  { name: "Bhavya Mahor", class: "2nd", file: "Bhavya Mahor class 2nd.pdf", year: "2025-26" },
  { name: "Chanchal Kushwah", class: "8th", file: "Chanchal Kushwah Class 8th.pdf", year: "2025-26" },
  { name: "Devasheesh Kushwah", class: "8th", file: "Devasheesh Kushwah class 8th.pdf", year: "2025-26" },
  { name: "Divyansh Bhardwaj", class: "3rd", file: "Divyansh Bhardwaj 3rd.pdf", year: "2025-26" },
  { name: "Divyanshu", class: "2nd", file: "Divyanshu class 2nd (1).pdf", year: "2025-26" },
  { name: "Gaurav Battam", class: "4th", file: "Gaurav Battam class 4th.pdf", year: "2025-26" },
  { name: "Giree Singh", class: "Lkg", file: "Giree Singh class Lkg.pdf", year: "2025-26" },
  { name: "Gunjan Baghel", class: "8th", file: "Gunjan Baghel class 8th.pdf", year: "2025-26" },
  { name: "Harsh Chopra", class: "4th", file: "Harsh Chopra class 4th.pdf", year: "2025-26" },
  { name: "Harshit Rajput", class: "8th", file: "Harshit Rajput 8th.pdf", year: "2025-26" },
  { name: "Hetal shivhare", class: "1st", file: "Hetal shivhare class 1st.pdf", year: "2025-26" },
  { name: "Jahnavi Rajput", class: "4th", file: "Jahnavi Rajput 4th.pdf", year: "2025-26" },
  { name: "Janvi Kushwah", class: "Ukg", file: "Janvi Kushwah class Ukg.pdf", year: "2025-26" },
  { name: "Kafiya khan", class: "8th", file: "Kafiya khan class 8th.pdf", year: "2025-26" },
  { name: "Kavyansh Karana", class: "4th", file: "Kavyansh Karana class 4th.pdf", year: "2025-26" },
  { name: "Krish", class: "8th", file: "Krish 8th.pdf", year: "2025-26" },
  { name: "Lakshya kirar", class: "8th", file: "Lakshya kirar 8th.pdf", year: "2025-26" },
  { name: "Meera sharma", class: "6th", file: "Meera sharma class 6th.pdf", year: "2025-26" },
  { name: "Mradul Shrivastava", class: "5th", file: "Mradul Shrivastava class 5th.pdf", year: "2025-26" },
  { name: "Prakhil Kapoor", class: "3rd", file: "Prakhil Kapoor class 3rd.pdf", year: "2025-26" },
  { name: "Raghav Sharma", class: "6th", file: "Raghav Sharma class 6th.pdf", year: "2025-26" },
  { name: "Rituraj Rajput", class: "6th", file: "Rituraj Rajput 6th.pdf", year: "2025-26" },
  { name: "Shivani Kushwah", class: "6th", file: "Shivani Kushwah 6th.pdf", year: "2025-26" },
  { name: "Shivansh singh Yadav", class: "3rd", file: "Shivansh singh Yadav class 3rd.pdf", year: "2025-26" },
  { name: "Sushank yadav", class: "6th", file: "Sushank yadav 6th.pdf", year: "2025-26" },
  { name: "Sushant Narwariya", class: "1st", file: "Sushant Narwariya class 1st.pdf", year: "2025-26" },
  { name: "Trishya Sharma", class: "4th", file: "Trishya Sharma class 4th.pdf", year: "2025-26" },
  { name: "Vansh Raja Parmar", class: "8th", file: "Vansh Raja Parmar class 8th.pdf", year: "2025-26" },
  { name: "Viraj Pal", class: "8th", file: "Viraj Pal Class 8th.pdf", year: "2025-26" },
  { name: "Vishwajeet pratap singh", class: "4th", file: "Vishwajeet pratap singh class 4th.pdf", year: "2025-26" },
  { name: "Yash Rajak", class: "8th", file: "Yash Rajak class 8th.pdf", year: "2025-26" },
  { name: "Yashita singh", class: "8th", file: "Yashita singh class 8th.pdf", year: "2025-26" },
  { name: "kajal", class: "5th", file: "kajal class 5th.pdf", year: "2025-26" },
  { name: "kavya Yadav", class: "4th", file: "kavya Yadav class 4th.pdf", year: "2025-26" },
  { name: "prem Narayan", class: "8th", file: "prem Narayan class 8th.pdf", year: "2025-26" },
  { name: "sheetal sikarwar", class: "8th", file: "sheetal sikarwar class 8th.pdf", year: "2025-26" }
];

const TCRecords = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("2025-26");
  const [selectedClass, setSelectedClass] = useState("All");
  const [isYearOpen, setIsYearOpen] = useState(false);
  const [isClassOpen, setIsClassOpen] = useState(false);

  // Extract unique classes and sort them
  const classes = Array.from(new Set(tcData.map(item => item.class)))
    .sort((a, b) => {
      // Sort logic for classes (LKG, UKG, 1st, 2nd, etc.)
      const order = ["Lkg", "Ukg", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"];
      return order.indexOf(a) - order.indexOf(b);
    });

  const filteredData = tcData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = item.year === selectedYear;
    const matchesClass = selectedClass === "All" || item.class === selectedClass;
    return matchesSearch && matchesYear && matchesClass;
  });

  const years = ["2025-26", "2024-25"];

  return (
    <div className="bg-[#FDFDFD] min-h-screen pt-32 pb-20 selection:bg-primary selection:text-white">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] right-[-5%] w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] left-[-5%] w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-fredoka font-bold text-xs md:text-sm mb-6 uppercase tracking-widest"
          >
            Official Documentation
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-fredoka font-bold text-secondary mb-6 leading-tight"
          >
            TC <span className="text-primary italic">Records.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-quicksand text-lg md:text-xl font-medium"
          >
            Search and view Transfer Certificates for current and previous academic sessions.
          </motion.p>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-between bg-white p-4 md:p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20">
          {/* Search Box */}
          <div className="relative w-full lg:max-w-md group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search by student name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white focus:ring-8 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all font-quicksand font-bold text-secondary"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            {/* Year Filter Dropdown */}
            <div className="relative w-full sm:w-48">
              <label className="text-[10px] font-fredoka font-bold text-slate-400 uppercase tracking-widest absolute -top-2 left-4 bg-white px-2 z-10">Select Session</label>
              <div 
                onClick={() => { setIsYearOpen(!isYearOpen); setIsClassOpen(false); }}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent hover:border-primary/20 cursor-pointer flex justify-between items-center font-fredoka font-bold text-secondary transition-all"
              >
                <span>{selectedYear}</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isYearOpen ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {isYearOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-50 top-full left-0 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden"
                    data-lenis-prevent
                  >
                    {years.map(year => (
                      <div 
                        key={year}
                        onClick={() => { setSelectedYear(year); setIsYearOpen(false); }}
                        className="px-5 py-3 hover:bg-primary/5 hover:text-primary transition-all cursor-pointer font-quicksand font-bold text-secondary border-b border-slate-50 last:border-none"
                      >
                        {year}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Class Filter Dropdown */}
            <div className="relative w-full sm:w-48">
              <label className="text-[10px] font-fredoka font-bold text-slate-400 uppercase tracking-widest absolute -top-2 left-4 bg-white px-2 z-10">Select Class</label>
              <div 
                onClick={() => { setIsClassOpen(!isClassOpen); setIsYearOpen(false); }}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent hover:border-primary/20 cursor-pointer flex justify-between items-center font-fredoka font-bold text-secondary transition-all"
              >
                <span>{selectedClass === "All" ? "All Classes" : `Class ${selectedClass}`}</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isClassOpen ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {isClassOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-50 top-full left-0 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden max-h-[300px] overflow-y-auto"
                    data-lenis-prevent
                  >
                    {["All", ...classes].map(cls => (
                      <div 
                        key={cls}
                        onClick={() => { setSelectedClass(cls); setIsClassOpen(false); }}
                        className="px-5 py-3 hover:bg-primary/5 hover:text-primary transition-all cursor-pointer font-quicksand font-bold text-secondary border-b border-slate-50 last:border-none"
                      >
                        {cls === "All" ? "All Classes" : `Class ${cls}`}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Records List Section */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.05)] overflow-hidden">
          
          {/* Header Row - Desktop Only */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 px-10 py-6 bg-slate-50 border-b border-slate-100 text-slate-600 font-fredoka font-bold text-xs uppercase tracking-widest">
            <div className="col-span-1"></div>
            <div className="col-span-5">Student Name</div>
            <div className="col-span-2">Class</div>
            <div className="col-span-2 text-center">Session</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="divide-y divide-slate-50">
            <AnimatePresence mode="popLayout">
              {filteredData.length > 0 ? (
                filteredData.map((item, idx) => (
                  <motion.div
                    layout
                    key={item.file}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.02 }}
                    className="group"
                  >
                    {/* Desktop View (Row) */}
                    <div className="hidden md:grid md:grid-cols-12 gap-4 px-10 py-5 items-center hover:bg-primary/5 transition-all duration-300">
                      <div className="col-span-1 font-quicksand font-bold text-slate-500">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="col-span-5 flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <FileText size={20} />
                        </div>
                        <span className="font-fredoka font-bold text-secondary text-lg group-hover:text-primary transition-colors">
                          {item.name}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-quicksand font-bold text-sm">
                          Class {item.class}
                        </span>
                      </div>
                      <div className="col-span-2 text-center">
                        <span className="text-secondary/70 font-quicksand font-bold text-sm uppercase">
                          {item.year}
                        </span>
                      </div>
                      <div className="col-span-2 text-right">
                        <a 
                          href={`/tc-records/${item.year}/${item.file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-2.5 rounded-xl font-fredoka font-bold text-sm shadow-lg shadow-primary/20 hover:bg-secondary hover:shadow-secondary/30 transition-all cursor-pointer"
                        >
                          <span>View PDF</span>
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>

                    {/* Mobile View (Card) */}
                    <div className="md:hidden p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                            <FileText size={24} />
                          </div>
                          <div>
                            <h3 className="font-fredoka font-bold text-secondary text-lg">{item.name}</h3>
                            <p className="text-secondary/60 font-quicksand font-bold text-xs uppercase tracking-widest">Class {item.class}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-secondary/70 font-fredoka font-bold text-[10px]">
                          {item.year}
                        </span>
                      </div>
                      <a 
                        href={`/tc-records/${item.year}/${item.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-primary text-white py-4 rounded-2xl flex items-center justify-center space-x-2 font-fredoka font-bold shadow-xl shadow-primary/20 cursor-pointer"
                      >
                        <span>View Certificate</span>
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center"
                >
                  <div className="inline-block p-6 rounded-full bg-slate-50 text-slate-300 mb-6">
                    <FileText size={48} />
                  </div>
                  <h3 className="font-fredoka font-bold text-secondary text-2xl mb-2">No Records Found</h3>
                  <p className="text-slate-400 font-quicksand">We couldn't find any certificates matching your search criteria.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TCRecords;
