import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Users, Target, Award, Heart } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Every project we take on is an opportunity to make a real impact for our clients and their customers.',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'We never cut corners. Clean code, thoughtful design, and attention to detail are non-negotiable.',
  },
  {
    icon: Users,
    title: 'Collaborative',
    description: 'We work closely with our clients, treating them as partners in the development process.',
  },
  {
    icon: Heart,
    title: 'Passionate',
    description: 'We genuinely love what we do, and that passion shows in every project we deliver.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section spacing="xl" className="pt-32 md:pt-40 bg-gradient-hero">
        <Container size="small">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Building Digital Experiences{' '}
              <span className="text-gradient">That Matter</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're a team of developers and designers passionate about creating exceptional web experiences for startups and growing businesses.
            </p>
          </div>
        </Container>
      </Section>

      {/* Story */}
      <Section>
        <Container size="small">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                DevStudio was founded with a simple belief: every business deserves access to professional web development without the enterprise price tag.
              </p>
              <p className="text-muted-foreground mb-4">
                We've helped over 50 startups and SMBs launch their digital presence, from simple landing pages to complex web applications. Our approach combines technical excellence with practical business sense.
              </p>
              <p className="text-muted-foreground">
                Whether you're launching your first product or scaling your existing platform, we're here to help you succeed online.
              </p>
            </div>
            <div className="bg-gradient-primary rounded-2xl p-8 text-primary-foreground animate-fade-in">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">50+</div>
                  <div className="text-sm text-primary-foreground/80">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">5+</div>
                  <div className="text-sm text-primary-foreground/80">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">98%</div>
                  <div className="text-sm text-primary-foreground/80">Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">24/7</div>
                  <div className="text-sm text-primary-foreground/80">Support</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-muted/50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-card rounded-xl p-6 shadow-soft animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default About;
