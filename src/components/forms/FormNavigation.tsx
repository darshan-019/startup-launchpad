import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';
import { cn } from '@/lib/utils';

interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  isLoading?: boolean;
  isNextDisabled?: boolean;
  className?: string;
}

export function FormNavigation({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  isLoading = false,
  isNextDisabled = false,
  className,
}: FormNavigationProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className={cn('flex justify-between items-center pt-8 border-t border-border', className)}>
      {/* Back button */}
      <CustomButton
        type="button"
        variant="outline"
        onClick={onBack}
        disabled={isFirstStep || isLoading}
        leftIcon={<ArrowLeft className="w-4 h-4" />}
        className={cn(
          'transition-opacity duration-200',
          isFirstStep && 'opacity-0 pointer-events-none'
        )}
      >
        Back
      </CustomButton>

      {/* Next/Submit button */}
      <CustomButton
        type="button"
        variant="primary"
        onClick={onNext}
        isLoading={isLoading}
        disabled={isNextDisabled || isLoading}
        rightIcon={
          isLastStep ? (
            <Send className="w-4 h-4" />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )
        }
      >
        {isLastStep ? 'Submit Application' : 'Continue'}
      </CustomButton>
    </div>
  );
}
