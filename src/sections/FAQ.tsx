import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How long does local SEO take?',
    answer:
      'Most clients see measurable improvements in 60–90 days. Competitive niches may take a bit longer, but we focus on quick wins while building long-term authority.',
  },
  {
    question: 'Do you work with small businesses?',
    answer:
      'Yes. We specialize in local businesses—clinics, shops, service providers, and startups. Our strategies are tailored to fit your budget and goals.',
  },
  {
    question: "What's included in the free audit?",
    answer:
      'A 10–15 minute video review of your site, Google Business Profile, and competitors—plus a prioritized action list you can implement immediately.',
  },
  {
    question: 'Do you handle Google Business Profile suspensions?',
    answer:
      'We help identify issues, prepare documentation, and guide reinstatement. While we cannot guarantee reinstatement, our success rate is high.',
  },
  {
    question: 'How do you report progress?',
    answer:
      'Monthly reports with rankings, traffic, calls, and actions—plus a quarterly strategy review to adjust our approach based on results.',
  },
  {
    question: 'Is there a long-term contract?',
    answer:
      'No. We work on a monthly basis. You stay because it works, not because you are locked in.',
  },
];

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Items animation
      itemsRef.current.forEach((item, i) => {
        if (item) {
          gsap.fromTo(
            item,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-32 bg-dark-light overflow-hidden">
      {/* Background gradients */}
      <div 
        className="absolute top-0 left-0 w-[500px] h-[500px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,44,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 lg:mb-16">
          <span className="eyebrow mb-4 block">FAQ</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            Questions? Answers.
          </h2>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => { itemsRef.current[index] = el; }}
              className="card-dark overflow-hidden group hover:border-orange/20 transition-colors"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-heading font-semibold text-text-primary pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-orange flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-out ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-5 lg:px-6 pb-5 lg:pb-6">
                  <p className="text-text-secondary leading-relaxed">
                    {faq.answer}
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
