import { motion } from "motion/react";
import { ShieldCheck, Diamond, HeartHandshake, Globe } from "lucide-react";

const REASONS = [
  {
    icon: <Globe strokeWidth={1} size={48} />,
    title: "Unrivaled Access",
    desc: "Decades of deep relationships unlock private islands, unmapped reefs, and exclusive estates unavailable to the public."
  },
  {
    icon: <Diamond strokeWidth={1} size={48} />,
    title: "Uncompromising Quality",
    desc: "Every touchpoint is vetted to absolute perfection. From 1000-thread-count linens to private jet logistics."
  },
  {
    icon: <HeartHandshake strokeWidth={1} size={48} />,
    title: "Devoted Concierge",
    desc: "A singular point of contact anticipates your desires, orchestrating your journey with invisible, flawless precision."
  },
  {
    icon: <ShieldCheck strokeWidth={1} size={48} />,
    title: "Absolute Discretion",
    desc: "We serve a discerning clientele with strict privacy protocols, ensuring your sanctuary remains completely yours."
  }
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-32 bg-[#031E23] relative overflow-hidden text-[#FDFBF7]">
      {/* Background abstract elements */}
      <div className="absolute -top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full border border-[#C1A68D]/10 pointer-events-none" />
      <div className="absolute top-[10%] -right-[5%] w-[40vw] h-[40vw] rounded-full border border-[#C1A68D]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-[#C1A68D]" />
              <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">The Difference</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif leading-[1.1]">
              Why Trust Us With <br/> <span className="italic text-[#C1A68D]">Your Time?</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:text-right"
          >
            <p className="text-6xl font-serif text-[#C1A68D] mb-2">15<span className="text-3xl">+</span></p>
            <p className="uppercase tracking-widest text-xs text-[#FDFBF7]/60">Years of Excellence</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {REASONS.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative ${index % 2 !== 0 ? 'lg:mt-16' : ''}`}
            >
              <div className="text-[#C1A68D] mb-8 relative inline-block">
                {reason.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FDFBF7]/5 rounded-full blur-md" />
              </div>
              <h3 className="text-2xl font-serif mb-4">{reason.title}</h3>
              <p className="text-[#FDFBF7]/60 font-sans leading-relaxed text-sm">
                {reason.desc}
              </p>
              
              {/* Subtle line indicator */}
              <div className="w-8 h-[1px] bg-[#C1A68D]/30 mt-8" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}