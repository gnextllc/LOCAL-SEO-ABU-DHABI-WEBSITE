import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLParagraphElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        photoRef.current,
        { opacity: 0, x: -60, scale: 1.03 },
        { opacity: 1, x: 0, scale: 1, duration: 1 }
      )
        .fromTo(
          slashRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.8, transformOrigin: 'top' },
          0.2
        )
        .fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.2 },
          0.1
        )
        .fromTo(
          eyebrowRef.current,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.4
        )
        .fromTo(
          headlineRef.current?.querySelectorAll('.word') || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.04 },
          0.5
        )
        .fromTo(
          subheadlineRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.7
        )
        .fromTo(
          ctaRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.8
        )
        .fromTo(
          trustRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0.9
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCaseStudies = () => {
    const element = document.getElementById('case-studies');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-dark flex items-center overflow-hidden"
    >
      {/* Enhanced Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary orange glow */}
        <div
          ref={glowRef}
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(255,106,0,0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        {/* Secondary gradient */}
        <div
          className="absolute bottom-0 left-0 w-full h-1/2"
          style={{
            background: 'linear-gradient(to top, rgba(255,106,0,0.05) 0%, transparent 100%)',
          }}
        />
        {/* Top right accent */}
        <div
          className="absolute top-20 right-20 w-[300px] h-[300px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,138,44,0.3) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full min-h-screen flex flex-col lg:flex-row">
        {/* Left Photo Panel */}
        <div
          ref={photoRef}
          className="relative w-full lg:w-[52vw] h-[50vh] lg:h-screen overflow-hidden"
        >
          <img
            src="/hero_consultant.jpg"
            alt="SEO Consultant"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays on image */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-dark/90 lg:to-dark/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent lg:hidden" />
          {/* Orange edge glow */}
          <div 
            className="absolute right-0 top-0 w-20 h-full hidden lg:block"
            style={{
              background: 'linear-gradient(to right, transparent, rgba(255,106,0,0.1))',
            }}
          />
        </div>

        {/* Orange Slash */}
        <div
          ref={slashRef}
          className="hidden lg:block absolute left-[52vw] top-0 w-[3px] h-full z-20"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, #FF6A00 20% 80%, transparent 100%)',
            boxShadow: '0 0 20px rgba(255,106,0,0.5)',
          }}
        />

        {/* Right Content Panel */}
        <div
          ref={contentRef}
          className="relative w-full lg:w-[48vw] min-h-[50vh] lg:h-screen flex flex-col justify-center px-6 lg:px-[4vw] py-12 lg:py-0"
        >
          {/* Content background gradient */}
          <div 
            className="absolute inset-0 opacity-50"
            style={{
              background: 'radial-gradient(ellipse at 30% 50%, rgba(255,106,0,0.08) 0%, transparent 60%)',
            }}
          />
          
          <div className="relative z-10">
            <span ref={eyebrowRef} className="eyebrow mb-4 lg:mb-6 block">
              LOCAL SEO ABU DHABI
            </span>

            <h1
              ref={headlineRef}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-text-primary leading-[0.95] tracking-tight mb-4 lg:mb-6"
            >
              <span className="word inline-block">Dominate</span>{' '}
              <span className="word inline-block text-gradient">Abu Dhabi</span>{' '}
              <span className="word inline-block">search.</span>
            </h1>

            <p
              ref={subheadlineRef}
              className="text-base lg:text-lg text-text-secondary max-w-md lg:max-w-[34vw] leading-relaxed mb-6 lg:mb-8"
            >
              A lean, technical SEO team that helps local businesses rank where it
              matters—Google Maps, local packs, and high-intent searches.
            </p>

            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mb-6">
              <button
                onClick={scrollToContact}
                className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-orange text-dark font-semibold rounded-xl hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300"
              >
                <TrendingUp size={18} />
                Request a Free Audit
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button
                onClick={scrollToCaseStudies}
                className="text-sm text-text-secondary hover:text-orange transition-colors underline underline-offset-4"
              >
                See case studies
              </button>
            </div>

            <p
              ref={trustRef}
              className="text-sm text-text-secondary/70 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
              No lock-in contracts. Results in 60–90 days.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
