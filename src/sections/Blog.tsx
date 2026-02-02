import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    title: 'How to Optimize Your Google Business Profile for Abu Dhabi',
    excerpt:
      'Learn the essential steps to claim, verify, and optimize your Google Business Profile to rank higher in local searches across Abu Dhabi.',
    category: 'Local SEO',
    date: 'Jan 25, 2026',
    readTime: '8 min read',
    featured: true,
  },
  {
    title: 'The Complete Guide to Local Citations in the UAE',
    excerpt:
      'Discover the most important directories and citation sources for UAE businesses to improve local search visibility.',
    category: 'Link Building',
    date: 'Jan 20, 2026',
    readTime: '6 min read',
    featured: false,
  },
  {
    title: 'Technical SEO Checklist for Local Businesses',
    excerpt:
      'A comprehensive checklist to ensure your website is technically sound and ready to compete in local search results.',
    category: 'Technical SEO',
    date: 'Jan 15, 2026',
    readTime: '10 min read',
    featured: false,
  },
  {
    title: 'Content Strategy for Local Service Businesses',
    excerpt:
      'How to create location-specific content that attracts and converts local customers searching for your services.',
    category: 'Content',
    date: 'Jan 10, 2026',
    readTime: '7 min read',
    featured: false,
  },
  {
    title: 'Understanding Google Local Pack Rankings',
    excerpt:
      'Deep dive into the factors that influence your position in the Google Local Pack and how to improve them.',
    category: 'Strategy',
    date: 'Jan 5, 2026',
    readTime: '9 min read',
    featured: false,
  },
  {
    title: 'Mobile SEO Best Practices for Local Search',
    excerpt:
      'Essential mobile optimization techniques to ensure your local business captures on-the-go searchers.',
    category: 'Technical SEO',
    date: 'Dec 28, 2025',
    readTime: '5 min read',
    featured: false,
  },
];

export function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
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

      // Featured post animation
      gsap.fromTo(
        featuredRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Grid animation
      gsap.fromTo(
        gridRef.current?.children || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background gradients */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,106,0,0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,44,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw]">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16"
        >
          <div>
            <span className="eyebrow mb-4 block">BLOG</span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
              Latest SEO insights.
            </h2>
          </div>
          <button className="group flex items-center gap-2 text-orange hover:gap-3 transition-all duration-300">
            View all articles
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div ref={featuredRef} className="mb-12 lg:mb-16">
            <div className="card-dark p-6 lg:p-8 group cursor-pointer hover:border-orange/30 transition-all duration-500 relative overflow-hidden">
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 100% 0%, rgba(255,106,0,0.08) 0%, transparent 50%)',
                }}
              />
              
              <div className="relative z-10 flex flex-col lg:flex-row gap-6 lg:gap-8">
                <div className="w-full lg:w-1/2 h-[250px] lg:h-[350px] rounded-2xl bg-gradient-to-br from-orange/20 via-orange/10 to-transparent flex items-center justify-center relative overflow-hidden">
                  <span className="font-heading text-6xl lg:text-8xl font-bold text-orange/20">
                    SEO
                  </span>
                  {/* Subtle gradient overlay */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at 30% 30%, rgba(255,106,0,0.1) 0%, transparent 50%)',
                    }}
                  />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-medium w-fit mb-4">
                    {featuredPost.category}
                  </span>
                  <h3 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4 group-hover:text-orange transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-text-secondary text-base lg:text-lg mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-text-secondary/70">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {regularPosts.map((post, index) => (
            <article
              key={index}
              className="card-dark p-6 group cursor-pointer hover:border-orange/30 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(255,106,0,0.06) 0%, transparent 50%)',
                }}
              />
              
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-medium mb-4">
                  {post.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-text-primary mb-3 group-hover:text-orange transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-text-secondary/70">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
