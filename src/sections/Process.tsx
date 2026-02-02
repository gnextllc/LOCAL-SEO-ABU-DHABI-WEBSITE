import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Wrench, PenTool, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Audit',
    description:
      'We diagnose visibility, technical issues, and competitor gaps.',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Optimize',
    description:
      'We fix foundations and align your site with local intent.',
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Content',
    description:
      'We create pages and posts that earn clicks and trust.',
  },
  {
    icon: TrendingUp,
    number: '04',
    title: 'Grow',
    description:
      'We build citations, links, and reviews for long-term rankings.',
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Intro entrance (0-30%)
      scrollTl.fromTo(
        introRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Cards entrance with stagger (0-30%)
      cardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { x: '70vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'none' },
            i * 0.05
          );
        }
      });

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        introRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardsRef.current.filter(Boolean),
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0.3, ease: 'power2.in', stagger: 0.02 },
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
      {/* Background gradients */}
      <div 
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-15 pointer-events-none"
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

      {/* Diagonal line pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 100px)`,
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw] flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0">
        {/* Left Intro */}
        <div ref={introRef} className="w-full lg:w-[34vw] lg:pr-8">
          <span className="eyebrow mb-4 block">OUR PROCESS</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            How we build local authority.
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-md">
            A repeatable system that adapts to your business and your market.
          </p>
        </div>

        {/* Right Step Cards */}
        <div className="w-full lg:w-auto lg:absolute lg:left-[44vw] lg:top-1/2 lg:-translate-y-1/2">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-[2vw]">
            {steps.map((step, index) => (
              <div
                key={step.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="card-dark p-5 lg:p-6 w-full lg:w-[18vw] lg:h-[50vh] flex flex-col group hover:border-orange/30 transition-all duration-500 relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 0%, rgba(255,106,0,0.1) 0%, transparent 60%)',
                  }}
                />
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Number */}
                  <span className="font-mono text-xs text-orange/60 mb-4">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center mb-4 group-hover:bg-orange/20 transition-colors">
                    <step.icon className="w-5 h-5 text-orange" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed flex-grow">
                    {step.description}
                  </p>

                  {/* Orange dot pulse */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
                    <span className="text-xs text-text-secondary/60">Active</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
