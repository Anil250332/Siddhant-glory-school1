import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Mail, 
  Phone, 
  Award, 
  Users,
  CheckCircle2
} from 'lucide-react';

const staffData = [
  { 
    id: 1, 
    name: "Neelam", 
    category: "PGT", 
    subject: "Mathematics", 
    qualification: "M.Sc., B.Ed.", 
    experience: "12 Years",
    image: "/teacher_1.png",
    email: "neelam@siddhantgloryschool.com",
    bio: "Dedicated Mathematics teacher with over 12 years of experience in preparing students for competitive exams and board finals. Passionate about making complex concepts simple.",
    achievements: ["Teacher of the Year 2022", "100% Result in Class XII Boards (5 Consecutive Years)"],
    skills: ["Advanced Algebra", "Calculus Specialist", "Vedic Maths Instructor"]
  },
  { 
    id: 2, 
    name: "Poonam Yadav", 
    category: "PGT", 
    subject: "Biology", 
    qualification: "M.Sc., B.Ed.", 
    experience: "10 Years",
    image: "/teacher_2.png",
    email: "poonam@siddhantgloryschool.com",
    bio: "Passionate Biologist focusing on practical learning and experimental science. Loves to engage students in nature-based studies and biotechnology.",
    achievements: ["Science Exhibition Coordinator", "Best Lab Management Award"],
    skills: ["Genetics", "Microbiology", "Ecology"]
  },
  { 
    id: 3, 
    name: "Neelmani Vyas", 
    category: "TGT", 
    subject: "Hindi", 
    qualification: "M.A., B.Ed.", 
    experience: "15 Years",
    image: "/teacher_3.png",
    email: "neelmani@siddhantgloryschool.com",
    bio: "Linguistics expert with 15 years of experience in teaching Hindi Literature and Grammar. Focuses on promoting the beauty of our national language.",
    achievements: ["Literature Club Mentor", "National Level Poetry Winner"],
    skills: ["Hindi Literature", "Sanskrit", "Creative Writing"]
  }
];

const TeacherProfile = () => {
  const { id } = useParams();
  const teacher = staffData.find(s => s.id === Number(id));

  if (!teacher) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-bg">
        <div className="text-center">
          <h2 className="text-2xl font-fredoka font-bold text-secondary mb-4">Teacher Not Found</h2>
          <Link to="/mandatory-disclosure" className="text-primary font-bold">Back to Directory</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 bg-soft-bg">
      <div className="max-w-6xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="mb-12">
          <Link to={`/staff/${teacher.category}`} className="text-primary font-fredoka font-bold text-sm flex items-center mb-4 group">
            <ArrowRight className="rotate-180 mr-2 group-hover:-translate-x-1 transition-transform" size={16} />
            Back to {teacher.category} Faculty
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Image & Basic Info */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[3rem] p-4 shadow-2xl shadow-slate-200/50 border-4 border-white overflow-hidden"
            >
              <div className="aspect-square bg-secondary rounded-[2.5rem] overflow-hidden">
                <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-100/50 border border-slate-50 space-y-6">
              <h3 className="font-fredoka font-bold text-xl text-secondary border-b border-slate-100 pb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail size={18} />
                  </div>
                  <span className="text-sm font-quicksand font-bold text-slate-500">{teacher.email}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone size={18} />
                  </div>
                  <span className="text-sm font-quicksand font-bold text-slate-500">Ext: 10{teacher.id}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Bio & Achievements */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <div className="inline-block px-4 py-1 bg-secondary text-white rounded-full font-fredoka font-bold text-xs uppercase tracking-wider mb-4">
                {teacher.category} • {teacher.subject}
              </div>
              <h1 className="text-5xl md:text-6xl font-fredoka font-bold text-secondary leading-tight mb-6">
                {teacher.name}
              </h1>
              <p className="text-xl font-quicksand font-medium text-slate-500 leading-relaxed italic">
                "{teacher.bio}"
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Experience', value: teacher.experience, icon: Calendar },
                { label: 'Qualification', value: teacher.qualification, icon: GraduationCap },
                { label: 'Classes', value: 'VI - XII', icon: Users },
                { label: 'Subject', value: teacher.subject, icon: BookOpen },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center group hover:border-primary transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                    <stat.icon size={24} />
                  </div>
                  <span className="text-[10px] uppercase font-fredoka font-bold text-slate-400 mb-1">{stat.label}</span>
                  <span className="text-xs font-quicksand font-bold text-secondary uppercase">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Achievements & Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h4 className="font-fredoka font-bold text-lg text-secondary mb-6 flex items-center">
                  <Award className="mr-3 text-primary" /> Key Achievements
                </h4>
                <ul className="space-y-4">
                  {teacher.achievements?.map((ach, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-quicksand font-bold text-slate-500">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h4 className="font-fredoka font-bold text-lg text-secondary mb-6 flex items-center">
                  <BookOpen className="mr-3 text-primary" /> Core Expertise
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.skills?.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 bg-slate-50 text-secondary font-quicksand font-bold text-xs rounded-xl border border-slate-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default TeacherProfile;
