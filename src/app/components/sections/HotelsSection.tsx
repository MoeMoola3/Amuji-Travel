import { motion } from "motion/react";
import { MapPin, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const HOTELS = [
  {
    id: 1,
    name: "Benguerra Island Lodge",
    location: "Bazaruto Archipelago",
    image: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?q=80&w=1200&auto=format&fit=crop",
    price: "From $850/night",
    description: "Nestled in a protected marine reserve, experience absolute seclusion where ivory sands meet the crystalline Indian Ocean. Barefoot luxury redefined."
  },
  {
    id: 2,
    name: "Azura Quilalea Resort",
    location: "Quirimbas Archipelago",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200&auto=format&fit=crop",
    price: "From $1,200/night",
    description: "A completely private, uninhabited island paradise surrounded by untouched coral reefs. A haven for those seeking ultimate privacy and eco-luxury."
  },
  {
    id: 3,
    name: "Machangulo Beach Lodge",
    location: "Santa Maria Peninsula",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop",
    price: "From $450/night",
    description: "Perched high on the dunes with panoramic views where the maputo bay meets the indian ocean. An intimate retreat perfect for the adventurous soul."
  }
];

export function HotelsSection() {
  return (
    <section id="hotels" className="py-32 bg-[#031E23] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-24 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-[#C1A68D]" />
              <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">The Collection</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-[#FDFBF7] leading-[1.1]">
              Curated <br/> <span className="italic text-[#C1A68D]">Sanctuaries</span>
            </h2>
          </div>
          <p className="text-[#FDFBF7]/60 text-lg max-w-sm font-sans mb-4">
            Discover our hand-picked selection of the most exclusive private islands and secluded coastal retreats in Mozambique.
          </p>
        </div>

        <div className="space-y-32 md:space-y-48">
          {HOTELS.map((hotel, index) => (
            <div key={hotel.id} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24 relative`}>
              
              {/* Massive background number */}
              <div className={`absolute top-1/2 -translate-y-1/2 ${index % 2 !== 0 ? '-left-10 lg:left-0' : '-right-10 lg:right-0'} text-[25vw] leading-none font-serif font-bold text-[#FDFBF7]/[0.03] pointer-events-none z-0 select-none`}>
                0{index + 1}
              </div>

              <motion.div 
                className="w-full lg:w-3/5 relative z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className={`aspect-[4/5] md:aspect-[4/3] overflow-hidden ${index % 2 === 0 ? 'rounded-tl-[100px] rounded-br-[100px] rounded-tr-xl rounded-bl-xl' : 'rounded-tr-[100px] rounded-bl-[100px] rounded-tl-xl rounded-br-xl'}`}>
                  <ImageWithFallback 
                    src={hotel.image} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out" 
                  />
                </div>
              </motion.div>

              <motion.div 
                className="w-full lg:w-2/5 flex flex-col items-start z-10"
                initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 text-[#C1A68D] text-xs uppercase tracking-[0.2em] mb-6 font-semibold">
                  <MapPin size={14} />
                  {hotel.location}
                </div>
                <h3 className="text-4xl lg:text-5xl font-serif text-[#FDFBF7] mb-6 leading-[1.1]">
                  {hotel.name}
                </h3>
                <p className="text-[#FDFBF7]/70 font-sans mb-10 text-lg leading-relaxed">
                  {hotel.description}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full border-t border-[#FDFBF7]/10 pt-8 gap-6">
                  <span className="text-[#C1A68D] font-serif text-2xl italic">{hotel.price}</span>
                  <a href="#" className="flex items-center gap-3 text-[#FDFBF7] text-xs uppercase tracking-widest hover:text-[#C1A68D] transition-colors group font-semibold">
                    Reserve
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}