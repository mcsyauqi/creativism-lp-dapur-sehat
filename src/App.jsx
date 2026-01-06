import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import ProblemSolution from './sections/ProblemSolution';
import Programs from './sections/Programs';
import SampleMenu from './sections/SampleMenu';
import HowItWorks from './sections/HowItWorks';
import NutritionTransparency from './sections/NutritionTransparency';
import Pricing from './sections/Pricing';
import Testimonials from './sections/Testimonials';
import Team from './sections/Team';
import DeliveryCoverage from './sections/DeliveryCoverage';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Programs />
        <SampleMenu />
        <HowItWorks />
        <NutritionTransparency />
        <Pricing />
        <Testimonials />
        <Team />
        <DeliveryCoverage />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
