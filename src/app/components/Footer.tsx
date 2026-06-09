import { Palmtree, Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#031E23] text-[#FDFBF7] py-24 border-t border-[#FDFBF7]/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-12">
        <div className="col-span-1 md:col-span-1 space-y-8">
          <div className="font-serif text-3xl font-bold text-[#FDFBF7] uppercase tracking-widest">
            Mozambico<span className="text-[#C1A68D]">.</span>
          </div>
          <p className="text-[#FDFBF7]/60 text-sm leading-relaxed font-sans max-w-sm">
            Curating unforgettable island escapes and bespoke luxury experiences in the heart of Mozambique's untouched archipelagos.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-[#FDFBF7]/20 flex items-center justify-center text-[#FDFBF7]/80 hover:bg-[#C1A68D] hover:border-[#C1A68D] hover:text-[#031E23] transition-all">
              <Instagram size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#FDFBF7]/20 flex items-center justify-center text-[#FDFBF7]/80 hover:bg-[#C1A68D] hover:border-[#C1A68D] hover:text-[#031E23] transition-all">
              <Facebook size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#FDFBF7]/20 flex items-center justify-center text-[#FDFBF7]/80 hover:bg-[#C1A68D] hover:border-[#C1A68D] hover:text-[#031E23] transition-all">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#C1A68D] mb-8">Collections</h4>
          <ul className="space-y-4 text-sm text-[#FDFBF7]/70 font-sans">
            <li><a href="#hotels" className="hover:text-[#C1A68D] transition-colors inline-block hover:translate-x-1 transform duration-300">Sanctuaries</a></li>
            <li><a href="#activities" className="hover:text-[#C1A68D] transition-colors inline-block hover:translate-x-1 transform duration-300">Experiences</a></li>
            <li><a href="#rentals" className="hover:text-[#C1A68D] transition-colors inline-block hover:translate-x-1 transform duration-300">Private Estates</a></li>
            <li><a href="#services" className="hover:text-[#C1A68D] transition-colors inline-block hover:translate-x-1 transform duration-300">Concierge</a></li>
            <li><a href="#about" className="hover:text-[#C1A68D] transition-colors inline-block hover:translate-x-1 transform duration-300">Our Heritage</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#C1A68D] mb-8">Maison</h4>
          <ul className="space-y-6 text-sm text-[#FDFBF7]/70 font-sans">
            <li className="flex items-start gap-4 group">
              <MapPin size={16} className="text-[#C1A68D] shrink-0 mt-1" />
              <span className="group-hover:text-[#C1A68D] transition-colors cursor-pointer leading-relaxed">Avenida da Marginal<br />Maputo, Mozambique</span>
            </li>
            <li className="flex items-center gap-4 group">
              <Phone size={16} className="text-[#C1A68D] shrink-0" />
              <span className="group-hover:text-[#C1A68D] transition-colors cursor-pointer">+258 84 123 4567</span>
            </li>
            <li className="flex items-center gap-4 group">
              <Mail size={16} className="text-[#C1A68D] shrink-0" />
              <span className="group-hover:text-[#C1A68D] transition-colors cursor-pointer">concierge@mozambico.co</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#C1A68D] mb-8">The Journal</h4>
          <p className="text-[#FDFBF7]/70 text-sm mb-6 font-sans">
            Subscribe for exclusive insights and editorial features from our coastal retreat.
          </p>
          <form className="relative group">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent border-b border-[#FDFBF7]/20 text-[#FDFBF7] pb-3 outline-none focus:border-[#C1A68D] transition-colors placeholder:text-[#FDFBF7]/30 text-sm font-sans"
            />
            <button type="submit" className="absolute right-0 top-0 text-[#C1A68D] hover:text-[#FDFBF7] transition-colors">
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-[#FDFBF7]/10 flex flex-col md:flex-row items-center justify-between text-[#FDFBF7]/40 text-xs font-sans tracking-wider uppercase">
        <p>&copy; {new Date().getFullYear()} Mozambico. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#C1A68D] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#C1A68D] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}