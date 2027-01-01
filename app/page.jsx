import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BuiltStrip from '@/components/BuiltStrip';
import Services from '@/components/Services';
import Work from '@/components/Work';
import Process from '@/components/Process';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BuiltStrip />
        <Services />
        <Work />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
