import { useLayoutEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from '../../../animations/gsapConfig.js';
import { useReveal } from '../../../animations/useReveal.js';

export default function BanproHero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    document.documentElement.classList.add('bp-collab-active');
    document.body.classList.add('bp-collab-active');
    return () => {
      document.documentElement.classList.remove('bp-collab-active');
      document.body.classList.remove('bp-collab-active');
    };
  }, []);

  useReveal(root, () => {
    const section = root.current;
    const navbar = document.querySelector('.nv');
    const chars = section.querySelectorAll('.bp-hero-char, .bp-hero-social-char');
    const collaborationMark = section.querySelector('.bp-hero-x');
    const taglineLines = section.querySelectorAll('.bp-hero-tagline-line > span');
    const circle = section.querySelector('.bp-hero-orbit');
    const pluses = section.querySelectorAll('.bp-hero-plus');
    const arrow = section.querySelector('.bp-hero-cta-arrow');

    if (navbar) gsap.from(navbar, { y: -18, autoAlpha: 0, duration: 0.85, ease: 'power3.out' });
    gsap.from(chars, { yPercent: 115, autoAlpha: 0, duration: 0.95, stagger: 0.065, ease: 'power4.out', delay: 0.1 });
    gsap.from(collaborationMark, { y: 18, autoAlpha: 0, duration: 0.7, ease: 'power3.out', delay: 0.38 });
    gsap.from(taglineLines, { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.58 });
    gsap.from('.bp-hero-deck', { y: 20, autoAlpha: 0, duration: 0.8, ease: 'power3.out', delay: 0.78 });
    gsap.from('.bp-scroll-link', { y: 14, autoAlpha: 0, duration: 0.7, ease: 'power3.out', delay: 0.92 });
    gsap.from(arrow, { x: -8, autoAlpha: 0, duration: 0.7, ease: 'power3.out', delay: 1.08 });

    gsap.to(circle, { rotation: 360, duration: 100, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    pluses.forEach((plus, index) => {
      gsap.to(plus, { y: index % 2 ? -7 : 7, rotation: index % 2 ? 8 : -8, duration: 3.2 + index * 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: index * 0.25 });
    });
  }, []);

  return (
    <section className="bp-hero" ref={root} aria-labelledby="bp-hero-title">
      <span className="bp-hero-orbit" aria-hidden="true" />
      <span className="bp-hero-plus bp-hero-plus--one" aria-hidden="true">+</span>
      <span className="bp-hero-plus bp-hero-plus--two" aria-hidden="true">+</span>
      <span className="bp-hero-plus bp-hero-plus--three" aria-hidden="true">+</span>

      <div className="bp-hero-top bp-wrap">
         <p className="bp-hero-kicker">Brand collaboration <span>/</span> 2026</p>
      </div>

      <div className="bp-hero-layout bp-wrap">
        <div className="bp-hero-copy">
          <h1 className="bp-hero-title" id="bp-hero-title" aria-label="BANPRO × SOCIAL365">
            <span className="bp-hero-title-primary" aria-hidden="true">
              {'BANPRO'.split('').map((letter, index) => <span className="bp-hero-char" key={`${letter}-${index}`}>{letter}</span>)}
            </span>
            <span className="bp-hero-x" aria-hidden="true">×</span>
            <span className="bp-hero-social-wrap" aria-hidden="true">
              {'SOCIAL365'.split('').map((letter, index) => <span className="bp-hero-social-char" key={`${letter}-${index}`}>{letter}</span>)}
            </span>
          </h1>
          <div className="bp-hero-story">
            <p className="bp-hero-tagline" aria-label="More than a brand. A creative collaboration.">
              <span className="bp-hero-tagline-line"><span>More than a brand.</span></span>
              <span className="bp-hero-tagline-line"><span>A creative collaboration.</span></span>
            </p>
            <div className="bp-hero-story-copy">
              <p className="bp-hero-deck">A creative partnership bringing everyday products into focus through thoughtful campaign visuals and digital storytelling.</p>
              <a className="bp-scroll-link" href="#bp-collaboration" aria-label="Explore the BANPRO and SOCIAL365 collaboration">
                <span>Explore collaboration</span><ArrowDown className="bp-hero-cta-arrow" aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bp-hero-bottom bp-wrap" aria-hidden="true">
        <span>Campaign journal</span><span>01 — Collaboration</span>
      </div>
    </section>
  );
}
