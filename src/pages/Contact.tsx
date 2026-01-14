import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  Clock, 
  Send, 
  Linkedin, 
  Twitter, 
  Github,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { CustomButton } from '@/components/ui/custom-button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SEO, createFAQSchema } from '@/components/SEO';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { contactFormSchema, type ContactFormValues } from '@/lib/validations';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const contactCards = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@devstudio.com',
    href: 'mailto:hello@devstudio.com',
    description: 'Send us an email anytime',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+1 (555) 123-4567',
    href: 'tel:+15551234567',
    description: 'Mon-Fri, 9am-6pm EST',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+1 (555) 123-4567',
    href: 'https://wa.me/15551234567',
    description: 'Chat with us instantly',
  },
];

const officeHours = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM EST' },
  { day: 'Saturday', hours: '10:00 AM - 2:00 PM EST' },
  { day: 'Sunday', hours: 'Closed' },
];

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
];

const subjectOptions = [
  'General Inquiry',
  'Project Discussion',
  'Technical Support',
  'Partnership Opportunity',
  'Other',
];

const faqItems = [
  {
    question: "What's your typical project timeline?",
    answer: "Most projects take 2-6 weeks depending on complexity. A simple landing page might be ready in 1-2 weeks, while a complex web application could take 2-3 months. We'll provide a detailed timeline during our initial consultation based on your specific requirements.",
  },
  {
    question: "Do you offer ongoing support?",
    answer: "Yes, we provide comprehensive maintenance packages including bug fixes, security updates, performance monitoring, and feature enhancements. Our support plans range from basic maintenance to full-service management with priority response times.",
  },
  {
    question: "What technologies do you use?",
    answer: "We specialize in modern web technologies including React, Next.js, TypeScript, and Tailwind CSS for frontend development. For backend, we work with Node.js, Python, and various cloud platforms like AWS and Vercel. We choose the best stack based on your project needs.",
  },
  {
    question: "Can you work with our existing website?",
    answer: "Absolutely! We can redesign, optimize, or add new features to your existing website. Whether you need a complete overhaul or incremental improvements, we'll assess your current setup and recommend the best approach.",
  },
  {
    question: "What's your pricing structure?",
    answer: "We offer both project-based and hourly pricing depending on your needs. Project-based pricing is ideal for well-defined scopes, while hourly rates work better for ongoing development or maintenance. We provide detailed quotes after understanding your requirements.",
  },
  {
    question: "How do I get started?",
    answer: "Simply fill out our project application form or send us a message through this contact page. We'll schedule a free discovery call to discuss your project, understand your goals, and provide a detailed proposal within 48 hours.",
  },
];

const ContactCard = ({ 
  icon: Icon, 
  label, 
  value, 
  href, 
  description 
}: typeof contactCards[0]) => (
  <a
    href={href}
    target={href.startsWith('https') ? '_blank' : undefined}
    rel={href.startsWith('https') ? 'noopener noreferrer' : undefined}
    className="group flex items-start gap-4 p-6 bg-card border border-border rounded-xl hover:shadow-medium hover:-translate-y-1 transition-all duration-300"
  >
    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-gradient-primary transition-colors shrink-0">
      <Icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
    </div>
    <div>
      <div className="text-sm text-muted-foreground mb-1">{label}</div>
      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
        {value}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{description}</div>
    </div>
  </a>
);

const Contact = () => {
  const faqSchema = createFAQSchema(
    faqItems.map(item => ({ question: item.question, answer: item.answer }))
  );

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      subject: 'General Inquiry',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Store message
    const timestamp = Date.now();
    const storageKey = `contact:${timestamp}_${data.email}`;
    localStorage.setItem(storageKey, JSON.stringify({
      ...data,
      timestamp,
      status: 'new',
    }));
    
    setIsLoading(false);
    setIsSuccess(true);
    
    toast({
      title: 'Message sent successfully!',
      description: "We'll get back to you within 24 hours.",
    });
    
    // Reset form after delay
    setTimeout(() => {
      reset();
      setIsSuccess(false);
      setMessageLength(0);
    }, 3000);
  };

  return (
    <Layout>
      <SEO
        title="Contact Us"
        description="Get in touch with DevStudio. Send us a message and we'll respond within 24 hours. Email, phone, or WhatsApp available."
        structuredData={faqSchema}
      />
      {/* Hero */}
      <Section spacing="xl" className="pt-32 md:pt-40 bg-gradient-hero">
        <Container size="small">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Have a question? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
            </p>
          </div>
        </Container>
      </Section>

      {/* Contact Form & Info */}
      <Section>
        <Container>
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info - Left Column */}
            <div className="lg:col-span-2 space-y-8 animate-fade-in">
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactCards.map((card) => (
                  <ContactCard key={card.label} {...card} />
                ))}
              </div>

              {/* Office Hours */}
              <div className="p-6 bg-card border border-border rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">Office Hours</h3>
                </div>
                <div className="space-y-2">
                  {officeHours.map((item) => (
                    <div key={item.day} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.day}</span>
                      <span className={cn(
                        "font-medium",
                        item.hours === 'Closed' ? 'text-destructive' : 'text-foreground'
                      )}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="w-11 h-11 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300"
                    >
                      <link.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form - Right Column */}
            <div className="lg:col-span-3 animate-fade-in">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-medium border border-border"
              >
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                
                {/* Name & Email Row */}
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register('name')}
                      placeholder="Your name"
                      className={cn("mt-2", errors.name && "border-destructive")}
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email')}
                      placeholder="your@email.com"
                      className={cn("mt-2", errors.email && "border-destructive")}
                    />
                    {errors.email && (
                      <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="mb-6">
                  <Label htmlFor="subject">Subject</Label>
                  <Select
                    defaultValue="General Inquiry"
                    onValueChange={(value) => setValue('subject', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjectOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="message">Message *</Label>
                    <span className={cn(
                      "text-xs",
                      messageLength < 20 ? "text-muted-foreground" : "text-primary"
                    )}>
                      {messageLength}/1000
                    </span>
                  </div>
                  <Textarea
                    id="message"
                    {...register('message', {
                      onChange: (e) => setMessageLength(e.target.value.length),
                    })}
                    placeholder="Tell us about your project or inquiry..."
                    rows={6}
                    className={cn("mt-2 resize-none", errors.message && "border-destructive")}
                    maxLength={1000}
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <CustomButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isLoading}
                  rightIcon={isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  className={cn(
                    "w-full transition-all duration-300",
                    isSuccess && "bg-green-600 hover:bg-green-700"
                  )}
                  disabled={isSuccess}
                >
                  {isSuccess ? 'Message Sent!' : 'Send Message'}
                </CustomButton>
              </form>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-muted/30">
        <Container size="medium">
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find quick answers to common questions about our services, process, and pricing.
            </p>
          </div>

          <div className="max-w-3xl mx-auto animate-fade-in">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-medium transition-shadow"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-primary text-primary-foreground">
        <Container size="small">
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Skip the form and tell us everything about your project. We'll create a custom proposal just for you.
            </p>
            <a
              href="/apply"
              className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-lg bg-background text-foreground hover:bg-background/90 transition-all duration-250 active:scale-[0.98]"
            >
              Apply for a Project
            </a>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default Contact;
