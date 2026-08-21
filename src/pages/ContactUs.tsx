import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  ChevronDown
} from 'lucide-react';

const ContactUs = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState("General Inquiry");

  return (
    <div className="bg-[#FDFDFD] min-h-screen pt-32 pb-20 selection:bg-primary selection:text-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-5%] w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute top-[40%] right-[5%] w-48 h-48 bg-secondary/5 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Modern Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-fredoka font-bold text-xs md:text-sm mb-6 uppercase tracking-widest"
          >
            Get In Touch
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-fredoka font-bold text-secondary mb-6 leading-tight"
          >
            Let's Start a <span className="text-primary italic">Conversation.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-quicksand text-lg md:text-xl font-medium leading-relaxed"
          >
            Whether you're curious about admissions, student life, or just want to say hi—we're ready to answer any questions you have.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Interactive Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            {[
              { icon: <MapPin size={28} />, title: "Visit Our Campus", detail: "Kiddy's Corner Public School, University Rd, Balwant Nagar, Gwalior, Madhya Pradesh 474011", color: "bg-primary/5 text-primary" },
              { icon: <Phone size={28} />, title: "Call Us Anytime", detail: "+91-751-2346093", color: "bg-secondary/5 text-secondary" },
              { icon: <Mail size={28} />, title: "Send an Email", detail: "gargvarun78@yahoo.com", color: "bg-accent/5 text-accent" },
              { icon: <Clock size={28} />, title: "Office Hours", detail: "Mon - Sat: 8:00 AM - 2:00 PM", color: "bg-green-50 text-green-600" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center p-6 md:p-8 rounded-4xl bg-white border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <div className="ml-6">
                  <h3 className="font-fredoka font-bold text-secondary text-xl md:text-2xl">{item.title}</h3>
                  <p className="text-slate-500 font-quicksand font-semibold leading-relaxed mt-1">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Premium Glassmorphism Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-white p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] border border-slate-100 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.15)] relative"
          >
            <form className="space-y-6 md:space-y-8">
              <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2.5">
                  <label className="text-xs md:text-sm font-fredoka font-bold text-secondary/70 ml-1 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 md:py-5 rounded-2xl bg-slate-100 border-2 border-transparent focus:bg-white focus:ring-8 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all font-quicksand font-bold text-secondary text-base md:text-lg"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-xs md:text-sm font-fredoka font-bold text-secondary/70 ml-1 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-6 py-4 md:py-5 rounded-2xl bg-slate-100 border-2 border-transparent focus:bg-white focus:ring-8 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all font-quicksand font-bold text-secondary text-base md:text-lg"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-xs md:text-sm font-fredoka font-bold text-secondary/70 ml-1 uppercase tracking-widest">Inquiry Type</label>
                <div className="relative">
                  <div 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full px-6 py-4 md:py-5 rounded-2xl bg-slate-100 border-2 border-transparent hover:border-primary/20 focus:bg-white focus:ring-8 focus:ring-primary/5 outline-none transition-all font-quicksand font-bold text-secondary text-base md:text-lg cursor-pointer flex justify-between items-center"
                  >
                    <span>{selectedInquiry}</span>
                    <motion.div
                      animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                      className="text-slate-400"
                    >
                      <ChevronDown size={24} />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute z-50 top-full left-0 w-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-100 rounded-2xl shadow-2xl overflow-hidden"
                      >
                        {["General Inquiry", "Admission Inquiry", "Employment Opportunity", "Feedback"].map((option) => (
                          <div
                            key={option}
                            onClick={() => {
                              setSelectedInquiry(option);
                              setIsDropdownOpen(false);
                            }}
                            className="px-6 py-4 hover:bg-primary/5 hover:text-primary transition-all font-quicksand font-bold text-secondary cursor-pointer border-b border-slate-50 last:border-none"
                          >
                            {option}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-xs md:text-sm font-fredoka font-bold text-secondary/70 ml-1 uppercase tracking-widest">Your Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-6 py-4 md:py-5 rounded-2xl bg-slate-100 border-2 border-transparent focus:bg-white focus:ring-8 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all font-quicksand font-bold text-secondary text-base md:text-lg resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-white py-5 md:py-6 rounded-2xl md:rounded-3xl font-fredoka font-bold text-xl md:text-2xl shadow-2xl shadow-primary/30 hover:bg-secondary hover:shadow-secondary/40 transition-all duration-300 flex items-center justify-center space-x-4 cursor-pointer"
              >
                <span>Send Message</span>
                <Send size={24} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Dynamic Interactive Map */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 md:mt-32 h-[450px] md:h-[600px] rounded-3xl md:rounded-[4.5rem] overflow-hidden border-8 md:border-16 border-white shadow-2xl relative group"
        >
          <iframe 
            title="School Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.512567648402!2d78.19861555!3d26.212529999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c401b3cc8261%3A0x3dc3a8a4d3cee7b4!2sKiddy&#39;s%20Corner%20Public%20School%2C%20University%20Rd%2C%20Balwant%20Nagar%2C%20Gwalior%2C%20Madhya%20Pradesh%20474011!5e0!3m2!1sen!2sin!4v1778659742201!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale-20 group-hover:grayscale-0 transition-all duration-1000"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
};

export default ContactUs;
