import { useEffect, useRef, useState } from 'react';
import { Share2, Download, ImagePlus } from 'lucide-react';
import PageHero from '../components/PageHero';
import { drawPoster, loadImage, posterText, POSTER_W, POSTER_H } from '../lib/poster';

const dir = '/images/nabele';
const types = ['Mariage', 'Anniversaire', 'Cérémonie', 'Concert', 'Événement'];
const photos = [
  { src: `${dir}/piscine-nuit.jpg`, label: 'La piscine de nuit', focusY: 0.8 },
  { src: `${dir}/piscine-vue-ensemble.jpg`, label: "Vue d'ensemble de la piscine", focusY: 0.85 },
  { src: `${dir}/club-salle.jpg`, label: 'La grande salle' },
  { src: `${dir}/club-piste.jpg`, label: 'La piste' },
  { src: `${dir}/salon-dore.jpg`, label: 'Le salon vert et doré' },
  { src: `${dir}/terrasse-lounge.jpg`, label: 'La terrasse couverte' },
];
const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('T')[0];
};

export default function EventsPage() {
  const [form, setForm] = useState({ type: 'Mariage', name: '', date: '', time: '', description: '' });
  const [photo, setPhoto] = useState(photos[0]);
  const [own, setOwn] = useState(null);
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const canvas = useRef(null);
  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  // L'image est prête avant l'appui sur « Partager » : les téléphones refusent un partage trop tardif.
  useEffect(() => {
    let current = true;
    setFile(null);
    const t = setTimeout(async () => {
      try {
        const paint = await drawPoster(canvas.current, { ...form, photo: photo.src, focusY: photo.focusY });
        if (!current) return;
        paint();
        setMessage('');
        canvas.current.toBlob((blob) => {
          if (current && blob) setFile(new File([blob], 'affiche-nabele-plus.jpg', { type: 'image/jpeg' }));
        }, 'image/jpeg', 0.92);
      } catch {
        if (current) setMessage("L'affiche n'a pas pu être dessinée. Vérifiez votre connexion ou choisissez une autre photo.");
      }
    }, 200);
    return () => { current = false; clearTimeout(t); };
  }, [form, photo]);

  useEffect(() => () => { if (own) URL.revokeObjectURL(own.src); }, [own]);

  const pickOwn = async (e) => {
    const picked = e.target.files[0];
    e.target.value = '';
    if (!picked) return;
    const src = URL.createObjectURL(picked);
    try {
      await loadImage(src);
      const next = { src, label: 'Votre photo', focusY: 0.35 };
      setOwn(next);
      setPhoto(next);
    } catch {
      URL.revokeObjectURL(src);
      setMessage('Cette photo ne peut pas être lue. Essayez avec une photo JPG ou PNG.');
    }
  };

  const download = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const share = async () => {
    if (!navigator.canShare?.({ files: [file] })) {
      download();
      setMessage("Cet appareil ne permet pas le partage direct : l'affiche est téléchargée. Ajoutez-la ensuite à votre statut ou à votre story.");
      return;
    }
    try {
      await navigator.share({ files: [file], text: posterText(form) });
      setMessage('');
    } catch (err) {
      if (err.name !== 'AbortError') setMessage("Le partage n'a pas fonctionné. Téléchargez l'affiche, puis ajoutez-la à votre statut.");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!file) {
      setMessage((m) => m || "L'affiche se prépare. Réessayez dans un instant.");
      return;
    }
    if (e.nativeEvent.submitter?.value === 'download') { download(); setMessage(''); } else share();
  };

  const choices = own ? [own, ...photos] : photos;

  return (
    <main>
      <PageHero image={`${dir}/terrasse-lounge.jpg`} title="Vos" accent="événements" text="Créez votre affiche et partagez-la en statut WhatsApp ou en story Facebook." />

      <section className="section-padding bg-white">
        <form onSubmit={submit} className="container-custom grid lg:grid-cols-[1fr_380px] gap-8 lg:gap-14 items-start">
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-2 font-semibold text-dark-900">Type d'événement</legend>
              <div className="flex flex-wrap gap-2">
                {types.map((t) => (
                  <label key={t} className={`menu-tab inline-flex items-center cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500 ${form.type === t ? 'active' : ''}`}>
                    <input type="radio" name="type" value={t} checked={form.type === t} onChange={() => update('type', t)} className="sr-only" />{t}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="block mb-1.5 font-semibold text-dark-900">Nom de l'événement *</span>
              <input type="text" required maxLength={60} value={form.name} onChange={(e) => update('name', e.target.value)} className="input-luxury" placeholder="Exemple : Mariage de Fatou et Ibrahima" />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block mb-1.5 font-semibold text-dark-900">Date *</span>
                <input type="date" required min={today()} value={form.date} onChange={(e) => update('date', e.target.value)} className="input-luxury" />
              </label>
              <label className="block">
                <span className="block mb-1.5 font-semibold text-dark-900">Heure</span>
                <input type="time" value={form.time} onChange={(e) => update('time', e.target.value)} className="input-luxury" />
              </label>
            </div>

            <label className="block">
              <span className="flex justify-between mb-1.5"><span className="font-semibold text-dark-900">Description</span><span className="text-sm text-dark-600">{form.description.length}/140</span></span>
              <textarea rows="3" maxLength={140} value={form.description} onChange={(e) => update('description', e.target.value)} className="input-luxury resize-none" placeholder="Programme, artistes, prix d'entrée, tenue…" />
            </label>

            <fieldset>
              <legend className="mb-2 font-semibold text-dark-900">Photo de l'affiche</legend>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 md:gap-3">
                <label className="relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-[3px] border-dashed border-brand-300 text-center text-xs font-semibold text-brand-700 hover:bg-brand-50 focus-within:outline focus-within:outline-[3px] focus-within:outline-brand-500">
                  <ImagePlus className="w-6 h-6" strokeWidth={2} />Ma photo
                  <input type="file" accept="image/*" onChange={pickOwn} className="sr-only" />
                </label>
                {choices.map((p) => (
                  <button key={p.src} type="button" onClick={() => setPhoto(p)} aria-label={p.label} aria-pressed={photo.src === p.src}
                    className={`aspect-square overflow-hidden rounded-2xl border-4 transition-colors ${photo.src === p.src ? 'border-sun-400 ring-2 ring-brand-700' : 'border-brand-200 hover:border-brand-500'}`}>
                    <img src={p.src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-dark-600">Votre photo reste sur votre téléphone : elle n'est pas envoyée au site.</p>
            </fieldset>
          </div>

          <div className="lg:sticky lg:top-24">
            <canvas ref={canvas} width={POSTER_W} height={POSTER_H} role="img" aria-label="Aperçu de l'affiche"
              className="mx-auto block w-full max-w-[300px] lg:max-w-[320px] rounded-[24px] border-4 border-brand-700" />
            <div className="mt-5 grid gap-3">
              <button type="submit" value="share" className="btn-brand w-full gap-2"><Share2 className="w-5 h-5" strokeWidth={2.5} /> Partager l'affiche</button>
              <button type="submit" value="download" className="btn-outline-brand w-full gap-2"><Download className="w-5 h-5" strokeWidth={2.5} /> Télécharger</button>
            </div>
            <p className="mt-3 text-center text-dark-600" role="status">
              {message || 'Choisissez WhatsApp puis « Mon statut », ou Facebook puis « Story ».'}
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}
