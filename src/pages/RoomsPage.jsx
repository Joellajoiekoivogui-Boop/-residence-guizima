import { useScrollAnimation } from '../hooks/useScroll';
import { rooms } from '../data/rooms';
import PageHero from '../components/PageHero';
import RoomCard from '../components/RoomCard';
import StayPrices from '../components/StayPrices';
import { site } from '../data/site';

export default function RoomsPage() {
  useScrollAnimation();
  return (
    <main>
      <PageHero image="/images/nabele/chambre-turquoise.jpg" title="Nos chambres" text="À l'heure, à la journée ou pour la nuit." />
      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      </section>

      <section id="tarifs" className="px-4 md:px-8 pb-16 md:pb-28 bg-white">
        <div className="container-custom grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="section-title animate-on-scroll">Tarifs des chambres</h2>
            <p className="mt-4 text-dark-600">Paiement marchand Mobile Money&nbsp;: <strong className="text-dark-900">{site.merchantCode}</strong></p>
            <p className="mt-2 text-dark-600">Aucun remboursement n'est possible après versement.</p>
          </div>
          <div className="lg:col-span-8"><StayPrices /></div>
        </div>
      </section>
    </main>
  );
}
