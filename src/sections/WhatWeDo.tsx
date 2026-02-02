import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Code2, Link2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: MapPin,
    title: 'Google Business Profile',
    description:
      'Claim, verify, and optimize your profile to show up in Maps and the local pack.',
  },
  {
    icon: Code2,
    title: 'On-Page SEO',
    description:
      'Titles, schema, speed, and mobile experience that search engines reward.',
  },
  {
    icon: Link2,
    title: 'Local Link Building',
    description:
      'Relevant citations, directories, and partnerships that build trust.',
  },
];

export function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Headline entrance (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Tiles entrance with stagger (5-30%)
      tilesRef.current.forEach((tile, i) => {
        if (tile) {
          scrollTl.fromTo(
            tile,
            { x: '60vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'none' },
            0.05 + i * 0.05
          );
        }
      });

      // Settle (30-70%) - hold

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      tilesRef.current.forEach((tile) => {
        if (tile) {
          scrollTl.fromTo(
            tile,
            { x: 0, opacity: 1 },
            { x: '18vw', opacity: 0.3, ease: 'power2.in' },
            0.7
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-dark flex items-center overflow-hidden"
    >
      {/* Background gradients */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,44,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw] flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0">
        {/* Left Headline */}
        <div ref={headlineRef} className="w-full lg:w-[34vw] lg:pr-8">
          <span className="eyebrow mb-4 block">WHAT WE DO</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            Local SEO built for{' '}
            <span className="text-gradient">Abu Dhabi</span> markets.
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-md">
            From technical fixes to content and citations—everything your local
            presence needs.
          </p>
        </div>

        {/* Right Tiles */}
        <div className="w-full lg:w-auto lg:absolute lg:left-[52vw] lg:top-1/2 lg:-translate-y-1/2 flex flex-col gap-4 lg:gap-5">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => { tilesRef.current[index] = el; }}
              className="card-dark p-5 lg:p-6 w-full lg:w-[38vw] animate-border-pulse hover:border-orange/30 transition-colors duration-300 relative overflow-hidden group"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 0% 50%, rgba(255,106,0,0.08) 0%, transparent 60%)',
                }}
              />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-orange/10 flex items-center justify-center group-hover:bg-orange/20 transition-colors">
                  <service.icon className="w-5 h-5 lg:w-6 lg:h-6 text-orange" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg lg:text-xl text-text-primary mb-1">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-sm lg:text-base">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
