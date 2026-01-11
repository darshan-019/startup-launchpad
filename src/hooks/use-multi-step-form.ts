import { useState, useCallback, useEffect } from 'react';
import type { ZodSchema } from 'zod';
import type { FormStep, ProjectApplicationData } from '@/types';

const STORAGE_KEY = 'project_application_draft';

export const formSteps: FormStep[] = [
  {
    id: 1,
    title: 'Basic Info',
    description: 'Your contact details',
  },
  {
    id: 2,
    title: 'Project Type',
    description: 'What are you building?',
  },
  {
    id: 3,
    title: 'Requirements',
    description: 'Features needed',
  },
  {
    id: 4,
    title: 'Budget',
    description: 'Timeline and investment',
  },
  {
    id: 5,
    title: 'Details',
    description: 'Final information',
  },
];

const defaultFormData: Partial<ProjectApplicationData> = {
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  projectScope: '',
  description: '',
  features: [],
  budget: '',
  timeline: '',
  startDate: '',
  referenceUrl: '',
  competitors: '',
  howDidYouHear: '',
  additionalNotes: '',
};

interface UseMultiStepFormOptions {
  stepSchemas: ZodSchema[];
  onSubmit: (data: ProjectApplicationData) => Promise<string>;
  persistToStorage?: boolean;
}

interface UseMultiStepFormReturn {
  currentStep: number;
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  isLoading: boolean;
  isSubmitted: boolean;
  applicationId: string | null;
  steps: FormStep[];
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
  updateFields: (fields: Partial<ProjectApplicationData>) => void;
  nextStep: () => Promise<void>;
  prevStep: () => void;
  goToStep: (step: number) => void;
  resetForm: () => void;
  validateCurrentStep: () => boolean;
}

export function useMultiStepForm({
  stepSchemas,
  onSubmit,
  persistToStorage = true,
}: UseMultiStepFormOptions): UseMultiStepFormReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<ProjectApplicationData>>(defaultFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    if (persistToStorage) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setFormData((prev) => ({ ...prev, ...parsed.formData }));
          if (parsed.currentStep !== undefined) {
            setCurrentStep(parsed.currentStep);
          }
        }
      } catch (e) {
        console.warn('Failed to load form draft:', e);
      }
    }
  }, [persistToStorage]);

  // Save to localStorage on change
  useEffect(() => {
    if (persistToStorage && !isSubmitted) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ formData, currentStep })
        );
      } catch (e) {
        console.warn('Failed to save form draft:', e);
      }
    }
  }, [formData, currentStep, persistToStorage, isSubmitted]);

  // Clear storage after successful submission
  const clearStorage = useCallback(() => {
    if (persistToStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [persistToStorage]);

  // Update a single field
  const updateField = useCallback(<K extends keyof ProjectApplicationData>(
    field: K,
    value: ProjectApplicationData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  }, []);

  // Update multiple fields
  const updateFields = useCallback((fields: Partial<ProjectApplicationData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
    // Clear errors for updated fields
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(fields).forEach((key) => {
        delete newErrors[key];
      });
      return newErrors;
    });
  }, []);

  // Validate current step
  const validateCurrentStep = useCallback(() => {
    const schema = stepSchemas[currentStep];
    if (!schema) return true;

    const result = schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const path = err.path.join('.');
        fieldErrors[path] = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  }, [currentStep, formData, stepSchemas]);

  // Go to next step
  const nextStep = useCallback(async () => {
    if (!validateCurrentStep()) return;

    if (currentStep === stepSchemas.length - 1) {
      // Last step - submit
      setIsLoading(true);
      try {
        const id = await onSubmit(formData as ProjectApplicationData);
        setApplicationId(id);
        setIsSubmitted(true);
        clearStorage();
      } catch (e) {
        console.error('Form submission failed:', e);
        setErrors({ form: 'Something went wrong. Please try again.' });
      } finally {
        setIsLoading(false);
      }
    } else {
      setCurrentStep((prev) => Math.min(prev + 1, stepSchemas.length - 1));
    }
  }, [currentStep, stepSchemas.length, validateCurrentStep, onSubmit, formData, clearStorage]);

  // Go to previous step
  const prevStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  // Jump to specific step (only if step is completed)
  const goToStep = useCallback((step: number) => {
    if (step < currentStep && step >= 0) {
      setCurrentStep(step);
    }
  }, [currentStep]);

  // Reset the form
  const resetForm = useCallback(() => {
    setFormData(defaultFormData);
    setCurrentStep(0);
    setErrors({});
    setIsSubmitted(false);
    setApplicationId(null);
    clearStorage();
  }, [clearStorage]);

  return {
    // State
    currentStep,
    formData,
    errors,
    isLoading,
    isSubmitted,
    applicationId,
    steps: formSteps,
    totalSteps: formSteps.length,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === formSteps.length - 1,
    
    // Actions
    updateField,
    updateFields,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
    validateCurrentStep,
  };
}
