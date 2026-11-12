import { Download, MousePointerClick, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const STEPS = [
  { icon: Upload, title: 'Drop your files', text: 'Photos, videos, audio, documents, spreadsheets. Add as many as you like at once.' },
  { icon: MousePointerClick, title: 'Pick a format', text: 'Morph suggests one for each file. Change it with a click, or search 390+ options.' },
  { icon: Download, title: 'Download', text: 'Grab files one by one or all together in a zip. Uploads are deleted automatically.' },
];

/**
 * Short, silent walkthrough of the converter. The video only loads when it gets near the screen,
 * plays while visible (unless the visitor prefers reduced motion) and pauses when scrolled away.
 */
export default function TourVideo() {
  const video = useRef(null);
  const inView = useRef(false);
  const [src, setSrc] = useState(null);
  const autoplay = () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSrc('/media/morph-tour.mp4');
        inView.current = entry.intersectionRatio >= 0.5;
        if (!autoplay()) return;
        if (inView.current) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: '300px 0px', threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The source is attached on the render after it was requested, so start playback from here too.
  useEffect(() => {
    if (src && inView.current && autoplay()) video.current?.play().catch(() => {});
  }, [src]);

  return (
    <section className="container" id="how-it-works">
      <div className="section-head">
        <span className="kicker">How it works</span>
        <h2>Three steps, no sign-up</h2>
        <p>Here is the whole thing in under a minute.</p>
      </div>
      <div className="tour">
        <div className="tour-video">
          <video ref={video} src={src || undefined} poster="/media/morph-tour-poster.jpg" muted loop playsInline controls preload="none" width="720" height="720" aria-label="Video walkthrough: converting four files with Morph" />
        </div>
        <ol className="tour-steps">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="tour-num">{i + 1}</span>
              <div>
                <h3><Icon size={17} /> {title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
