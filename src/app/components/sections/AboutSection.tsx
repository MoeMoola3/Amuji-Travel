import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section id="about" className="py-32 bg-[#031E23] text-[#FDFBF7] relative overflow-hidden">
      
      {/* Decorative large circle in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#FDFBF7]/5 rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-[#FDFBF7]/5 rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-[3/4] rounded-tl-[120px] rounded-br-[120px] rounded-tr-2xl rounded-bl-2xl overflow-hidden border border-[#FDFBF7]/10 p-2">
              <div className="w-full h-full rounded-tl-[110px] rounded-br-[110px] rounded-tr-xl rounded-bl-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1535262412227-85541e910204?q=80&w=800&auto=format&fit=crop"
                  alt="Relaxing tropical beach"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                />
              </div>
            </div>
            
            {/* Year Badge */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#C1A68D] rounded-full flex flex-col items-center justify-center text-[#031E23] shadow-2xl">
              <span className="text-3xl font-serif">12+</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-center mt-1">Years<br/>Heritage</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 md:pl-12"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">Our Heritage</span>
              <div className="w-16 h-[1px] bg-[#C1A68D]" />
            </div>
            <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-[1.1]">
              Rooted in <span className="italic text-[#C1A68D]">Paradise</span>
            </h2>
            
            <div className="space-y-6 font-sans text-[#FDFBF7]/70 text-lg leading-relaxed mb-12 max-w-2xl">
              <p>
                Founded over a decade ago by locals who grew up exploring the hidden coves and vibrant reefs of Mozambique, our maison was born out of a profound desire to share our untouched paradise with the world.
              </p>
              <p>
                We believe in conscious, ultra-luxury tourism that honors our delicate ecosystems and uplifts our communities. When you embark on a journey with us, you aren't simply traversing an itinerary—you are being invited into the authentic soul of our homeland.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-[#FDFBF7]/10 max-w-lg">
              <div>
                <p className="text-4xl font-serif text-[#C1A68D] mb-3">10k+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]/60">Curated Journeys</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-[#C1A68D] mb-3">100%</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]/60">Bespoke Design</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}