import { useEffect } from 'react';
import { site } from '../data/site';

/* Bandeau commun aux pages intérieures : photo pleine largeur, titre en bas à gauche. */
export default function PageHero({ image, title, text, position = 'center' }) {
  useEffect(() => {
    document.title = `${title} — ${site.name}`;
  }, [title]);

  return (
    <section className="bg-white pt-28 md:pt-36 px-4 md:px-8">
      <div className="container-custom">
        <div className="lg:flex items-end justify-between gap-12">
          <h1 className="hero-rise font-display text-5xl md:text-7xl text-dark-900">{title}</h1>
          {text && <p className="hero-rise mt-4 lg:mt-0 lg:pb-2 text-lg text-dark-600 max-w-md">{text}</p>}
        </div>
        <div className="page-photo mt-8 md:mt-10 overflow-hidden rounded-xl h-[38vh] min-h-[240px] md:h-[52vh] md:max-h-[520px]">
          <img src={image} alt="" fetchPriority="high" className="parallax w-full h-full object-cover" style={{ objectPosition: position }} />
        </div>
      </div>
    </section>
  );
}
