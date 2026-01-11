import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FormStep, FormStepStatus } from '@/types';

interface ProgressIndicatorProps {
  steps: FormStep[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  className?: string;
}

function getStepStatus(stepIndex: number, currentStep: number): FormStepStatus {
  if (stepIndex < currentStep) return 'completed';
  if (stepIndex === currentStep) return 'current';
  return 'pending';
}

export function ProgressIndicator({
  steps,
  currentStep,
  onStepClick,
  className,
}: ProgressIndicatorProps) {
  const progressPercentage = ((currentStep) / (steps.length - 1)) * 100;

  return (
    <div className={cn('w-full', className)}>
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="font-medium text-primary">
            {Math.round(progressPercentage)}% Complete
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Step indicators - Desktop */}
      <div className="hidden md:flex items-center justify-between">
        {steps.map((step, index) => {
          const status = getStepStatus(index, currentStep);
          const isClickable = index < currentStep;

          return (
            <div key={step.id} className="flex items-center flex-1 last:flex-initial">
              {/* Step circle with label */}
              <button
                type="button"
                onClick={() => isClickable && onStepClick?.(index)}
                disabled={!isClickable}
                className={cn(
                  'flex flex-col items-center gap-2 group transition-all duration-200',
                  isClickable && 'cursor-pointer hover:scale-105',
                  !isClickable && 'cursor-default'
                )}
                aria-current={status === 'current' ? 'step' : undefined}
                aria-label={`Step ${index + 1}: ${step.title}${status === 'completed' ? ' (completed)' : ''}`}
              >
                {/* Circle */}
                <div
                  className={cn(
                    'relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                    status === 'completed' && 'bg-accent text-accent-foreground',
                    status === 'current' && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
                    status === 'pending' && 'bg-muted text-muted-foreground'
                  )}
                >
                  {status === 'completed' ? (
                    <Check className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                {/* Label */}
                <span
                  className={cn(
                    'text-xs font-medium text-center max-w-[100px] transition-colors',
                    status === 'current' && 'text-foreground',
                    status === 'completed' && 'text-accent',
                    status === 'pending' && 'text-muted-foreground'
                  )}
                >
                  {step.title}
                </span>
              </button>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={cn(
                      'h-0.5 w-full transition-colors duration-300',
                      index < currentStep ? 'bg-accent' : 'bg-muted'
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step indicators - Mobile (dots) */}
      <div className="flex md:hidden items-center justify-center gap-3">
        {steps.map((step, index) => {
          const status = getStepStatus(index, currentStep);
          const isClickable = index < currentStep;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => isClickable && onStepClick?.(index)}
              disabled={!isClickable}
              className={cn(
                'relative transition-all duration-300',
                isClickable && 'cursor-pointer'
              )}
              aria-current={status === 'current' ? 'step' : undefined}
              aria-label={`Step ${index + 1}: ${step.title}${status === 'completed' ? ' (completed)' : ''}`}
            >
              <div
                className={cn(
                  'w-3 h-3 rounded-full transition-all duration-300',
                  status === 'completed' && 'bg-accent w-4 h-4',
                  status === 'current' && 'bg-primary w-4 h-4 ring-4 ring-primary/20',
                  status === 'pending' && 'bg-muted'
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Current step info - Mobile */}
      <div className="md:hidden mt-4 text-center">
        <p className="font-semibold text-foreground">{steps[currentStep]?.title}</p>
        <p className="text-sm text-muted-foreground">{steps[currentStep]?.description}</p>
      </div>
    </div>
  );
}
