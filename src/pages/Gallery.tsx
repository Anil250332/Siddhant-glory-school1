import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Image as ImageIcon, 
  Video, 
  Play, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  ZoomIn
} from 'lucide-react';

// Mock Data for Gallery
const galleryItems = [
  { id: 1, type: 'image', url: '/images/home1.JPG', title: 'School Building', category: 'Facilities' },
  { id: 2, type: 'image', url: '/images/home2.jpg', title: 'Campus View', category: 'Facilities' },
  { id: 3, type: 'image', url: '/images/hpme3.JPG', title: 'Academic Block', category: 'Academic' },
  { id: 4, type: 'video', url: 'https://www.youtube.com/embed/Zjsiz44vo-Q', thumbnail: '/images/home4.JPG', title: 'Annual Day Highlights', category: 'Events' },
  { id: 5, type: 'image', url: '/images/home5.jpg', title: 'Classroom Activity', category: 'Academic' },
  { id: 6, type: 'image', url: '/images/home6.jpg', title: 'Outdoor Sports', category: 'Sports' },
  { id: 7, type: 'video', url: 'https://www.youtube.com/embed/Zjsiz44vo-Q', thumbnail: '/images/home7.JPG', title: 'School Tour', category: 'Daily Life' },
  { id: 8, type: 'image', url: '/images/slider.JPG', title: 'Students Life', category: 'Daily Life' },
  { id: 9, type: 'image', url: '/images/slider2.JPG', title: 'Sports Excellence', category: 'Sports' },
  { id: 10, type: 'image', url: '/images/slider3.JPG', title: 'Cultural Fest', category: 'Events' },
  { id: 11, type: 'image', url: '/images/about.JPG', title: 'Our Ideology', category: 'Facilities' },
  { id: 12, type: 'video', url: 'https://www.youtube.com/embed/Zjsiz44vo-Q', thumbnail: '/images/home1.JPG', title: 'Assembly', category: 'Daily Life' },
];

const ITEMS_PER_PAGE = 8;

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Filtering Logic
  const filteredItems = galleryItems.filter(item => 
    filter === 'all' ? true : item.type === filter
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="bg-[#FDFDFD] min-h-screen pt-32 pb-20 selection:bg-primary selection:text-white">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[15%] left-[-5%] w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-fredoka font-bold text-xs md:text-sm mb-6 uppercase tracking-widest"
          >
            Visual Journey
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-fredoka font-bold text-secondary mb-6 leading-tight"
          >
            Our <span className="text-primary italic">Gallery.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-quicksand text-lg md:text-xl font-medium"
          >
            Capturing the vibrant moments, achievements, and daily life at Kiddy's Corner Public School.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-2xl md:rounded-full border border-slate-100 shadow-xl shadow-slate-200/20 flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: 'All Media', icon: <ZoomIn size={18} /> },
              { id: 'image', label: 'Photos', icon: <ImageIcon size={18} /> },
              { id: 'video', label: 'Videos', icon: <Video size={18} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setFilter(tab.id); setCurrentPage(1); }}
                className={`px-6 py-3 cursor-pointer rounded-xl md:rounded-full font-fredoka font-bold text-sm md:text-base flex items-center space-x-2 transition-all ${
                  filter === tab.id 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-secondary'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={filter + currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            >
              {paginatedItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => setSelectedItem(item)}
                  className="group relative aspect-square rounded-4xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <img 
                    src={item.type === 'video' ? item.thumbnail : item.url} 
                    alt="Gallery Media"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Media Type Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                    {item.type === 'video' ? <Play size={18} fill="currentColor" /> : <Maximize2 size={18} />}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-secondary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary hover:text-white hover:border-primary transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-12 h-12 rounded-full font-fredoka font-bold transition-all ${
                    currentPage === i + 1 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white border border-slate-200 text-slate-400 hover:border-primary hover:text-primary'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-secondary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary hover:text-white hover:border-primary transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-100 bg-secondary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            data-lenis-prevent
          >
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-110"
            >
              <X size={28} />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-6xl w-full aspect-video md:aspect-auto max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === 'video' ? (
                <iframe
                  src={`${selectedItem.url}?autoplay=1`}
                  className="w-full h-full min-h-[400px] md:min-h-[600px]"
                  title="Gallery Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <img 
                  src={selectedItem.url} 
                  alt="Gallery Photo"
                  className="w-full h-full object-contain"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
