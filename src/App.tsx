import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TreatmentGrid } from './components/TreatmentGrid';
import { AppointmentSection } from './components/AppointmentSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FBFBFA]">
      <Navbar />
      <main>
        <HeroSection />
        <TreatmentGrid />
        <AppointmentSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
