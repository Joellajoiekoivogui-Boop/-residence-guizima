import { useScrollAnimation } from '../hooks/useScroll';
import { rooms } from '../data/rooms';
import PageHero from '../components/PageHero';
import RoomCard from '../components/RoomCard';

export default function RoomsPage() {
  useScrollAnimation();
  return (
    <main>
      <PageHero image="/images/nabele/chambre-turquoise.jpg" title="Nos chambres" text="Trois chambres, chacune avec sa couleur. Demandez le tarif et la disponibilité sur WhatsApp." />
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      </section>
    </main>
  );
}
