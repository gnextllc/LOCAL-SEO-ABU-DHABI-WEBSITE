import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    icon: TrendingUp,
    value: 147,
    suffix: '%',
    label: 'Organic visibility',
  },
  {
    icon: MapPin,
    value: 62,
    suffix: '%',
    label: 'Local pack appearances',
  },
  {
    icon: Phone,
    value: 3.2,
    suffix: '×',
    label: 'Customer actions (calls + direction requests)',
  },
];

function AnimatedNumber({
  value,
  suffix,
  isVisible,
}: {
  value: number;
  suffix: string;
  isVisible: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1500;
    const startTime = Date.now();
    const isDecimal = value % 1 !== 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = value * easeProgress;

      setDisplayValue(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            if (self.progress > 0.3 && !isVisible) {
              setIsVisible(true);
            }
          },
        },
      });

      // Headline entrance (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Cards entrance with stagger (8-30%)
      cardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { x: '60vw', opacity: 0, y: '6vh' },
            { x: 0, opacity: 1, y: 0, ease: 'none' },
            0.08 + i * 0.06
          );
        }
      });

      // Exit (70-100%) - keep visible longer
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      cardsRef.current.forEach((card) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { x: 0, opacity: 1 },
            { x: '18vw', opacity: 0.3, ease: 'power2.in' },
            0.7
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="section-pinned relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/metrics_city.jpg"
          alt="Abu Dhabi Skyline"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(5,6,11,0.92) 0%, rgba(5,6,11,0.60) 50%, rgba(5,6,11,0.80) 100%)',
          }}
        />
      </div>

      {/* Orange glow overlay */}
      <div 
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] -translate-y-1/2 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-[6vw] flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0 h-full">
        {/* Left Headline */}
        <div ref={headlineRef} className="w-full lg:w-[40vw] lg:pr-8 pt-20 lg:pt-0">
          <span className="eyebrow mb-4 block">PROOF IN NUMBERS</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            Traffic that converts into{' '}
            <span className="text-gradient">revenue</span>.
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-md">
            We track what matters—visibility, calls, and customer actions.
          </p>
        </div>

        {/* Right Metric Cards */}
        <div className="w-full lg:w-auto lg:absolute lg:left-[58vw] lg:top-1/2 lg:-translate-y-1/2 flex flex-col gap-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="glass-card p-5 lg:p-6 w-full lg:w-[36vw] relative overflow-hidden group hover:border-orange/30 transition-all duration-500"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 0% 50%, rgba(255,106,0,0.1) 0%, transparent 60%)',
                }}
              />
              
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center group-hover:bg-orange/20 transition-colors">
                  <metric.icon className="w-6 h-6 text-orange" />
                </div>
                <div>
                  <div className="font-heading text-3xl lg:text-4xl font-bold text-gradient">
                    +<AnimatedNumber value={metric.value} suffix={metric.suffix} isVisible={isVisible} />
                  </div>
                  <div className="text-text-secondary text-sm lg:text-base">
                    {metric.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
