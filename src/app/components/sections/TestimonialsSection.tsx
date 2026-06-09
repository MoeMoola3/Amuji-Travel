import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const TESTIMONIALS = [
  {
    quote: "An absolute masterclass in luxury travel. We didn't lift a finger from the moment our private flight touched down. The secluded sandbank dinner was an ethereal experience.",
    author: "Eleanor & James V.",
    location: "London, UK"
  },
  {
    quote: "They understand the rare alchemy of perfect service: omnipresent yet entirely invisible. Our villa was a sanctuary, and the yacht charter exceeded our highest expectations.",
    author: "Marcus T.",
    location: "New York, USA"
  },
  {
    quote: "We've traveled extensively, but the level of personalization here is unprecedented. The curated diving excursions unveiled a side of the ocean we had never seen before.",
    author: "The Laurent Family",
    location: "Paris, France"
  }
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-32 bg-[#FDFBF7] relative overflow-hidden">
      
      {/* Background imagery with the geometric leaf mask */}
      <div className="absolute inset-0 z-0 opacity-[0.03]">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1677832725254-7f4f7d84792c?q=80&w=2000&auto=format&fit=crop"
          alt="Ocean Horizon"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16">
          <Quote className="text-[#C1A68D] mb-6 opacity-50" size={48} strokeWidth={1} />
          <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold mb-4">Guest Perspectives</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#031E23] leading-[1.1]">
            Words from <span className="italic text-[#C1A68D]">Our Guests</span>
          </h2>
        </div>

        <div className="relative h-[300px] md:h-[250px] flex items-center justify-center max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
              <p className="text-2xl md:text-4xl font-serif text-[#031E23] leading-relaxed mb-10">
                "{TESTIMONIALS[currentIndex].quote}"
              </p>
              
              <div className="flex flex-col items-center">
                <div className="w-8 h-[1px] bg-[#C1A68D] mb-4" />
                <p className="font-serif text-[#031E23] text-lg">{TESTIMONIALS[currentIndex].author}</p>
                <p className="text-[#031E23]/50 text-xs uppercase tracking-widest mt-1">{TESTIMONIALS[currentIndex].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Navigation */}
        <div className="flex items-center justify-center gap-6 mt-16">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-[#031E23]/20 flex items-center justify-center text-[#031E23] hover:bg-[#031E23] hover:text-[#FDFBF7] transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`h-1 transition-all duration-300 ${i === currentIndex ? 'w-8 bg-[#C1A68D]' : 'w-2 bg-[#C1A68D]/30'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-[#031E23]/20 flex items-center justify-center text-[#031E23] hover:bg-[#031E23] hover:text-[#FDFBF7] transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </section>
  );
}