import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "The day-cum-boarding hostel facilities are extremely secure, clean, and disciplined. My son has shown remarkable growth in both his academics and physical sports since joining Siddhant Glory.",
    author: "Mr. Rajesh Sharma",
    role: "Parent of Class X Student",
    tag: "Hostel & Safety",
    rating: 5,
    initials: "RS"
  },
  {
    quote: "The integration of smart AV classrooms and advanced computer labs makes complex subjects interactive. Teachers here are highly professional and pay individual attention to every child.",
    author: "Mrs. Sunita Gupta",
    role: "Parent of Class VIII Student",
    tag: "Smart Classes",
    rating: 5,
    initials: "SG"
  },
  {
    quote: "Siddhant Glory School's legacy shines through their moral-centered education. They don't just teach from textbooks; they prepare students to be responsible leaders.",
    author: "Dr. Alok Dubey",
    role: "Parent of Class XII Student",
    tag: "Academic Legacy",
    rating: 5,
    initials: "AD"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-10 left-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-white font-fredoka font-semibold text-xs md:text-sm uppercase tracking-[0.2em] bg-primary px-4 py-1.5 rounded-full">
            Voice of Parents
          </span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-fredoka font-bold text-secondary mt-4 mb-3"
          >
            What Our Families Say
          </motion.h2>
          <p className="text-slate-500 font-quicksand font-bold text-sm md:text-base max-w-xl mx-auto">
            Real feedback from parents who trusted Siddhant Glory School with their children's future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="bg-white border border-primary/10 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative group"
            >
     
              <div>
                {/* Category Badge & Stars */}
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-primary text-[10px] md:text-xs font-fredoka font-semibold tracking-wider">
                    {item.tag}
                  </span>
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Quote */}
                <p className="text-slate-600 font-quicksand font-medium text-sm md:text-base leading-relaxed mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                {/* Custom Avatar with sky-blue gradients */}
                <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-primary to-sky-400 text-white font-fredoka font-bold flex items-center justify-center shadow-md">
                  {item.initials}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-fredoka font-bold text-secondary text-sm md:text-base">
                    {item.author}
                  </span>
                  <span className="font-quicksand font-bold text-slate-400 text-[10px] md:text-xs tracking-wider uppercase">
                    {item.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
