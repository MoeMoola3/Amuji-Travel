import { motion } from "motion/react";
import { Compass, Waves, Sailboat, ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const ACTIVITIES = [
  {
    icon: <Waves size={24} className="text-[#031E23]" />,
    title: "World-Class Diving",
    description: "Explore the Two-Mile Reef in Bazaruto, home to dugongs, sea turtles, and vibrant coral gardens.",
    image: "https://images.unsplash.com/photo-1708649290066-5f617003b93f?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: <Sailboat size={24} className="text-[#031E23]" />,
    title: "Sunset Dhow Cruises",
    description: "Sail on a traditional Mozambican wooden boat as the sun sets over the Indian Ocean.",
    image: "https://images.unsplash.com/photo-1578981320111-c7e9426cd6e8?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: <Compass size={24} className="text-[#031E23]" />,
    title: "Island Hopping",
    description: "Discover uninhabited islands, pristine sandbanks, and hidden coves accessible only by boat.",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=800&auto=format&fit=crop",
  }
];

export function ActivitiesSection() {
  return (
    <section id="activities" className="py-32 bg-[#FDFBF7] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-[#C1A68D]/5 rounded-bl-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#C1A68D]" />
            <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">Experiences</span>
            <div className="w-12 h-[1px] bg-[#C1A68D]" />
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-serif text-[#031E23] leading-tight mb-8"
          >
            Awaken Your <span className="italic text-[#C1A68D]">Senses</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#031E23]/70 text-lg font-sans"
          >
            From the depths of the ocean to the peaks of coastal dunes, immerse yourself in the natural wonders of Mozambique.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {ACTIVITIES.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className={`group relative flex flex-col ${index === 1 ? 'md:mt-24' : ''}`}
            >
              <div className={`relative h-[450px] mb-8 overflow-hidden shadow-2xl shadow-[#031E23]/5 ${index % 2 === 0 ? 'rounded-tl-[80px] rounded-br-[80px] rounded-tr-2xl rounded-bl-2xl' : 'rounded-tr-[80px] rounded-bl-[80px] rounded-tl-2xl rounded-br-2xl'}`}>
                <ImageWithFallback
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-[#031E23]/10 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Floating icon */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-[#FDFBF7] rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                  {activity.icon}
                </div>
              </div>
              
              <div className="px-4">
                <h3 className="text-2xl font-serif text-[#031E23] mb-4 group-hover:text-[#C1A68D] transition-colors flex justify-between items-center">
                  {activity.title}
                  <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-[#C1A68D]" />
                </h3>
                <p className="text-[#031E23]/60 font-sans leading-relaxed">
                  {activity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}