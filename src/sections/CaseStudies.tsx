import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    image: '/case_retail.jpg',
    category: 'RETAIL',
    result: '+112% local calls',
    size: 'large',
  },
  {
    image: '/case_wellness.jpg',
    category: 'WELLNESS',
    result: '+89% direction requests',
    size: 'small',
  },
  {
    image: '/case_property.jpg',
    category: 'PROPERTY',
    result: 'Top 3 local pack',
    size: 'small',
  },
];

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const tileARef = useRef<HTMLDivElement>(null);
  const tileBRef = useRef<HTMLDivElement>(null);
  const tileCRef = useRef<HTMLDivElement>(null);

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
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Tile A entrance (5-30%)
      scrollTl.fromTo(
        tileARef.current,
        { x: '70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Tile B entrance (10-30%)
      scrollTl.fromTo(
        tileBRef.current,
        { y: '60vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // Tile C entrance (14-30%)
      scrollTl.fromTo(
        tileCRef.current,
        { y: '60vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        tileARef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [tileBRef.current, tileCRef.current],
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0.3, ease: 'power2.in', stagger: 0.02 },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="section-pinned bg-dark flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div 
        className="absolute top-1/2 right-0 w-[500px] h-[500px] -translate-y-1/2 opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw] relative h-full">
        {/* Left Headline */}
        <div
          ref={headlineRef}
          className="absolute left-6 lg:left-[6vw] top-[10vh] lg:top-[12vh] w-full lg:w-[34vw]"
        >
          <span className="eyebrow mb-4 block">CASE STUDIES</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            Real businesses. <span className="text-gradient">Real growth.</span>
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-md mb-6">
            See how we improved visibility, calls, and revenue—without vanity
            metrics.
          </p>
          <button className="group flex items-center gap-2 px-5 py-2.5 border border-orange text-orange rounded-full hover:bg-orange hover:text-dark transition-all duration-300">
            View all case studies
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right Mosaic */}
        <div className="absolute left-6 lg:left-[44vw] top-[45vh] lg:top-[12vh] w-[calc(100%-3rem)] lg:w-[50vw]">
          {/* Tile A - Large Top */}
          <div
            ref={tileARef}
            className="relative w-full h-[25vh] lg:h-[34vh] rounded-2xl overflow-hidden mb-4 group cursor-pointer"
          >
            <img
              src={caseStudies[0].image}
              alt={caseStudies[0].category}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(5,6,11,0.95) 0%, rgba(5,6,11,0.4) 50%, transparent 100%)',
              }}
            />
            {/* Orange accent line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
              <span className="font-mono text-xs text-orange mb-1 block">
                {caseStudies[0].category}
              </span>
              <span className="font-heading text-xl lg:text-2xl font-bold text-text-primary">
                {caseStudies[0].result}
              </span>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex gap-4">
            {/* Tile B - Bottom Left */}
            <div
              ref={tileBRef}
              className="relative w-1/2 h-[20vh] lg:h-[36vh] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={caseStudies[1].image}
                alt={caseStudies[1].category}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div 
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(5,6,11,0.95) 0%, rgba(5,6,11,0.4) 50%, transparent 100%)',
                }}
              />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                <span className="font-mono text-xs text-orange mb-1 block">
                  {caseStudies[1].category}
                </span>
                <span className="font-heading text-lg lg:text-xl font-bold text-text-primary">
                  {caseStudies[1].result}
                </span>
              </div>
            </div>

            {/* Tile C - Bottom Right */}
            <div
              ref={tileCRef}
              className="relative w-1/2 h-[20vh] lg:h-[36vh] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={caseStudies[2].image}
                alt={caseStudies[2].category}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div 
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(5,6,11,0.95) 0%, rgba(5,6,11,0.4) 50%, transparent 100%)',
                }}
              />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                <span className="font-mono text-xs text-orange mb-1 block">
                  {caseStudies[2].category}
                </span>
                <span className="font-heading text-lg lg:text-xl font-bold text-text-primary">
                  {caseStudies[2].result}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
