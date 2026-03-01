import { Hero } from './components/Hero';
import { TrimSection } from './components/TrimSection';
import { PerformanceSection } from './components/PerformanceSection';
import { TechnologySection } from './components/TechnologySection';
import { SafetySection } from './components/SafetySection';
import { InteriorSection } from './components/InteriorSection';
import { WarrantySection } from './components/WarrantySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrimSection />
      <PerformanceSection />
      <TechnologySection />
      <SafetySection />
      <InteriorSection />
      <WarrantySection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
