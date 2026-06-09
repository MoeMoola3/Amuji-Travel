import { HeroSection } from "../components/sections/HeroSection";
import { FeaturedSection } from "../components/sections/FeaturedSection";
import { HotelsSection } from "../components/sections/HotelsSection";
import { ActivitiesSection } from "../components/sections/ActivitiesSection";
import { RentalsSection } from "../components/sections/RentalsSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { WhyChooseUsSection } from "../components/sections/WhyChooseUsSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { AboutSection } from "../components/sections/AboutSection";
import { ContactSection } from "../components/sections/ContactSection";

export function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <FeaturedSection />
      <HotelsSection />
      <ActivitiesSection />
      <RentalsSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
