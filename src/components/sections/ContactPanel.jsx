import { useRef } from 'react';
import { gsap } from '../../animations/gsapConfig.js';
import { once, revealHeads, useReveal } from '../../animations/useReveal.js';
import SectionHead from '../ui/SectionHead.jsx';
import ContactForm from '../ui/ContactForm.jsx';

export default function ContactPanel() {
  const root = useRef(null);

  useReveal(root, () => {
    revealHeads();
    gsap.from('.ct-field', { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.06, ease: 'power3.out', scrollTrigger: once(root.current.querySelector('.ct-layout'), 'top 82%') });
  }, []);

  return (
    <section className="ct-panel ct-panel--solo pg-surface pg-surface--ink" id="start" ref={root}>
      <SectionHead
        className="ct-head--solo"
        eyebrow="( Let’s Make It Happen )"
        lines={['Have a good', <><em>one.</em> Tell us.</>]}
        intro="A first conversation doesn’t need a perfect brief. Share the essentials and we’ll take it from there."
      />

      <div className="ct-layout ct-layout--solo">
        <ContactForm variant="full" />
      </div>
    </section>
  );
}
