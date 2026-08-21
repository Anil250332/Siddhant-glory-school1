import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What are the day-cum-boarding hostel facilities like?",
    answer: "Our hostel offers clean and secure accommodations for both boys and girls. It features spacious study halls, personal tutoring hours, nutritious dining hall meals prepared under strict hygiene, and 24/7 security surveillance."
  },
  {
    question: "Is Siddhant Glory School affiliated with CBSE?",
    answer: "Yes, Siddhant Glory School is fully affiliated with the Central Board of Secondary Education (CBSE), New Delhi. We follow the standardized national curriculum and offer specialized Science and Commerce streams for senior classes."
  },
  {
    question: "Does the school provide transportation facilities?",
    answer: "Yes, we operate a dedicated fleet of school buses covering all major sectors and neighborhoods of Gwalior. Each bus is monitored, driven by certified staff, and includes active GPS tracking for student safety."
  },
  {
    question: "What co-curricular activities and sports are offered?",
    answer: "We offer sports training (cricket, basketball, table tennis, and athletics), yoga sessions, music and dance classes, language labs, and regular inter-school competitions to ensure holistic student development."
  },
  {
    question: "How can fees be submitted?",
    answer: "Fees can be paid online via our school portal or through bank transfer. Alternatively, offline payments can be made directly at the school office counter on University Road, Gwalior."
  }
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-soft-bg relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-10 left-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-white font-fredoka font-semibold text-xs md:text-sm uppercase tracking-[0.2em] bg-primary px-4 py-1.5 rounded-full">
            Common Doubts
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-fredoka font-bold text-secondary mt-4 mb-4 tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="text-slate-500 font-quicksand font-bold text-sm md:text-base max-w-xl mx-auto">
            Got questions? We have answers. Find quick details about admissions, hostel facilities, and school rules.
          </p>
        </div>

        {/* Collapsible Accordions List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white border border-primary/10 rounded-[1.8rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow duration-300"
              >
                {/* Header / Question Toggle */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group select-none"
                >
                  <div className="flex items-center space-x-4 pr-4">
                    <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 transition-all duration-300 font-fredoka font-bold text-sm">
                      {idx + 1}
                    </div>
                    <span className="font-fredoka font-bold text-secondary text-base md:text-lg  transition-colors duration-300">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-500 bg-slate-50 group-hover:bg-primary/5 group-hover:text-primary ${
                    isOpen ? 'rotate-180 bg-primary/5 text-primary' : 'rotate-0'
                  }`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                {/* Animated Collapsible Answer Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 pl-18 md:px-8 md:pb-10 md:pl-20 text-slate-500 font-quicksand font-semibold text-sm md:text-base leading-relaxed border-t border-slate-50/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
