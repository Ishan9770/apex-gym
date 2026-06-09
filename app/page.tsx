import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import BMICalculator from './components/BMICalculator';
import Transformations from './components/Transformations';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Schedule from './components/Schedule';
import FreeTrial from './components/FreeTrial';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Pricing />
      <Trainers />
      <BMICalculator />
      <Transformations />
      <Testimonials />
      <Gallery />
      <Schedule />
      <FreeTrial />
      <Contact />
      <Footer />
    </main>
  );
}
