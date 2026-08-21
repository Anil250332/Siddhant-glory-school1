import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const PrincipalDesk = () => {
  return (
    <div className="bg-white selection:bg-primary selection:text-white">
      
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center pt-32 pb-20 overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-secondary/90 to-secondary"></div>
          {/* Decorative shapes */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-fredoka font-bold text-white uppercase tracking-tight">
              Principal's <span className="text-primary">Desk</span>
            </h1>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
            <p className="text-white/70 font-quicksand font-bold text-lg tracking-widest uppercase">Kiddy's Corner Public School</p>
          </motion.div>
        </div>
      </section>

      {/* Message Content */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-6">
            {/* Main Text Area */}
            <div className="space-y-12">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="space-y-8 text-slate-600 font-quicksand font-medium text-lg leading-relaxed"
               >
                  <p>
                    It gives me pleasure to know that you are contemplating joining our school. 
                    <b className="text-secondary"> The KIDDY'S CORNER PUBLIC SCHOOL</b> is an exciting & stimulating place to be for your son or daughter. 
                    The institution provides a very caring and supportive environment and maintains a high academic standard, 
                    fostering the well being and achievements of all students, in a way that all individuals achieve according to their fullest potential.
                  </p>

                  <div className="p-8 md:p-10 bg-slate-50 rounded-4xl border-l-8 border-primary shadow-sm relative">
                    <p>
                      The school provides a curriculum where planning supports good teaching. The teaching at KIDDY'S has its strength in the clarity of its objectives. 
                      The KIDDY'S positive and welcoming ethos is its identity. An effective vision & leadership combined with a professional dedication of the teachers provides a happy and rewarding environment for learning.
                    </p>
                  </div>

                  <p>
                    Making mistakes & learning from them is every growing child's prerogative & we at KIDDY'S provide them that atmosphere of trust & faith where they feel free to explore their talent and identify potential through a series of trials and errors.
                  </p>

                  <p>
                    Ours has been a successful, popular and happy school since we work on the belief that all children are of equal value and our task is to develop their abilities & talents. 
                    We know that every child's strength varies from one to another. Therefore it is essential to provide them a range of curricular and extra-curricular programmes for meeting the needs of a diverse population.
                  </p>

                  <p className="font-bold text-secondary text-xl border-l-4 border-secondary/10 pl-6 py-2">
                    A student from KIDDY'S should be capable of leading a rich & fulfilling life in all respects since we believe in preparing young people for a challenging & exciting future.
                  </p>
               </motion.div>

               <div className="pt-12 border-t border-slate-100 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-secondary font-fredoka font-bold text-3xl">Principal</div>
                    <div className="text-primary font-quicksand font-bold uppercase tracking-widest text-xs">Kiddy's Corner Public School</div>
                  </div>
                  <div className="flex space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <Star key={i} size={16} className="text-primary/20 fill-primary/20" />
                    ))}
                  </div>
               </div>
            </div>
        </div>
      </section>

      {/* Decorative Footer Shape */}
      <div className="h-20 bg-linear-to-b from-white to-slate-50"></div>
    </div>
  );
};

export default PrincipalDesk;
