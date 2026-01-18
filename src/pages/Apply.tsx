import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronRight, Home, Mail, ArrowRight, ClipboardCheck, Phone, FileText } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { CustomButton } from '@/components/ui/custom-button';
import { SEO } from '@/components/SEO';
import { FormContainer } from '@/components/forms/FormContainer';
import { ProgressIndicator } from '@/components/forms/ProgressIndicator';
import { FormNavigation } from '@/components/forms/FormNavigation';
import { useMultiStepForm } from '@/hooks/use-multi-step-form';
import { stepSchemas } from '@/lib/validations';
import {
  Step1BasicInfo,
  Step2ProjectType,
  Step3Requirements,
  Step4Budget,
  Step5Details,
} from '@/components/forms/steps';
import type { ProjectApplicationData } from '@/types';

// Generate application ID
function generateApplicationId(): string {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `APP-${dateStr}-${random}`;
}

// Step content renderer
function StepContent({ 
  step, 
  formData, 
  errors, 
  updateField 
}: {
  step: number;
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}) {
  switch (step) {
    case 0:
      return <Step1BasicInfo formData={formData} errors={errors} updateField={updateField} />;
    case 1:
      return <Step2ProjectType formData={formData} errors={errors} updateField={updateField} />;
    case 2:
      return <Step3Requirements formData={formData} errors={errors} updateField={updateField} />;
    case 3:
      return <Step4Budget formData={formData} errors={errors} updateField={updateField} />;
    case 4:
      return <Step5Details formData={formData} errors={errors} updateField={updateField} />;
    default:
      return null;
  }
}

// Success state component
function SuccessState({ 
  applicationId, 
  email,
  onReset 
}: { 
  applicationId: string;
  email: string;
  onReset: () => void;
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const nextSteps = [
    { icon: ClipboardCheck, text: "We'll review your requirements" },
    { icon: Phone, text: 'Schedule a discovery call' },
    { icon: FileText, text: 'Provide a detailed proposal' },
  ];

  return (
    <Layout>
      <Section spacing="xl" className="pt-32 md:pt-40 min-h-screen">
        <Container size="small">
          <div className="text-center animate-fade-in-scale">
            {/* Success icon */}
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
              <div className="relative w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-accent" />
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Thank You! <span className="text-gradient">Application Received</span>
            </h1>

            {/* Application ID */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full mb-6">
              <span className="text-sm text-muted-foreground">Application ID:</span>
              <span className="font-mono font-semibold text-foreground">{applicationId}</span>
            </div>

            {/* Message */}
            <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-8">
              We've received your project application and will review it shortly. 
              You'll hear from us within 24 hours.
            </p>

            {/* Next steps */}
            <div className="bg-card border border-border rounded-2xl p-6 max-w-md mx-auto mb-8">
              <h3 className="font-semibold text-foreground mb-4">What happens next?</h3>
              <div className="space-y-4">
                {nextSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{step.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Email confirmation */}
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8">
              <Mail className="w-4 h-4" />
              <span>Confirmation sent to: <span className="font-medium text-foreground">{email}</span></span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/">
                <CustomButton variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Return Home
                </CustomButton>
              </Link>
              <CustomButton variant="outline" onClick={onReset}>
                Submit Another Project
              </CustomButton>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  );
}

// Breadcrumb component
function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm">
        <li>
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
        </li>
        <li>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </li>
        <li>
          <span className="text-foreground font-medium">Apply</span>
        </li>
      </ol>
    </nav>
  );
}

const Apply = () => {
  const handleSubmit = async (data: ProjectApplicationData): Promise<string> => {
    // Generate application ID
    const appId = generateApplicationId();
    
    // Store in localStorage (simulating database storage)
    const storageKey = `application:${appId}`;
    const applicationData = {
      id: appId,
      ...data,
      submittedAt: new Date().toISOString(),
    };
    
    localStorage.setItem(storageKey, JSON.stringify(applicationData));
    
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log('Application submitted:', applicationData);
    
    return appId;
  };

  const {
    currentStep,
    formData,
    errors,
    isLoading,
    isSubmitted,
    applicationId,
    steps,
    totalSteps,
    updateField,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
  } = useMultiStepForm({
    stepSchemas,
    onSubmit: handleSubmit,
    persistToStorage: true,
  });

  const formTopRef = useRef<HTMLDivElement>(null);

  // When the user clicks "Continue" between steps, the route doesn't change,
  // so we scroll the form back to the top manually (with a navbar offset).
  useEffect(() => {
    if (isSubmitted) return;

    // Wait for the step UI to render, then scroll.
    requestAnimationFrame(() => {
      const el = formTopRef.current;
      if (!el) return;

      const header = document.querySelector('header');
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const extraOffset = 16; // small spacing below the fixed navbar

      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset;
      window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
    });
  }, [currentStep, isSubmitted]);

  // Show success state after submission
  if (isSubmitted && applicationId) {
    return (
      <SuccessState 
        applicationId={applicationId} 
        email={formData.email || ''} 
        onReset={resetForm} 
      />
    );
  }

  return (
    <Layout>
      <SEO
        title="Start Your Project"
        description="Apply for a custom web development project. Tell us about your requirements and get a personalized proposal within 24 hours."
      />
      {/* Hero Section */}
      <Section spacing="lg" className="pt-28 md:pt-36 pb-12 bg-gradient-hero">
        <Container size="medium">
          <Breadcrumb />
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Start Your <span className="text-gradient">Project</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Tell us about your project and we'll get back to you within 24 hours with a custom proposal.
            </p>
          </div>
        </Container>
      </Section>

      {/* Form Section */}
      <Section spacing="lg" className="pb-20">
        <Container size="medium">
          <div ref={formTopRef} className="scroll-mt-28" />
          <FormContainer>
            {/* Progress Indicator */}
            <ProgressIndicator
              steps={steps}
              currentStep={currentStep}
              onStepClick={goToStep}
              className="mb-8"
            />

            {/* Step Content */}
            <div className="min-h-[400px] py-6">
              <StepContent
                step={currentStep}
                formData={formData}
                errors={errors}
                updateField={updateField}
              />
            </div>

            {/* Navigation */}
            <FormNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              onBack={prevStep}
              onNext={nextStep}
              isLoading={isLoading}
            />
          </FormContainer>

          {/* Privacy note */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Your information is secure and will never be shared with third parties.
          </p>
        </Container>
      </Section>
    </Layout>
  );
};

export default Apply;
