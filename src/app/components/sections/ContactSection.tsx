import { motion } from "motion/react";
import { Send, ArrowRight } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#C1A68D]" />
            <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold">Inquiries</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif text-[#031E23] leading-[1.1] mb-8">
            Begin Your <br/> <span className="italic text-[#C1A68D]">Journey</span>
          </h2>
          <p className="text-[#031E23]/70 text-lg mb-12 font-sans leading-relaxed">
            Reach out to our dedicated travel advisors. We are at your disposal to craft the bespoke Mozambican escape you envision.
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-[#031E23]/50 text-xs uppercase tracking-widest font-semibold mb-2">Direct Line</p>
              <p className="text-2xl font-serif text-[#031E23]">+258 84 123 4567</p>
            </div>
            <div>
              <p className="text-[#031E23]/50 text-xs uppercase tracking-widest font-semibold mb-2">Email</p>
              <p className="text-xl font-serif text-[#031E23] hover:text-[#C1A68D] transition-colors cursor-pointer">concierge@mozambico.co</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-[#031E23] p-10 md:p-14 text-left shadow-2xl relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C1A68D] rounded-bl-full pointer-events-none opacity-20" />

          {submitted ? (
            <div className="h-[500px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 border border-[#C1A68D] text-[#C1A68D] rounded-full flex items-center justify-center mb-6">
                <Send size={24} />
              </div>
              <h3 className="text-3xl font-serif text-[#FDFBF7] mb-4">Request Received</h3>
              <p className="text-[#FDFBF7]/70 font-sans">An advisor will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 gap-8">
                <div className="relative border-b border-[#FDFBF7]/20 pb-2 focus-within:border-[#C1A68D] transition-colors">
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full bg-transparent outline-none text-[#FDFBF7] placeholder-[#FDFBF7]/30 peer font-sans text-sm"
                    placeholder=" "
                  />
                  <label htmlFor="name" className="absolute left-0 top-0 text-[#FDFBF7]/50 text-sm uppercase tracking-widest pointer-events-none peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-[#C1A68D] peer-valid:-top-5 peer-valid:text-[10px] transition-all">
                    Full Name
                  </label>
                </div>

                <div className="relative border-b border-[#FDFBF7]/20 pb-2 focus-within:border-[#C1A68D] transition-colors">
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="w-full bg-transparent outline-none text-[#FDFBF7] placeholder-[#FDFBF7]/30 peer font-sans text-sm"
                    placeholder=" "
                  />
                  <label htmlFor="email" className="absolute left-0 top-0 text-[#FDFBF7]/50 text-sm uppercase tracking-widest pointer-events-none peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-[#C1A68D] peer-valid:-top-5 peer-valid:text-[10px] transition-all">
                    Email Address
                  </label>
                </div>
              </div>
              
              <div className="relative border-b border-[#FDFBF7]/20 pb-2 focus-within:border-[#C1A68D] transition-colors">
                <select 
                  id="interest"
                  className="w-full bg-transparent outline-none text-[#FDFBF7] placeholder-[#FDFBF7]/30 peer font-sans text-sm appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="text-gray-900">Area of Interest</option>
                  <option value="villas" className="text-gray-900">Private Villas</option>
                  <option value="resorts" className="text-gray-900">Luxury Resorts</option>
                  <option value="yachts" className="text-gray-900">Yacht Charters</option>
                  <option value="general" className="text-gray-900">General Inquiry</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#C1A68D]">
                  <ArrowDown size={14} />
                </div>
              </div>

              <div className="relative border-b border-[#FDFBF7]/20 pb-2 focus-within:border-[#C1A68D] transition-colors mt-8">
                <textarea 
                  id="message"
                  rows={3}
                  className="w-full bg-transparent outline-none text-[#FDFBF7] placeholder-[#FDFBF7]/30 peer font-sans text-sm resize-none mt-4"
                  placeholder=" "
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-0 text-[#FDFBF7]/50 text-sm uppercase tracking-widest pointer-events-none peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-[#C1A68D] peer-valid:-top-2 peer-valid:text-[10px] transition-all">
                  How may we assist you?
                </label>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full border border-[#C1A68D] text-[#C1A68D] uppercase tracking-widest text-xs font-semibold py-5 hover:bg-[#C1A68D] hover:text-[#031E23] transition-colors disabled:opacity-50 flex items-center justify-center gap-3 mt-8 group"
              >
                {isSubmitting ? "Submitting..." : "Send Inquiry"}
                {!isSubmitting && <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// Inline Icon to keep file self-contained
function ArrowDown({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}