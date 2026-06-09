// import { motion } from "motion/react";
// import { Star, Clock, CalendarDays, ArrowRight } from "lucide-react";
// import { ImageWithFallback } from "../figma/ImageWithFallback";

// export function FeaturedSection() {
//   return (
//     <section id="featured" className="py-32 bg-[#FDFBF7] relative overflow-hidden">
//       {/* Background Decorative Pattern */}
//       <div className="absolute top-0 right-0 w-[800px] h-[800px] border-[1px] border-[#C1A68D]/20 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
//       <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[1px] border-[#C1A68D]/20 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

//       <div className="max-w-7xl mx-auto px-6 relative z-10">
//         <div className="flex flex-col lg:flex-row gap-16 items-center">

//           {/* Left: Content */}
//           <motion.div
//             className="w-full lg:w-5/12 flex flex-col items-start z-20"
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.8 }}
//           >
//             <div className="flex items-center gap-4 mb-8">
//               <div className="w-12 h-[1px] bg-[#C1A68D]" />
//               <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold flex items-center gap-2">
//                 <Star size={12} className="fill-current" />
//                 Featured Journey
//               </span>
//             </div>

//             <h2 className="text-5xl md:text-7xl font-serif text-[#031E23] leading-[1.1] mb-8">
//               The <span className="italic text-[#C1A68D]">Mozambique</span> <br/> Masterpiece
//             </h2>

//             <p className="text-[#031E23]/70 text-lg leading-relaxed mb-10 font-sans">
//               Our signature 10-day itinerary blending untamed wilderness with supreme luxury. Fly by private helicopter over the Bazaruto Archipelago, sail on a crewed yacht, and reside in a secluded coastal estate.
//             </p>

//             <div className="flex flex-col gap-6 mb-12 w-full">
//               <div className="flex items-center gap-6 border-b border-[#031E23]/10 pb-6">
//                 <div className="w-12 h-12 rounded-full border border-[#C1A68D]/30 flex items-center justify-center text-[#C1A68D]">
//                   <Clock size={20} />
//                 </div>
//                 <div>
//                   <p className="text-[#031E23] font-serif text-xl">10 Days / 9 Nights</p>
//                   <p className="text-[#031E23]/50 text-xs uppercase tracking-widest mt-1">Duration</p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-6 border-b border-[#031E23]/10 pb-6">
//                 <div className="w-12 h-12 rounded-full border border-[#C1A68D]/30 flex items-center justify-center text-[#C1A68D]">
//                   <CalendarDays size={20} />
//                 </div>
//                 <div>
//                   <p className="text-[#031E23] font-serif text-xl">Year-Round</p>
//                   <p className="text-[#031E23]/50 text-xs uppercase tracking-widest mt-1">Availability</p>
//                 </div>
//               </div>
//             </div>

//             <a href="#contact" className="group relative px-8 py-4 bg-[#031E23] text-[#FDFBF7] overflow-hidden rounded-none flex items-center gap-4 border border-[#031E23]">
//               <span className="relative z-10 font-medium tracking-wide text-sm uppercase">Discover the Itinerary</span>
//               <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
//               <div className="absolute inset-0 bg-[#C1A68D] transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
//             </a>
//           </motion.div>

//           {/* Right: Image & Floating Elements */}
//           <motion.div
//             className="w-full lg:w-7/12 relative"
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 1, delay: 0.2 }}
//           >
//             {/* The main featured image using the geometric leaf motif */}
//             <div className="relative aspect-[4/5] md:aspect-square w-full rounded-tl-[120px] rounded-br-[120px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl z-10">
//               <ImageWithFallback
//                 src="https://images.unsplash.com/photo-1775440624960-71ad77cde889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMHRyb3BpY2FsJTIwaXNsYW5kfGVufDF8fHx8MTc4MDkxOTAxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
//                 alt="Featured Journey - Yacht in Mozambique"
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#031E23]/60 via-transparent to-transparent pointer-events-none" />
//             </div>

//             {/* Floating details card */}
//             <motion.div
//               className="absolute -bottom-10 md:bottom-10 -left-6 md:-left-16 z-30 p-8 backdrop-blur-xl bg-[#FDFBF7]/90 border border-[#FDFBF7] shadow-xl w-[90%] md:w-[320px] rounded-tr-[60px] rounded-bl-[60px] rounded-tl-xl rounded-br-xl"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.6 }}
//             >
//               <p className="text-[#C1A68D] text-xs uppercase tracking-[0.2em] font-semibold mb-2">Curated Inclusions</p>
//               <ul className="space-y-3">
//                 {['Private Helicopter Transfers', 'Exclusive Island Villa', 'Crewed Catamaran Charter', 'Personal Concierge'].map((item, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[#C1A68D] mt-2 shrink-0" />
//                     <span className="text-[#031E23]/80 font-sans text-sm">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const packages = [
  {
    id: 1,
    title: "The Mozambique Masterpiece",
    duration: "10 Days",
    location: "Bazaruto & Private Yacht",
    description:
      "Our signature itinerary blending untamed wilderness with supreme luxury. Fly by private helicopter, sail on a crewed yacht, and reside in a secluded coastal estate.",
    image:
      "https://images.unsplash.com/photo-1775440624960-71ad77cde889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMHRyb3BpY2FsJTIwaXNsYW5kfGVufDF8fHx8MTc4MDkxOTAxNXww&ixlib=rb-4.1.0&q=80&w=1080",
    delay: 0,
    reverseRadius: false,
    aspect: "aspect-[3/4]",
  },
  {
    id: 2,
    title: "Quirimbas Archipelago Escape",
    duration: "7 Days",
    location: "Quirimbas Islands",
    description:
      "Dive into pristine coral reefs and hop between uninhabited islands. Experience barefoot luxury in eco-chic lodges tailored for the mindful traveler.",
    image:
      "https://images.unsplash.com/photo-1768190691653-aa55de06c3ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3ViYSUyMGRpdmluZyUyMHByaXN0aW5lJTIwY29yYWwlMjByZWVmfGVufDF8fHx8MTc4MDkyNDg0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    delay: 0.2,
    reverseRadius: true,
    aspect: "aspect-[4/5]",
  },
  {
    id: 3,
    title: "Coastal Safari & Ocean Bliss",
    duration: "12 Days",
    location: "Gorongosa & Vilanculos",
    description:
      "A spectacular transition from the dense bush of Gorongosa National Park to the sweeping white sands of the coast. Witness the Big Five before relaxing by the ocean.",
    image:
      "https://images.unsplash.com/photo-1768473425747-576b88953f74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMGNvYXN0YWx8ZW58MXx8fHwxNzgwOTI0ODUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    delay: 0.1,
    reverseRadius: true,
    aspect: "aspect-[4/5]",
  },
  {
    id: 4,
    title: "Bazaruto Romantic Honeymoon",
    duration: "5 Days",
    location: "Benguerra Island",
    description:
      "Celebrate your love with secluded beach dinners, restorative spa treatments, and private dhow sunset cruises in the heart of a marine reserve.",
    image:
      "https://images.unsplash.com/photo-1639244132045-94c307ff4bfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGJlYWNoJTIwZGlubmVyJTIwc3Vuc2V0JTIwbHV4dXJ5fGVufDF8fHx8MTc4MDkyNDg1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    delay: 0.3,
    reverseRadius: false,
    aspect: "aspect-[3/4]",
  },
];

function JourneyCard({ pkg }: { pkg: (typeof packages)[0] }) {
  const isAlternate = pkg.reverseRadius;
  const isLeftAlign = !isAlternate;

  const imgRadiusClasses = isAlternate
    ? "rounded-tr-[80px] md:rounded-tr-[120px] rounded-bl-[80px] md:rounded-bl-[120px] rounded-tl-2xl rounded-br-2xl"
    : "rounded-tl-[80px] md:rounded-tl-[120px] rounded-br-[80px] md:rounded-br-[120px] rounded-tr-2xl rounded-bl-2xl";

  const cardRadiusClasses = isAlternate
    ? "rounded-tl-[40px] rounded-br-[40px] rounded-tr-xl rounded-bl-xl"
    : "rounded-tr-[40px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl";

  const cardAlignClasses = isLeftAlign
    ? "mx-4 md:ml-8 md:mr-auto md:w-[95%]"
    : "mx-4 md:mr-8 md:ml-auto md:w-[95%]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: pkg.delay }}
      className="group flex flex-col relative w-full"
    >
      <div
        className={`relative ${pkg.aspect} w-full overflow-hidden shadow-2xl ${imgRadiusClasses}`}
      >
        <ImageWithFallback
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
        />
      </div>

      <div
        className={`-mt-12 md:-mt-24 relative z-20 p-6 md:p-10 backdrop-blur-2xl bg-[#FDFBF7]/90 border border-white/60 shadow-[0_20px_40px_-15px_rgba(3,30,35,0.1)] ${cardRadiusClasses} ${cardAlignClasses}`}
      >
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#C1A68D] text-xs font-semibold uppercase tracking-widest leading-relaxed">
            {pkg.duration} &bull; {pkg.location}
          </span>
          <h3 className="text-2xl md:text-4xl font-serif text-[#031E23] leading-[1.1]">
            {pkg.title}
          </h3>
        </div>
        <p className="text-[#031E23]/70 font-sans text-sm md:text-base leading-relaxed mb-8">
          {pkg.description}
        </p>
        <a
          href="#contact"
          className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#031E23] border-b border-[#C1A68D]/50 pb-1 hover:text-[#C1A68D] hover:border-[#C1A68D] transition-colors w-fit"
        >
          Discover Itinerary{" "}
          <ArrowRight
            size={14}
            className="group-hover/link:translate-x-1 transition-transform"
          />
        </a>
      </div>
    </motion.div>
  );
}

export function FeaturedSection() {
  const col1 = [packages[0], packages[2]];
  const col2 = [packages[1], packages[3]];

  return (
    <section
      id="featured"
      className="py-24 md:py-40 bg-[#FDFBF7] relative overflow-hidden"
    >
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] border-[1px] border-[#C1A68D]/20 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[1px] border-[#C1A68D]/20 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] border-[1px] border-[#C1A68D]/20 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="flex flex-col mb-24 md:mb-32 items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 md:w-24 h-[1px] bg-[#C1A68D]" />
            <span className="uppercase tracking-[0.3em] text-[#C1A68D] text-xs font-semibold flex items-center gap-2">
              <Star size={12} className="fill-current" />
              Exclusive Escapes
            </span>
            <div className="w-12 md:w-24 h-[1px] bg-[#C1A68D]" />
          </div>

          <h2 className="text-5xl md:text-7xl font-serif text-[#031E23] leading-[1.1] max-w-3xl">
            Curated <span className="italic text-[#C1A68D]">Journeys</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
          {/* Column 1 */}
          <div className="flex flex-col gap-16 md:gap-32 w-full">
            {col1.map((pkg) => (
              <JourneyCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Column 2 - Staggered Downward */}
          <div className="flex flex-col gap-16 md:gap-32 md:mt-48 w-full">
            {col2.map((pkg) => (
              <JourneyCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>

        <motion.div
          className="mt-32 flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <a
            href="#destinations"
            className="group relative px-8 py-5 bg-[#031E23] text-[#FDFBF7] overflow-hidden flex items-center gap-4 border border-[#031E23] rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md"
          >
            <span className="relative z-10 font-medium tracking-wide text-sm uppercase">
              View All Itineraries
            </span>
            <ArrowRight
              size={16}
              className="relative z-10 group-hover:translate-x-1 transition-transform"
            />
            <div className="absolute inset-0 bg-[#C1A68D] transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
