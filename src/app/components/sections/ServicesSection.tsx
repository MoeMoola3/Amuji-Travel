import { motion } from "motion/react";
import { UtensilsCrossed, Sparkles, Sailboat, Map } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const SERVICES = [
  {
    icon: <UtensilsCrossed size={24} />,
    title: "Culinary Expeditions",
    desc: "Private chefs crafting hyper-local seafood menus, served on secluded sandbanks at twilight.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Holistic Sanctum",
    desc: "African botanical spa therapies performed in open-air pavilions synchronized with the ocean's rhythm.",
  },
  {
    icon: <Sailboat size={24} />,
    title: "Nautical Charters",
    desc: "Fully crewed catamaran journeys through the Bazaruto Archipelago, discovering untouched atolls.",
  },
  {
    icon: <Map size={24} />,
    title: "Curated Safaris",
    desc: "Seamlessly connect your coastal retreat with elite, private mainland wildlife encounters.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-32 bg-[#FDFBF7] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Left Side: Services List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-[#C1A68D]" />
              <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">
                Our Expertise
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-[#031E23] mb-8 leading-[1.1]">
              Elevated <br />{" "}
              <span className="italic text-[#C1A68D]">Experiences</span>
            </h2>
            <p className="text-[#031E23]/70 text-lg mb-16 font-sans leading-relaxed max-w-md">
              We orchestrate beyond the ordinary. Our elite concierge team
              designs moments that resonate long after your footprints wash from
              the sand.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="w-14 h-14 rounded-full bg-[#031E23]/5 flex items-center justify-center text-[#C1A68D] mb-6 group-hover:bg-[#C1A68D] group-hover:text-[#FDFBF7] transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif text-[#031E23] mb-3 group-hover:text-[#C1A68D] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#031E23]/60 font-sans leading-relaxed text-sm">
                    {service.desc}
                  </p>
                  <div className="absolute -bottom-4 left-0 w-0 h-[1px] bg-[#C1A68D] group-hover:w-full transition-all duration-500" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Imagery */}
          <div className="w-full lg:w-1/2 relative h-[800px]">
            {/* Main image with geometric leaf motif */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              // className="absolute right-0 top-10 w-[90%] h-[85%] rounded-tl-[120px] rounded-br-[120px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl z-10"
              className="absolute right-0 top-10 w-[90%] h-[85%] rounded-tl-[120px] rounded-br-[10px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl z-10"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1080&auto=format&fit=crop"
                alt="Luxury Spa Treatment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[3s] ease-out"
              />
              <div className="absolute inset-0 bg-[#031E23]/10 hover:bg-transparent transition-colors duration-700 pointer-events-none" />
            </motion.div>

            {/* Floating smaller image with reverse geometric motif */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              // className="absolute left-0 bottom-0 w-[55%] h-[40%] rounded-tr-[80px] rounded-bl-[80px] rounded-tl-xl rounded-br-xl overflow-hidden shadow-2xl z-20 border-8 border-[#FDFBF7]"
              className="absolute left-0 bottom-0 w-[50%] h-[35%] rounded-tr-[40px] rounded-bl-[40px] rounded-tl-[40px] rounded-br-[40px] overflow-hidden shadow-2xl z-20 border-7 border-[#FDFBF7]"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762118140870-62dd904d3e5b?q=80&w=600&auto=format&fit=crop"
                alt="Experiential Dining"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Glassmorphism accent card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute top-1/2 -right-8 -translate-y-1/2 z-30 p-6 backdrop-blur-xl bg-[#FDFBF7]/80 border border-[#FDFBF7] shadow-xl rounded-tl-3xl rounded-br-3xl"
            >
              <p className="font-serif text-[#031E23] text-4xl mb-1">24/7</p>
              <p className="text-[#C1A68D] text-xs uppercase tracking-widest font-semibold">
                Personal Attendant
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
