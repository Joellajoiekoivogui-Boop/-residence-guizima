import { useEffect } from 'react';
import { site } from '../data/site';

/* Bandeau commun aux pages intérieures : photo pleine largeur, titre en bas à gauche. */
export default function PageHero({ image, title, text, position = 'center' }) {
  useEffect(() => {
    document.title = `${title} — ${site.name}`;
  }, [title]);

  return (
    <section className="relative isolate flex items-end min-h-[420px] h-[58vh] max-h-[620px] bg-dark-950 overflow-hidden">
      <img src={image} alt="" fetchPriority="high" className="absolute inset-0 -z-10 w-full h-full object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 -z-10 hero-shade" />
      <div className="container-custom w-full px-4 md:px-8 pb-10 md:pb-14">
        <h1 className="font-display text-5xl md:text-7xl text-white max-w-4xl">{title}</h1>
        {text && <p className="mt-4 text-lg text-white/85 max-w-xl">{text}</p>}
      </div>
    </section>
  );
}
