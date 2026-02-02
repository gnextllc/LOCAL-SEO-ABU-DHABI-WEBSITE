import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function WhyLocalSEO() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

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

      // Photo entrance (0-30%)
      scrollTl.fromTo(
        photoRef.current,
        { x: '-60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Headline entrance (5-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Paragraph + pill entrance (12-30%)
      scrollTl.fromTo(
        paragraphRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(
        pillRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        photoRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [paragraphRef.current, pillRef.current],
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0.3, ease: 'power2.in' },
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
        className="absolute top-1/2 left-0 w-[500px] h-[500px] -translate-y-1/2 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,44,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw] flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
        {/* Left Photo Card */}
        <div
          ref={photoRef}
          className="w-full lg:w-[34vw] h-[40vh] lg:h-[64vh] rounded-3xl overflow-hidden flex-shrink-0 relative group"
        >
          <img
            src="/feature_desk.jpg"
            alt="SEO Professional Working"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Gradient overlay on image */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(255,106,0,0.1) 0%, transparent 50%)',
            }}
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-[48vw] lg:ml-[8vw]">
          <h2
            ref={headlineRef}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-text-primary leading-tight mb-4 lg:mb-6"
          >
            Why <span className="text-gradient">local SEO</span> matters more
            than ever.
          </h2>

          <p
            ref={paragraphRef}
            className="text-text-secondary text-base lg:text-lg leading-relaxed max-w-xl mb-6 lg:mb-8"
          >
            Most customers search near them. If your business isn't optimized
            for local intent, you're invisible at the exact moment people are
            ready to buy.
          </p>

          <div
            ref={pillRef}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-orange/10 border border-orange/20 hover:bg-orange/20 transition-colors cursor-default"
          >
            <Search className="w-4 h-4 text-orange" />
            <span className="text-sm font-medium text-orange">
              46% of Google searches → local intent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
