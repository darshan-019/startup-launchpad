import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, CheckCircle } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { CustomButton } from '@/components/ui/custom-button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { projectApplicationSchema, type ProjectApplicationValues } from '@/lib/validations';

const projectTypes = [
  'Website Design & Development',
  'Web Application',
  'E-commerce Platform',
  'Mobile App',
  'MVP Development',
  'Other',
];

const budgetRanges = [
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  '$50,000+',
];

const timelines = [
  'ASAP',
  '1-2 months',
  '3-4 months',
  '6+ months',
  'Flexible',
];

const Apply = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProjectApplicationValues>({
    resolver: zodResolver(projectApplicationSchema),
  });

  const onSubmit = async (data: ProjectApplicationValues) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    console.log('Project application:', data);
  };

  if (isSubmitted) {
    return (
      <Layout>
        <Section spacing="xl" className="pt-32 md:pt-40">
          <Container size="small">
            <div className="text-center animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Application Received!
              </h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                Thank you for your interest. We'll review your project details and get back to you within 24-48 hours with next steps.
              </p>
            </div>
          </Container>
        </Section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <Section spacing="lg" className="pt-32 md:pt-40 bg-gradient-hero">
        <Container size="small">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Start Your <span className="text-gradient">Project</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Tell us about your project and we'll get back to you with a custom proposal.
            </p>
          </div>
        </Container>
      </Section>

      {/* Form */}
      <Section spacing="lg">
        <Container size="small">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card rounded-2xl p-6 md:p-8 shadow-medium animate-fade-in"
          >
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder="John Doe"
                  className="mt-2"
                />
                {errors.name && (
                  <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="john@company.com"
                  className="mt-2"
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="company">Company Name *</Label>
              <Input
                id="company"
                {...register('company')}
                placeholder="Your company name"
                className="mt-2"
              />
              {errors.company && (
                <p className="text-destructive text-sm mt-1">{errors.company.message}</p>
              )}
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-6">
              <div>
                <Label>Project Type *</Label>
                <Select onValueChange={(value) => setValue('projectType', value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.projectType && (
                  <p className="text-destructive text-sm mt-1">{errors.projectType.message}</p>
                )}
              </div>
              <div>
                <Label>Budget Range *</Label>
                <Select onValueChange={(value) => setValue('budget', value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.budget && (
                  <p className="text-destructive text-sm mt-1">{errors.budget.message}</p>
                )}
              </div>
              <div>
                <Label>Timeline *</Label>
                <Select onValueChange={(value) => setValue('timeline', value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {timelines.map((timeline) => (
                      <SelectItem key={timeline} value={timeline}>
                        {timeline}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.timeline && (
                  <p className="text-destructive text-sm mt-1">{errors.timeline.message}</p>
                )}
              </div>
            </div>

            <div className="mb-8">
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Tell us about your project goals, target audience, key features, and any specific requirements..."
                rows={6}
                className="mt-2"
              />
              {errors.description && (
                <p className="text-destructive text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <CustomButton
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              rightIcon={<Send className="w-4 h-4" />}
              className="w-full"
            >
              Submit Application
            </CustomButton>
          </form>
        </Container>
      </Section>
    </Layout>
  );
};

export default Apply;
