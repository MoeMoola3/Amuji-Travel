import { motion } from "motion/react";
import { BedDouble, Bath, Maximize, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function RentalsSection() {
  return (
    <section id="rentals" className="py-32 bg-[#031E23] text-[#FDFBF7] relative overflow-hidden">
      {/* Background large text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[18vw] font-serif font-bold text-[#FDFBF7]/[0.02] pointer-events-none whitespace-nowrap z-0">
        PRIVATE ESTATES
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-[#C1A68D]" />
              <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">Residences</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-[1.1]">
              Exclusive <br/> <span className="italic text-[#C1A68D] font-light">Villas</span>
            </h2>
            <p className="text-[#FDFBF7]/70 text-lg mb-12 leading-relaxed font-sans font-light">
              For those seeking absolute privacy and bespoke service. Our exclusive beachfront estates offer a sanctuary where the Indian Ocean is your front garden.
            </p>
            
            <div className="space-y-6 mb-12 border-l border-[#C1A68D]/30 pl-6">
              {[
                "Dedicated private chef & butler",
                "Infinity pools blending with the ocean",
                "Helicopter or speedboat transfers",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-[#C1A68D] text-sm font-serif italic">0{i+1}</span>
                  <span className="text-[#FDFBF7]/90 font-sans tracking-wide text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a href="#" className="inline-flex items-center gap-4 px-8 py-4 border border-[#C1A68D] text-[#C1A68D] text-xs uppercase tracking-widest font-semibold hover:bg-[#C1A68D] hover:text-[#031E23] transition-all group">
              View the Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[3/4] md:aspect-[4/3] lg:aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] rounded-tr-xl rounded-bl-xl overflow-hidden ml-auto w-full md:w-[90%] shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1455275505851-8e604db9675a?q=80&w=1200&auto=format&fit=crop"
                alt="Tropical Beach House"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
              />
              
              {/* Glassmorphism details card overlapping the image */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#031E23] to-transparent">
                <div className="backdrop-blur-md bg-[#FDFBF7]/10 border border-[#FDFBF7]/20 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h3 className="text-3xl font-serif mb-2">Villa Flamingo</h3>
                    <p className="text-[#C1A68D] text-xs uppercase tracking-widest font-semibold">Vilanculos Coast</p>
                  </div>
                  <div className="flex gap-6 text-[#FDFBF7]/80">
                    <div className="flex flex-col items-center gap-2">
                      <BedDouble size={20} className="text-[#C1A68D]" />
                      <span className="text-xs uppercase tracking-wider">4 Beds</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <Bath size={20} className="text-[#C1A68D]" />
                      <span className="text-xs uppercase tracking-wider">4 Baths</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <Maximize size={20} className="text-[#C1A68D]" />
                      <span className="text-xs uppercase tracking-wider">450 sqm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}