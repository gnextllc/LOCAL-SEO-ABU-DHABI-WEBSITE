import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'They turned our Google profile into our #1 lead source. The results speak for themselves.',
    author: 'Marketing Director',
    company: 'Retail Brand',
  },
  {
    quote:
      'Clear reporting, fast execution, real results. Finally an SEO team that delivers.',
    author: 'Clinic Manager',
    company: 'Healthcare',
  },
  {
    quote:
      'Finally, an SEO team that speaks in outcomes, not jargon. Highly recommended.',
    author: 'Founder',
    company: 'Property Startup',
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards entrance (5-30%)
      scrollTl.fromTo(
        cardsRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardsRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-dark flex items-center overflow-hidden"
    >
      {/* Enhanced background gradients */}
      <div 
        className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.25) 0%, transparent 70%)',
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

      <div className="relative z-10 w-full px-6 lg:px-[6vw] flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0">
        {/* Left Headline */}
        <div ref={headlineRef} className="w-full lg:w-[34vw] lg:pr-8">
          <span className="eyebrow mb-4 block">TESTIMONIALS</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            Clients trust us with their{' '}
            <span className="text-gradient">local presence</span>.
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-md">
            We're responsive, transparent, and obsessed with measurable outcomes.
          </p>
        </div>

        {/* Right Card Stack */}
        <div
          ref={cardsRef}
          className="w-full lg:w-auto lg:absolute lg:left-[50vw] lg:top-1/2 lg:-translate-y-1/2"
        >
          <div className="relative w-full lg:w-[44vw] h-[50vh] lg:h-[64vh]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="card-dark p-6 lg:p-8 absolute inset-0 transition-all duration-500 group hover:border-orange/30"
                style={{
                  transform: `translate(${index * 2.2}vw, ${index * 2.2}vh) scale(${1 - index * 0.02})`,
                  zIndex: testimonials.length - index,
                  opacity: 1 - index * 0.15,
                }}
              >
                {/* Subtle gradient on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 0% 0%, rgba(255,106,0,0.05) 0%, transparent 50%)',
                  }}
                />
                
                <Quote className="relative z-10 w-8 h-8 lg:w-10 lg:h-10 text-orange/40 mb-4 lg:mb-6" />

                <p className="relative z-10 font-heading text-xl lg:text-2xl xl:text-3xl font-semibold text-text-primary leading-snug mb-6 lg:mb-8">
                  "{testimonial.quote}"
                </p>

                <div className="absolute bottom-6 lg:bottom-8 left-6 lg:left-8">
                  <p className="font-medium text-text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
