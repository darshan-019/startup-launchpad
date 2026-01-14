import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { CustomButton } from '@/components/ui/custom-button';
import { SEO, createBreadcrumbSchema } from '@/components/SEO';
import { 
  Award, 
  Eye, 
  Handshake, 
  MessageSquare, 
  Code2, 
  DollarSign, 
  HeadphonesIcon,
  Linkedin,
  Github,
  ChevronRight,
  Home
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCountUp } from '@/components/sections/HomeAdditionalSections';
import { cn } from '@/lib/utils';

// Values data
const values = [
  {
    icon: Award,
    title: 'Quality Over Quantity',
    description: "We take on fewer projects to ensure each one gets the attention it deserves. No cutting corners, no rushed work.",
  },
  {
    icon: Eye,
    title: 'Transparent Process',
    description: "You'll always know what we're working on, how we're progressing, and what's next. No surprises, no hidden costs.",
  },
  {
    icon: Handshake,
    title: 'Long-term Partnership',
    description: "We're not just building your project—we're invested in your success. We provide ongoing support and grow with you.",
  },
];

// Team data
const team = [
  {
    name: 'Alex Chen',
    role: 'Co-Founder & Full-Stack Developer',
    bio: 'With 8+ years of experience building scalable web applications, Alex leads our technical architecture and ensures every project meets the highest standards.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    name: 'Sarah Johnson',
    role: 'Co-Founder & UI/UX Designer',
    bio: 'Sarah combines design thinking with technical understanding to create interfaces that are both beautiful and functional. Previously at major tech startups.',
    skills: ['Figma', 'UI Design', 'User Research', 'Prototyping'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
];

// Tech stack data
const techStack = {
  frontend: [
    { name: 'React', description: 'Component-based UI library' },
    { name: 'Next.js', description: 'Full-stack React framework' },
    { name: 'TypeScript', description: 'Type-safe JavaScript' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS' },
  ],
  backend: [
    { name: 'Node.js', description: 'JavaScript runtime' },
    { name: 'Express', description: 'Web framework' },
    { name: 'PostgreSQL', description: 'Relational database' },
    { name: 'Prisma', description: 'Modern ORM' },
  ],
  devops: [
    { name: 'Vercel', description: 'Deployment platform' },
    { name: 'GitHub', description: 'Version control' },
    { name: 'Docker', description: 'Containerization' },
    { name: 'CI/CD', description: 'Automated pipelines' },
  ],
  design: [
    { name: 'Figma', description: 'Design tool' },
    { name: 'Adobe CC', description: 'Creative suite' },
    { name: 'Framer', description: 'Prototyping' },
    { name: 'Storybook', description: 'Component docs' },
  ],
};

// Why choose us data
const whyChooseUs = [
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description: 'No middlemen or account managers. Talk directly with developers who understand your project inside and out.',
    benefits: ['Quick decisions, faster progress', 'Clear technical discussions', 'Personal attention to your needs'],
  },
  {
    icon: Code2,
    title: 'Modern Tech Stack',
    description: 'We use the latest frameworks and follow best practices to build fast, secure, and scalable solutions.',
    benefits: ['Future-proof architecture', 'Optimized performance', 'Easy to maintain and scale'],
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Clear quotes with no hidden fees. We believe in honest pricing that reflects the true value of our work.',
    benefits: ['Detailed project estimates', 'Flexible payment terms', 'No surprise invoices'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Post-Launch Support',
    description: "We're here long after deployment. Our relationship doesn't end when your project goes live.",
    benefits: ['Maintenance packages available', 'Priority bug fixes', 'Continuous optimization'],
  },
];

// Stats data
const stats = [
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
  { value: 24, suffix: 'hr', label: 'Response Time' },
];

// Breadcrumb component
const Breadcrumb = () => (
  <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
    <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
      <Home className="w-4 h-4" />
      Home
    </Link>
    <ChevronRight className="w-4 h-4" />
    <span className="text-foreground font-medium">About</span>
  </nav>
);

// Tech badge component
const TechBadge = ({ name, description }: { name: string; description: string }) => (
  <div className="group relative bg-card border border-border rounded-lg p-4 hover:shadow-medium hover:border-primary/50 transition-all duration-300 cursor-default">
    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
      {name}
    </span>
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
      {description}
    </div>
  </div>
);

// Stat item with counter
const StatItem = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
        {count}{suffix}
      </div>
      <div className="text-primary-foreground/80 text-sm md:text-base">{label}</div>
    </div>
  );
};

const About = () => {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://devstudio.com/' },
    { name: 'About', url: 'https://devstudio.com/about' },
  ]);

  return (
    <Layout>
      <SEO
        title="About Us"
        description="Learn about DevStudio - a small team of passionate developers dedicated to creating exceptional web experiences for growing businesses."
        structuredData={breadcrumbSchema}
      />
      {/* Hero */}
      <Section spacing="xl" className="pt-32 md:pt-40 bg-gradient-hero relative overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <Container size="small" className="relative">
          <Breadcrumb />
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Building Digital <span className="text-gradient">Excellence</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're a small team of passionate developers dedicated to creating exceptional web experiences for growing businesses.
            </p>
          </div>
        </Container>
      </Section>

      {/* Our Story */}
      <Section>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Est. 2023
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded by developers who were frustrated with cookie-cutter solutions and poor client communication, DevStudio was built on a simple premise: <strong className="text-foreground">treat every project like it's our own.</strong>
                </p>
                <p>
                  We're not a large agency with layers of account managers. We're developers who talk directly to you, understand your needs, and build solutions that actually work.
                </p>
                <p>
                  Every line of code is written with care, every design decision is intentional, and every project gets our full attention.
                </p>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Code2 className="w-12 h-12 text-primary-foreground" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">Built by Developers</p>
                  <p className="text-muted-foreground">For Businesses That Care</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-xl -z-10" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission & Values */}
      <Section className="bg-muted/30">
        <Container>
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Drives Us</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The principles that guide every decision we make and every project we take on.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center p-8 rounded-2xl bg-card border border-border hover:shadow-medium hover:-translate-y-1 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Meet the Team */}
      <Section>
        <Container>
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              The Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Small Team, Big Expertise</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Meet the people behind your next project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:shadow-medium transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Avatar placeholder */}
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                  {/* Skills */}
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {/* Social links */}
                  <div className="flex justify-center gap-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={`${member.name} GitHub`}
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Tech Stack */}
      <Section className="bg-muted/30">
        <Container>
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Stack
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Modern, proven technologies for scalable solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
            {/* Frontend */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-center">Frontend</h3>
              <div className="space-y-3">
                {techStack.frontend.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>
            
            {/* Backend */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-center">Backend</h3>
              <div className="space-y-3">
                {techStack.backend.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>
            
            {/* DevOps */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-center">DevOps & Tools</h3>
              <div className="space-y-3">
                {techStack.devops.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>
            
            {/* Design */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-center">Design</h3>
              <div className="space-y-3">
                {techStack.design.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Why Choose Us (Detailed) */}
      <Section>
        <Container>
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Why Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Sets Us Apart</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We do things differently—and our clients love it.
            </p>
          </div>
          
          <div className="space-y-16">
            {whyChooseUs.map((item, index) => (
              <div
                key={item.title}
                className={cn(
                  "grid lg:grid-cols-2 gap-8 lg:gap-16 items-center animate-fade-in",
                  index % 2 === 1 && "lg:flex-row-reverse"
                )}
              >
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground mb-6">{item.description}</p>
                  <ul className="space-y-3">
                    {item.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <ChevronRight className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cn(
                  "aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 flex items-center justify-center",
                  index % 2 === 1 && "lg:order-1"
                )}>
                  <item.icon className="w-24 h-24 text-primary/30" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section className="bg-gradient-primary">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section spacing="xl">
        <Container size="small">
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's Build Something <span className="text-gradient">Amazing</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Ready to start your project? We'd love to hear about it and discuss how we can help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-lg bg-gradient-primary text-primary-foreground hover:opacity-90 hover:shadow-glow active:scale-[0.98] transition-all duration-250"
              >
                Start Your Project
              </Link>
              <Link
                to="/#services"
                className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-lg border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.98] transition-all duration-250"
              >
                View Services
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default About;
