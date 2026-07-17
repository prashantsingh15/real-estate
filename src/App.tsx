import { useLenis } from '@/hooks/useLenis';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedProperties from '@/components/FeaturedProperties';
import Lifestyle from '@/components/Lifestyle';
import VillasShowcase from '@/components/VillasShowcase';
import Amenities from '@/components/Amenities';
import FloorPlans from '@/components/FloorPlans';
import Statistics from '@/components/Statistics';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CursorRing from '@/components/CursorRing';

export default function App() {
  useLenis();

  return (
    <>
      <CursorRing />
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <Lifestyle />
        <VillasShowcase />
        <Amenities />
        <FloorPlans />
        <Statistics />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
