import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  ChevronRight,
  Home,
  Mail,
  ArrowRight,
  ClipboardCheck,
  Phone,
  FileText,
} from 'lucide-react';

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

/* ------------------------ Helpers ------------------------ */

function generateApplicationId(): string {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');

  return `APP-${dateStr}-${random}`;
}

function StepContent({
  step,
  formData,
  errors,
  updateField,
}: {
  step: number;
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(
    field: K,
    value: ProjectApplicationData[K]
  ) => void;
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

/* ------------------------ Success State ------------------------ */

function SuccessState({
  applicationId,
  email,
  onReset,
}: {
  applicationId: string;
  email: string;
  onReset: () => void;
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const nextSteps = [
    { icon: ClipboardCheck, text: "We'll review your requirements" },
    { icon: Phone, text: 'Schedule a discovery call' },
    { icon: FileText, text: 'Provide a detailed proposal' },
  ];

  return (
    <Layout>
      <Section spacing="xl" className="pt-32 min-h-screen">
        <Container size="small">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />

            <h1 className="text-3xl font-bold mb-4">
              Application Received
            </h1>

            <p className="mb-4 text-muted-foreground">
              Application ID: <span className="font-mono">{applicationId}</span>
            </p>

            <div className="mb-6 text-sm text-muted-foreground">
              Confirmation sent to: <strong>{email}</strong>
            </div>

            <div className="space-y-3 mb-8">
              {nextSteps.map((step, index) => (
                <div key={index} className="flex items-center justify-center gap-2">
                  <step.icon className="w-4 h-4 text-primary" />
                  <span>{step.text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center">
              <Link to="/">
                <CustomButton>Return Home</CustomButton>
              </Link>
              <CustomButton variant="outline" onClick={onReset}>
                Submit Another
              </CustomButton>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  );
}

/* ------------------------ Main Apply ------------------------ */

const Apply = () => {
  const handleSubmit = async (
    data: ProjectApplicationData
  ): Promise<string> => {
    const appId = generateApplicationId();

    const applicationData = {
      id: appId,
      ...data,
      submittedAt: new Date().toISOString(),
    };

    localStorage.setItem(`application:${appId}`, JSON.stringify(applicationData));

    await new Promise((resolve) => setTimeout(resolve, 1500));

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

  useEffect(() => {
    if (isSubmitted) return;

    requestAnimationFrame(() => {
      const el = formTopRef.current;
      if (!el) return;

      const header = document.querySelector('header');
      const headerHeight = header ? header.clientHeight : 0;

      const top =
        el.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        16;

      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  }, [currentStep, isSubmitted]);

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
        description="Apply for a custom web development project."
      />

      <Section spacing="lg" className="pt-28 pb-12">
        <Container size="medium">
          <div ref={formTopRef} />
          <FormContainer>
            <ProgressIndicator
              steps={steps}
              currentStep={currentStep}
              onStepClick={goToStep}
            />

            <div className="py-6 min-h-[350px]">
              <StepContent
                step={currentStep}
                formData={formData}
                errors={errors}
                updateField={updateField}
              />
            </div>

            <FormNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              onBack={prevStep}
              onNext={nextStep}
              isLoading={isLoading}
            />
          </FormContainer>
        </Container>
      </Section>
    </Layout>
  );
};

export default Apply;