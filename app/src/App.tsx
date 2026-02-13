import { useState } from 'react';
import { SiteProvider } from '@/context/SiteContext';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Microblog from './sections/Microblog';
import Gallery from './sections/Gallery';
import Telegram from './sections/Telegram';
import Footer from './sections/Footer';
import AdminLogin from './sections/AdminLogin';
import AdminPanel from './sections/AdminPanel';

function AppContent() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleAdminClick = () => {
    setIsLoginOpen(true);
  };

  const handleLoginSuccess = () => {
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-anime">
      <Navigation onAdminClick={handleAdminClick} />
      <main>
        <div id="hero">
          <Hero />
        </div>
        <About />
        <Microblog />
        <Gallery />
        <Telegram />
      </main>
      <Footer />
      
      <AdminLogin 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />
      
      <AdminPanel 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}

function App() {
  return (
    <SiteProvider>
      <AppContent />
    </SiteProvider>
  );
}

export default App;
