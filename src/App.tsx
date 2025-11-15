import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import NetworkPage from './pages/NetworkPage';

type Page = 'home' | 'services' | 'network' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onContactClick={handleContactClick} onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onContactClick={handleContactClick} />;
      case 'network':
        return <NetworkPage onContactClick={handleContactClick} />;
      default:
        return <HomePage onContactClick={handleContactClick} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onContactClick={handleContactClick}
      />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} onContactClick={handleContactClick} />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}

export default App;
