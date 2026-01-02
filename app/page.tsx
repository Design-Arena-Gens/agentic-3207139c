import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Performance } from '@/components/sections/Performance';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { Insights } from '@/components/sections/Insights';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="space-y-6">
        <Hero />
        <Services />
        <Process />
        <CaseStudies />
        <Performance />
        <Pricing />
        <Testimonials />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
