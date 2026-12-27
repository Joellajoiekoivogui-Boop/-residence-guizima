import Photo from './Photo';
import { wideSizes } from '../lib/photo';
import { useEffect } from 'react';
import { site } from '../data/site';

/* En-tête commun aux pages intérieures : photo encadrée et plaque bleue, comme sur les affiches.
   `accent` est la partie du titre écrite en turquoise. */
export default function PageHero({ image, title, accent, text, position = 'center' }) {
  const full = [title, accent].filter(Boolean).join(' ');
  useEffect(() => {
    document.title = `${full} — ${site.name}`;
  }, [full]);

  return (
    <section className="bg-white pt-24 px-4 md:px-8">
      <div className="container-custom">
        <div className="photo-key frame h-[34vh] min-h-[14.375rem] md:h-[48vh] md:max-h-[28.75rem]">
          <Photo src={image} sizes={wideSizes} alt="" fetchPriority="high" className="parallax w-full h-full object-cover" style={{ objectPosition: position }} />
        </div>
        <div className="plate w-[92%] max-w-3xl -mt-14 md:-mt-20 px-5 py-6 md:py-8">
          <h1 className="font-display uppercase text-4xl md:text-6xl">{title}{accent && <span className="text-glow"> {accent}</span>}</h1>
          {text && <p className="mt-3 text-lg">{text}</p>}
        </div>
      </div>
    </section>
  );
}
