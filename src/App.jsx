import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import SubscriptionModal from './components/SubscriptionModal';
import { getSubscription, startNotificationService, registerServiceWorker } from './hooks/useNotifications';
import { usePhotosAhead } from './hooks/usePhotosAhead';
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

function PageTransition({ children }) {
  const { pathname } = useLocation();
  const [page, setPage] = useState({ pathname, turn: 0 });
  if (page.pathname !== pathname) setPage({ pathname, turn: page.turn + 1 });
  if (!page.turn) return <div className="flex-1">{children}</div>; // la première page s'affiche d'un coup
  return (
    <>
      <div key={page.turn} className="flex-1 page-in">{children}</div>
      <span key={`volet-${page.turn}`} className="volet" aria-hidden="true" />
    </>
  );
}

export default function App() {
  const [showModal, setShowModal] = useState(false);
  usePhotosAhead();

  /* Reprendre le service de notifications si déjà abonné */
  useEffect(() => {
    if (getSubscription() && Notification.permission === 'granted') {
      registerServiceWorker().then(() => startNotificationService());
    }
  }, []);

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <div className="min-h-screen flex flex-col bg-white text-dark-900 transition-colors duration-300">
          <Navbar onSubscribe={() => setShowModal(true)} />
          <PageTransition>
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
              <Route path="/evenements/:id?" element={<EventsPage />} />
              <Route path="/galerie" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/recu" element={<ReceiptPage />} />
            </Routes>
          </PageTransition>
          <Footer />
          <WhatsAppButton />
          {showModal && <SubscriptionModal onClose={() => setShowModal(false)} />}
        </div>
      </div>
    </>
  );
}
