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
      <PageHero image="/images/nabele/chambre-turquoise.jpg" title="Nos" accent="chambres" text="À l'heure, à la journée ou pour la nuit." />
      <section className="section-padding bg-white">
        <div className="container-custom rows-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      </section>

      <section id="tarifs" className="px-4 md:px-8 pb-16 md:pb-28 bg-white">
        <div className="container-custom ">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="section-title animate-on-scroll">Tarifs <span>des chambres</span></h2>
            <p className="mt-4 text-dark-600">Paiement marchand Mobile Money&nbsp;: <strong className="text-dark-900">{site.merchantCode}</strong></p>
            <p className="mt-2 text-dark-600">Aucun remboursement n'est possible après versement.</p>
          </div>
          <StayPrices />
        </div>
      </section>
    </main>
  );
}
