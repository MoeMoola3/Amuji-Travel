import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, MapPin } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useRef } from "react";

export function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[800px] w-full bg-[#FDFBF7] overflow-hidden flex items-center"
    >
      {/* Background Decorative Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        {/* <h1 className="text-[20vw] font-serif font-bold whitespace-nowrap text-[#031E23]">MOZAMBIQUE</h1> */}
        <h1 className="text-[50vw] font-serif font-bold whitespace-nowrap text-[#031E23]">
          <img
            src="assets/amuji-travel-logo.png"
            alt="Mozambique Logo"
            className="w-[50vw] h-auto inline-block"
          />
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Content */}
        <motion.div
          className="lg:col-span-5 flex flex-col items-start z-20"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-[#C1A68D]" />
            <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">
              Vilankulo, Mozambique
            </span>
          </div>

          <h2 className="text-6xl md:text-8xl font-serif text-[#031E23] leading-[0.9] mb-8">
            Beyond <br />
            <span className="italic text-[#0D3E46]">Ordinary.</span>
          </h2>

          <p className="text-[#031E23]/70 max-w-md text-lg leading-relaxed mb-10 font-sans">
            Curated ultra-luxury experiences where raw African beauty meets
            unparalleled elegance. Surrender to the rhythm of the Indian Ocean.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#hotels"
              className="group relative px-8 py-4 bg-[#031E23] text-[#FDFBF7] overflow-hidden rounded-none"
            >
              <span className="relative z-10 font-medium tracking-wide text-sm uppercase">
                Curate Your Journey
              </span>
              <div className="absolute inset-0 bg-[#C1A68D] transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
            </a>
            <a
              href="#hotels"
              className="w-14 h-14 rounded-full border border-[#031E23]/20 flex items-center justify-center hover:border-[#C1A68D] hover:bg-[#C1A68D] hover:text-[#FDFBF7] transition-all text-[#031E23]"
            >
              <ArrowDown size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Images / Composition */}
        <div className="lg:col-span-7 relative h-[600px] w-full hidden lg:block">
          <motion.div
            style={{ y: y1 }}
            className="absolute top-0 right-0 w-[60%] h-[80%] rounded-tl-[120px] rounded-br-[120px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl z-10"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1512100356356-de1b84283e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpc2xhbmQlMjB0cmF2ZWwlMjBhZXJpYWx8ZW58MXx8fHwxNzgwOTE2MzM0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Aerial view"
              className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-[#031E23]/10" />
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-0 left-[10%] w-[45%] h-[55%] rounded-tr-[80px] rounded-bl-[80px] rounded-tl-xl rounded-br-xl overflow-hidden shadow-2xl z-20 border-4 border-[#FDFBF7]"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1664189767954-e4e605ae46da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWFjaCUyMHJlc29ydCUyMGludGVyaW9yfGVufDF8fHx8MTc4MDkxNjMzN3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Resort interior"
              className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
            />
          </motion.div>

          {/* Floating Badge */}
          <motion.div
            className="absolute top-1/2 left-1/4 -translate-y-1/2 z-30 w-32 h-32 rounded-full bg-[#C1A68D] text-[#031E23] flex flex-col items-center justify-center shadow-xl"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.8, type: "spring" }}
          >
            <MapPin size={24} className="mb-1" />
            <span className="text-xs font-bold tracking-widest uppercase text-center">
              Premium
              <br />
              Locations
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
