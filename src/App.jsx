import { lazy, Suspense, useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import SubscriptionModal from './components/SubscriptionModal';
import { getSubscription, startNotificationService, registerServiceWorker } from './hooks/useNotifications';
import { usePhotosAhead } from './hooks/usePhotosAhead';
import { usePageTransition } from './hooks/usePageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RoomsPage from './pages/RoomsPage';
import RoomDetailPage from './pages/RoomDetailPage';
import RestaurantPage from './pages/RestaurantPage';
import BookingPage from './pages/BookingPage';
import PoolPage from './pages/PoolPage';
import LoungePage from './pages/LoungePage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ReceiptPage from './pages/ReceiptPage';

const CashPage = lazy(() => import('./pages/CashPage')); // chargée seulement par les caissiers

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const { location, className } = usePageTransition(); // la page affichée
  const cash = location.pathname.startsWith('/caisse'); // application à part : ni menu, ni pied de page
  usePhotosAhead(location.pathname);

  /* Reprendre le service de notifications si déjà abonné */
  useEffect(() => {
    if (getSubscription() && Notification.permission === 'granted') {
      registerServiceWorker().then(() => startNotificationService());
    }
  }, []);

  return (
    <>
      <ScrollToTop location={location} />
      <div className="min-h-screen flex flex-col">
        <div className="min-h-screen flex flex-col bg-white text-dark-900 transition-colors duration-300">
          {!cash && <Navbar onSubscribe={() => setShowModal(true)} />}
          <div key={location.pathname} className={`flex-1 ${className}`}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/chambres" element={<RoomsPage />} />
              <Route path="/chambres/:slug" element={<RoomDetailPage />} />
              <Route path="/restaurant" element={<RestaurantPage />} />
              <Route path="/reservation" element={<BookingPage />} />
              <Route path="/piscine" element={<PoolPage />} />
              <Route path="/lounge" element={<LoungePage />} />
              <Route path="/espace-plein-air" element={<Navigate to="/lounge" replace />} />
              <Route path="/evenements/:id?" element={<EventsPage />} />
              <Route path="/galerie" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/recu" element={<ReceiptPage />} />
              <Route path="/caisse" element={<Suspense fallback={<main className="min-h-screen" />}><CashPage /></Suspense>} />
            </Routes>
          </div>
          {!cash && <Footer />}
          {!cash && <WhatsAppButton />}
          {showModal && <SubscriptionModal onClose={() => setShowModal(false)} />}
        </div>
      </div>
    </>
  );
}
