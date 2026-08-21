import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const staffData = [
  { id: 1, name: "Jeetendra Singh Rajput", category: "Principal", subject: "Administration", qualification: "M.A., B.Ed.", experience: "20+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jeetendra", pdfUrl: "/documents/teachers/jeetendra singh rajput.pdf" },
  { id: 2, name: "Rajani Mitra", category: "Vice Principal", subject: "Administration", qualification: "M.A., B.Ed.", experience: "18+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajani", pdfUrl: "/documents/teachers/rajani mitra .pdf" },
  { id: 3, name: "Neelmani Vyas", category: "TGT", subject: "Hindi", qualification: "M.A., B.Ed.", experience: "15 Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neelmani", pdfUrl: "/documents/teachers/neelmani vyas.pdf" },
  { id: 4, name: "Poonam Yadav", category: "PRT", subject: "Biology", qualification: "M.Sc., B.Ed.", experience: "10 Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Poonam", pdfUrl: "/documents/teachers/poonam yadav  (2).pdf" },
  { id: 5, name: "Jayshree Pisal", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jayshree", pdfUrl: "/documents/teachers/Jayshree pisal.pdf" },
  { id: 6, name: "Nupur Goyal", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nupur", pdfUrl: "/documents/teachers/Nupur goyal.pdf" },
  { id: 7, name: "Sourabh Shrivastava", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sourabh", pdfUrl: "/documents/teachers/Sourabh shrivastava.pdf" },
  { id: 8, name: "Sunil Kant", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "15+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunil", pdfUrl: "/documents/teachers/Sunil Kant sir.pdf" },
  { id: 10, name: "Anjali Baghel", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali", pdfUrl: "/documents/teachers/anjali baghel.pdf" },
  { id: 11, name: "Anshika Jain", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anshika", pdfUrl: "/documents/teachers/anshika jain.pdf" },
  { id: 12, name: "Debika Chowdhury", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Debika", pdfUrl: "/documents/teachers/debika chowdhury.pdf" },
  { id: 13, name: "Kamlesh", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kamlesh", pdfUrl: "/documents/teachers/kamlesh.pdf" },
  { id: 14, name: "Madhulata Jain", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Madhulata", pdfUrl: "/documents/teachers/madhulata jain.pdf" },
  { id: 15, name: "Meenu Shrivastava", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meenu", pdfUrl: "/documents/teachers/meenu shrivastava.pdf" },
  { id: 16, name: "Neelu Shivhare", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neelu", pdfUrl: "/documents/teachers/neelu shivhare.pdf" },
  { id: 17, name: "Palak Naaz", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Palak", pdfUrl: "/documents/teachers/palak naaz.pdf" },
  { id: 18, name: "Pinkey Singh", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pinkey", pdfUrl: "/documents/teachers/pinkey singh.pdf" },
  { id: 19, name: "Poonam Saraswat", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Saraswat", pdfUrl: "/documents/teachers/poonam saraswat.pdf" },
  { id: 20, name: "Pushpa Mishra", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pushpa", pdfUrl: "/documents/teachers/pushpa Mishra.pdf" },
  { id: 21, name: "Ramashankar Pathak", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ramashankar", pdfUrl: "/documents/teachers/ramashankar pathak.pdf" },
  { id: 22, name: "Rashi Sharma", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rashi", pdfUrl: "/documents/teachers/rashi sharma.pdf" },
  { id: 23, name: "Ruchi Chandil", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ruchi", pdfUrl: "/documents/teachers/ruchi chandil.pdf" },
  { id: 24, name: "Rupali Sharma", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rupali", pdfUrl: "/documents/teachers/rupali sharma.pdf" },
  { id: 25, name: "Sakshi Jain", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sakshi", pdfUrl: "/documents/teachers/sakshi jain.pdf" },
  { id: 26, name: "Shilpa Kulshrestha", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Shilpa", pdfUrl: "/documents/teachers/shilpa kulshrestha.pdf" },
  { id: 27, name: "Shivani ", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Shivani", pdfUrl: "/documents/teachers/shivani.pdf" },
  { id: 28, name: "Surbhi Jain", category: "TGT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Surbhi", pdfUrl: "/documents/teachers/surbhi jain.pdf" },
  { id: 29, name: "Swati Jatav", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Swati", pdfUrl: "/documents/teachers/swati jatav.pdf" },
  { id: 30, name: "Poonam Prajapati", category: "PRT", subject: "Teaching Faculty", qualification: "Qualified Professional", experience: "5+ Years", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Poonam", pdfUrl: "/documents/teachers/poonam.pdf" },
];

const StaffList = () => {
  const { category } = useParams();

  const filteredStaff = category
    ? staffData.filter(s => s.category.toLowerCase() === category.toLowerCase())
    : staffData;

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 bg-soft-bg">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <Link to="/mandatory-disclosure" className="text-primary font-fredoka font-bold text-sm flex items-center mb-4 hover:translate-x-[-4px] transition-transform">
            <ArrowRight className="rotate-180 mr-2" size={16} />
            Back
          </Link>
          <h1 className="text-4xl md:text-5xl font-fredoka font-bold text-secondary uppercase tracking-tight mb-2">
            Faculty List: <span className="text-primary">{category || "All Staff"}</span>
          </h1>
          <p className="text-slate-500 font-quicksand font-bold">
            Meet our highly qualified and dedicated teaching professionals.
          </p>
        </div>

        {/* Staff List */}
        <div className="space-y-4">
          {filteredStaff.map((teacher, idx) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 hover:shadow-md transition-all group"
            >
              <div className="flex justify-center items-center">
                <h3 className="bg-secondary text-white px-3 py-1 rounded-lg font-fredoka font-bold">{idx+1}</h3>
              </div>
              <div className="flex-1 flex flex-col md:flex-row md:items-center gap-4 md:gap-12 w-full">
                {/* Name & Category */}
                <div className="min-w-[200px]">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="font-fredoka font-bold text-lg md:text-xl text-secondary ">
                      {teacher.name}
                    </h3>

                  </div>

                </div>


              </div>

              {/* Action Button */}
              <div className="w-full md:w-auto">
                <a
                  href={teacher.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto px-8 py-4 bg-secondary text-white rounded-xl font-fredoka font-bold text-sm uppercase tracking-wider flex items-center justify-center group/btn transition-all hover:bg-primary active:scale-95 shadow-lg shadow-secondary/10"
                >
                  <span className="mr-3">View Profile</span>
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredStaff.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-quicksand font-bold italic text-lg">
              No faculty records found for this category.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default StaffList;
