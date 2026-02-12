import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  MessageCircle,
  Layers,
  Headphones,
  Search,
  Palette,
  Code2,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { CustomButton } from '@/components/ui/custom-button';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

// Counter animation hook
export function useCountUp(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, end, duration]);

  return { count, ref };
}

const features = [
  {
    icon: Award,
    title: 'Quality-First Approach',
    description: 'Clean, maintainable code following industry best practices',
    link: null,
  },
  {
    icon: MessageCircle,
    title: 'Clear Communication',
    description: 'Regular updates, transparent process, direct access to developers',
    link: '/contact',
  },
  {
    icon: Layers,
    title: 'Modern Tech Stack',
    description: 'React, Next.js, TypeScript, and cutting-edge tools',
    link: null,
  },
  {
    icon: Headphones,
    title: 'Ongoing Support',
    description: 'Post-launch support, maintenance, and continuous improvement',
    link: null,
  },
];

const stats = [
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 100, suffix: '%', label: 'Completion Rate' },
  { value: 10, suffix: '+', label: 'Projects Completed' },  
];

const processSteps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & Requirements',
    description: 'We start with a detailed conversation to understand your goals, target audience, and project requirements.',
    duration: '1-2 days',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design & Approval',
    description: 'Our designers create mockups and prototypes. You review and approve before we write a single line of code.',
    duration: '3-5 days',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Development & Testing',
    description: 'We build your project with clean code, regular updates, and thorough testing to ensure quality.',
    duration: '1-4 weeks',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Launch & Support',
    description: 'We deploy your project and provide ongoing support, maintenance, and optimization.',
    duration: 'Ongoing',
  },
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 1500);

  return (
    <div ref={ref} className="text-center lg:text-left">
      <div className="text-3xl md:text-4xl font-bold text-gradient">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export function WhyChooseUsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden" ref={sectionRef}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Main Content */}
          <div className="reveal-on-scroll">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Why Choose Us
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Built Different,{' '}
              <span className="text-gradient">Built Better</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-10 max-w-lg">
              We're not just developers—we're your technical partners. Our small team means direct communication, faster decisions, and personal attention to your project.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 lg:gap-12">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
          </div>

          {/* Right Column - Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const CardContent = (
                <>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </>
              );

              return feature.link ? (
                <Link
                  key={feature.title}
                  to={feature.link}
                  className={`reveal-on-scroll stagger-${index + 1} group p-6 rounded-xl bg-card/50 backdrop-blur-sm border-2 border-border hover:bg-card hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 transition-all duration-300 cursor-pointer`}
                >
                  {CardContent}
                </Link>
              ) : (
                <div
                  key={feature.title}
                  className={`reveal-on-scroll stagger-${index + 1} group p-6 rounded-xl bg-card/50 backdrop-blur-sm border-2 border-border hover:bg-card hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 transition-all duration-300 cursor-pointer`}

                >
                  {CardContent}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function OurProcessSection() {
  const sectionRef = useScrollReveal();
  const [lineProgress, setLineProgress] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Animate line drawing
          let progress = 0;
          const interval = setInterval(() => {
            progress += 2;
            setLineProgress(Math.min(progress, 100));
            if (progress >= 100) clearInterval(interval);
          }, 20);
        }
      },
      { threshold: 0.3 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-background" ref={sectionRef}>
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            How It Works
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Simple Process,{' '}
            <span className="text-gradient">Powerful Results</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From idea to launch in 4 straightforward steps
          </p>
        </div>

        {/* Desktop Timeline */}
        <div ref={timelineRef} className="hidden lg:block relative">
          {/* Connecting Line */}
          <div className="absolute top-16 left-0 right-0 h-1 bg-border">
            <div
              className="h-full bg-gradient-primary transition-all duration-1000 ease-out"
              style={{ width: `${lineProgress}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className={`reveal-on-scroll stagger-${index + 1} relative`}
              >
                {/* Number Badge */}
                <div className="relative z-10 w-32 h-32 mx-auto mb-8 rounded-full bg-card border-4 border-primary flex items-center justify-center shadow-glow">
                  <div className="text-center">
                    <step.icon className="w-8 h-8 text-primary mx-auto mb-1" />
                    <span className="text-2xl font-bold text-gradient">{step.number}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <h3 className="font-semibold text-lg mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                    {step.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline (Vertical) */}
        <div className="lg:hidden space-y-8">
          {processSteps.map((step, index) => (
            <div
              key={step.number}
              className={`reveal-on-scroll stagger-${index + 1} flex gap-6`}
            >
              {/* Left: Number Badge & Line */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-card border-4 border-primary flex items-center justify-center shadow-glow flex-shrink-0">
                  <span className="text-xl font-bold text-gradient">{step.number}</span>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="w-1 flex-1 bg-gradient-primary mt-4" />
                )}
              </div>

              {/* Right: Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-center gap-3 mb-2">
                  <step.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                  {step.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCTASection() {
  return (
    <section className="relative py-20 bg-gradient-primary overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10">
            Let's discuss your requirements and turn your vision into reality
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/apply">
              <CustomButton
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="bg-background text-foreground hover:bg-background/90 hover:scale-105 hover:shadow-large transition-all duration-300 animate-pulse-subtle"
              >
                Apply Now
              </CustomButton>
            </Link>
          </div>

          <p className="mt-8 text-primary-foreground/70">
            Or{' '}
            <Link
              to="/contact"
              className="text-primary-foreground underline-offset-4 hover:underline transition-all"
            >
              schedule a free consultation
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
