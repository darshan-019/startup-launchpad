import { Link } from 'react-router-dom';
import { CheckCircle, ChevronRight, Home, Sparkles } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { CustomButton } from '@/components/ui/custom-button';
import { FormContainer } from '@/components/forms/FormContainer';
import { ProgressIndicator } from '@/components/forms/ProgressIndicator';
import { FormNavigation } from '@/components/forms/FormNavigation';
import { useMultiStepForm } from '@/hooks/use-multi-step-form';
import { stepSchemas } from '@/lib/validations';
import type { ProjectApplicationData } from '@/types';

// Step content placeholder components (to be implemented)
function StepContent({ step, formData, errors, updateField }: {
  step: number;
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}) {
  const stepTitles = [
    'Tell us about yourself',
    'What type of project is this?',
    'What features do you need?',
    'Budget and timeline',
    'Additional details',
  ];

  const stepDescriptions = [
    'We\'ll use this information to contact you about your project.',
    'Help us understand the scope of your project.',
    'Select the features and design preferences for your project.',
    'Let us know your investment range and timeline expectations.',
    'Share any additional information that will help us understand your vision.',
  ];

  return (
    <div className="min-h-[300px] py-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {stepTitles[step]}
        </h2>
        <p className="text-muted-foreground">
          {stepDescriptions[step]}
        </p>
      </div>

      {/* Placeholder for step forms - will be implemented next */}
      <div className="space-y-6">
        <div className="bg-muted/50 rounded-xl p-8 border-2 border-dashed border-muted-foreground/20 text-center">
          <Sparkles className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
          <p className="text-muted-foreground font-medium">
            Step {step + 1} form fields will be implemented here
          </p>
          <p className="text-sm text-muted-foreground/60 mt-2">
            Form validation and state management are ready
          </p>
        </div>
      </div>

      {/* Form-level error display */}
      {errors.form && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-destructive text-sm font-medium">{errors.form}</p>
        </div>
      )}
    </div>
  );
}

// Success state component
function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <Layout>
      <Section spacing="xl" className="pt-32 md:pt-40 min-h-screen flex items-center">
        <Container size="small">
          <div className="text-center animate-fade-in-scale">
            <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-8 animate-pulse-subtle">
              <CheckCircle className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Application <span className="text-gradient">Submitted!</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">
              Thank you for your interest! We'll review your project details and get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/">
                <CustomButton variant="outline">
                  Return Home
                </CustomButton>
              </Link>
              <CustomButton variant="secondary" onClick={onReset}>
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
  const handleSubmit = async (data: ProjectApplicationData) => {
    // Simulate API call
    console.log('Submitting application:', data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  };

  const {
    currentStep,
    formData,
    errors,
    isLoading,
    isSubmitted,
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

  // Show success state after submission
  if (isSubmitted) {
    return <SuccessState onReset={resetForm} />;
  }

  return (
    <Layout>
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
          <FormContainer>
            {/* Progress Indicator */}
            <ProgressIndicator
              steps={steps}
              currentStep={currentStep}
              onStepClick={goToStep}
              className="mb-8"
            />

            {/* Step Content */}
            <StepContent
              step={currentStep}
              formData={formData}
              errors={errors}
              updateField={updateField}
            />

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
