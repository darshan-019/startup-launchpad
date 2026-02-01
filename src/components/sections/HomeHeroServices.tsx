import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Globe, Code2, Palette, Zap } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { CustomButton } from '@/components/ui/custom-button';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { Typewriter } from '@/components/ui/typewriter';

const trustBadges = [
  { text: '10+ Projects Delivered', icon: CheckCircle },
  { text: '100% Client Satisfaction', icon: CheckCircle },
  { text: '< 2 Week Turnaround', icon: CheckCircle },
];

const services = [
  {
    icon: Globe,
    title: 'Custom Website Development',
    description: 'Responsive, fast, and SEO-optimized websites tailored to your brand',
  },
  {
    icon: Code2,
    title: 'Full-Stack Web Applications',
    description: 'Scalable web apps with modern tech stacks and robust architecture',
  },
  {
    icon: Palette,
    title: 'Modern UI/UX Design',
    description: 'User-centered designs that convert visitors into customers',
  },
  {
    icon: Zap,
    title: 'Performance & Maintenance',
    description: 'Ongoing optimization, security updates, and technical support',
  },
];

function FloatingOrbs() {
  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
      {/* Main large orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-3xl animate-float-slow"
      />
      
      {/* Secondary orb */}
      <div
        className="absolute top-1/4 right-1/4 w-40 h-40 lg:w-48 lg:h-48 rounded-full bg-gradient-to-tr from-accent/25 to-primary/20 blur-2xl animate-float"
      />
      
      {/* Small accent orb */}
      <div
        className="absolute bottom-1/4 left-1/4 w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-bl from-secondary/35 to-accent/25 blur-xl animate-float-delayed"
      />
      
      {/* Geometric shapes */}
      <div
        className="absolute top-1/3 right-1/3 w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-gradient-primary opacity-20 rotate-12 animate-float"
      />
      
      <div
        className="absolute bottom-1/3 right-1/4 w-16 h-16 lg:w-20 lg:h-20 rounded-xl bg-accent/20 -rotate-6 animate-float-delayed"
      />
      
      {/* Floating dots */}
      <div className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-primary/40 animate-float" />
      <div className="absolute bottom-1/3 right-1/3 w-3 h-3 rounded-full bg-secondary/50 animate-float-delayed" />
      <div className="absolute top-2/3 left-1/4 w-2 h-2 rounded-full bg-accent/60 animate-float-slow" />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-20 lg:py-0">
          {/* Text Content - Left Side */}
          <div className="text-center lg:text-left">
            {/* Eyebrow */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in-up"
              style={{ animationDelay: '0ms' }}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Premium Web Solutions
            </div>

            {/* Main Headline */}
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              We Build Digital Products That{' '}
              <br className="hidden sm:block" />
              <Typewriter
                phrases={[
                  'Solve Real Problems',
                  'Convert Visitors Into Customers',
                  'Scale With Your Business',
                  'Deliver Measurable Results',
                ]}
                typingSpeed={70}
                deletingSpeed={40}
                pauseBeforeDelete={2000}
                pauseBeforeType={400}
              />
              <br />
              <span className="text-gradient">Drive Growth</span>
            </h1>

            {/* Subheadline */}
            <p 
              className="text-lg text-muted-foreground max-w-[600px] mx-auto lg:mx-0 mb-8 animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
            >
              Custom websites and web applications designed for startups and growing businesses. Quality code, modern design, exceptional results.
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 animate-fade-in-up"
              style={{ animationDelay: '300ms' }}
            >
              <Link to="/apply">
                <CustomButton variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Start Your Project
                </CustomButton>
              </Link>
              <a href="#services">
                <CustomButton variant="outline" size="lg">
                  View Our Work
                </CustomButton>
              </a>
            </div>

            {/* Trust Badges */}
            <div 
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 animate-fade-in-up"
              style={{ animationDelay: '400ms' }}
            >
              {trustBadges.map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <badge.icon className="w-4 h-4 text-accent" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element - Right Side */}
          <div 
            className="hidden lg:block animate-fade-in-scale"
            style={{ animationDelay: '300ms' }}
          >
            <FloatingOrbs />
          </div>
        </div>
      </Container>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-3xl" />
      </div>
    </section>
  );
}

export function ServicesSection() {
  const sectionRef = useScrollReveal();

  return (
    <section id="services" className="py-24 bg-background" ref={sectionRef}>
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            What We Do
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Services Built for{' '}
            <span className="text-gradient">Growth</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            End-to-end solutions for your digital presence
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`reveal-on-scroll stagger-${index + 1} group relative bg-card border border-border rounded-2xl p-8 lg:p-10 transition-all duration-300 hover:scale-[1.02] hover:shadow-card-hover hover:border-glow cursor-pointer`}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 reveal-on-scroll stagger-5">
          <Link to="/apply">
            <CustomButton variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Discuss Your Project
            </CustomButton>
          </Link>
        </div>
      </Container>
    </section>
  );
}
