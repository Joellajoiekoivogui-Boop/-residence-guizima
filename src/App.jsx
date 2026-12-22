import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import SubscriptionModal from './components/SubscriptionModal';
import { getSubscription, startNotificationService, registerServiceWorker } from './hooks/useNotifications';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RoomsPage from './pages/RoomsPage';
import RoomDetailPage from './pages/RoomDetailPage';
import RestaurantPage from './pages/RestaurantPage';
import BookingPage from './pages/BookingPage';
import PoolPage from './pages/PoolPage';
import LoungePage from './pages/LoungePage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [showModal, setShowModal] = useState(false);

  /* Reprendre le service de notifications si déjà abonné */
  useEffect(() => {
    if (getSubscription() && Notification.permission === 'granted') {
      registerServiceWorker().then(() => startNotificationService());
    }
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col ${isDark ? 'dark' : ''}`}>
        <div className="min-h-screen flex flex-col bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-300">
          <Navbar isDark={isDark} toggleTheme={toggleTheme} onSubscribe={() => setShowModal(true)} />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/chambres" element={<RoomsPage />} />
              <Route path="/chambres/:slug" element={<RoomDetailPage />} />
              <Route path="/restaurant" element={<RestaurantPage />} />
              <Route path="/reservation" element={<BookingPage />} />
              <Route path="/piscine" element={<PoolPage />} />
              <Route path="/lounge" element={<LoungePage />} />
              <Route path="/espace-plein-air" element={<Navigate to="/lounge" replace />} />
              <Route path="/galerie" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </div>
          <Footer />
          <WhatsAppButton />
          {showModal && <SubscriptionModal onClose={() => setShowModal(false)} />}
        </div>
      </div>
    </BrowserRouter>
  );
}
