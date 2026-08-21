import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Users, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Submit Enquiry",
    desc: "Fill out the online enquiry form or visit our campus near Ghosipura Station Rd, Gwalior.",
    icon: <ClipboardList size={20} />,
    tag: "Online/Offline Form"
  },
  {
    number: "02",
    title: "Campus Tour",
    desc: "Visit classrooms, labs, and day-cum-boarding hostel facilities, and interact with counselors.",
    icon: <Users size={20} />,
    tag: "Guided Tour"
  },
  {
    number: "03",
    title: "Document Submission",
    desc: "Submit the registration form along with academic transcripts, Transfer Certificate, and Birth Certificate.",
    icon: <FileText size={20} />,
    tag: "Verification"
  },
  {
    number: "04",
    title: "Allotment & Join",
    desc: "Secure the seat, pay fees, and collect uniform/books details to start the academic journey.",
    icon: <CheckCircle size={20} />,
    tag: "Seat Confirmed"
  }
];

const AdmissionProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Desktop Central Track progress animation
      gsap.fromTo(".v-line-progress",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 35%",
            end: "bottom 65%",
            scrub: true,
          }
        }
      );

      // Mobile Left Track progress animation
      gsap.fromTo(".v-line-progress-mobile",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 35%",
            end: "bottom 65%",
            scrub: true,
          }
        }
      );

      // Loop through each row to apply individual blur & slide scrolling animations
      gsap.utils.toArray<HTMLElement>(".step-item-row").forEach((row, idx) => {
        const isLeft = idx % 2 === 0;
        const card = row.querySelector(".step-card-box");
        const node = row.querySelector(".step-node");

        // Card animation: slide + fade + blur filter transition on scroll
        gsap.fromTo(card,
          {
            opacity: 0,
            x: isLeft ? -100 : 100,
            scale: 0.9,
            filter: "blur(15px)"
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              toggleActions: "play none none none"
            }
          }
        );

        // Node animation: scales up when reached
        gsap.fromTo(node,
          { scale: 0, backgroundColor: "#ffffff", borderColor: "#cbd5e1" },
          {
            scale: 1,
            backgroundColor: "#ffffff",
            borderColor: "#0284c7",
            duration: 0.6,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              toggleActions: "play none none none"
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-soft-bg relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-10 left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        {/* Header */}
        <div className="mb-20">
          <span className="text-white font-fredoka font-semibold text-xs md:text-sm uppercase tracking-[0.2em] bg-primary px-4 py-1.5 rounded-full">
            Admissions Open 2026-27
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-bold text-secondary mt-4 mb-4 tracking-tight">
            How to Get Admission
          </h2>
          <p className="text-slate-500 font-quicksand font-bold text-sm md:text-base max-w-xl mx-auto">
            A simple, transparent 4-step process to enroll your child at Siddhant Glory School.
          </p>
        </div>

        {/* Steps Timeline Container */}
        <div className="steps-container relative max-w-5xl mx-auto mt-16 mb-20 px-2 sm:px-6">
          
          {/* Desktop Central Connecting Timeline (Guides + Filled Line) */}
          <div className="absolute left-1/2 top-4 bottom-4 w-1 bg-slate-200/50 -translate-x-1/2 rounded-full hidden lg:block" />
          <div className="v-line-progress absolute left-1/2 top-4 bottom-4 w-1 bg-linear-to-b from-primary to-sky-400 -translate-x-1/2 rounded-full origin-top hidden lg:block" />

          {/* Mobile Left-Aligned Connecting Timeline (Guides + Filled Line) */}
          <div className="absolute left-[24px] top-4 bottom-4 w-1 bg-slate-200/50 rounded-full lg:hidden" />
          <div className="v-line-progress-mobile absolute left-[24px] top-4 bottom-4 w-1 bg-linear-to-b from-primary to-sky-400 rounded-full origin-top lg:hidden" />

          {/* Steps Grid Rows */}
          <div className="space-y-12 lg:space-y-16 relative z-20">
            {steps.map((step, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className="step-item-row grid grid-cols-[auto_1fr] lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-16 relative"
                >
                  {/* Center Node (Column 1 on mobile, Column 2 on desktop) */}
                  <div className="step-node col-start-1 lg:col-start-2 row-start-1 w-12 h-12 rounded-full bg-white border-2 border-slate-200 text-primary font-fredoka font-bold flex items-center justify-center shadow-md z-30 select-none shrink-0 relative lg:mx-auto">
                    {step.number}
                  </div>

                  {/* Card Content (Column 2 on mobile; Column 1 or 3 on desktop depending on side) */}
                  <div 
                    className={`step-card-box col-start-2 row-start-1 w-full ${
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-3'
                    }`}
                  >
                    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-6 sm:p-8 shadow-xs hover:shadow-xl hover:border-primary/25 transition-all duration-500 relative overflow-hidden cursor-pointer group text-left">
                      {/* Watermark Number */}
                      <span className="absolute -bottom-8 -right-6 text-8xl font-fredoka font-bold text-slate-100/70 select-none group-hover:text-primary/5 transition-colors duration-500 pointer-events-none">
                        {step.number}
                      </span>

                      {/* Icon Node */}
                      <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        {step.icon}
                      </div>

                      {/* Sub-tag */}
                      <span className="text-[10px] font-quicksand font-bold text-primary bg-primary/5 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2.5 inline-block">
                        {step.tag}
                      </span>

                      {/* Title */}
                      <h4 className="font-fredoka font-bold text-base sm:text-lg text-secondary mb-2">
                        {step.title}
                      </h4>

                      {/* Description */}
                      <p className="text-slate-500 font-quicksand font-semibold text-xs sm:text-sm leading-relaxed relative z-10">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="inline-block">
          <Link
            to="/admission"
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary/95 text-white font-fredoka font-bold text-sm md:text-base px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
          >
            <span>Start Admission Enquiry</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcessSection;
