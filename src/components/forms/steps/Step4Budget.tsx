import { useState } from 'react';
import { format } from 'date-fns';
import { CalendarIcon, IndianRupee, Clock, Calendar } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { ProjectApplicationData } from '@/types';

interface Step4Props {
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}

const budgetOptions = [
  { value: 'under-50k', label: 'Under ₹50,000', description: 'Small project' },
  { value: '50k-1.5l', label: '₹50,000 - ₹1,50,000', description: 'Standard website' },
  { value: '1.5l-3l', label: '₹1,50,000 - ₹3,00,000', description: 'Advanced website/app' },
  { value: '3l-8l', label: '₹3,00,000 - ₹8,00,000', description: 'Complex application' },
  { value: '8l-plus', label: '₹8,00,000+', description: 'Enterprise solution' },
  { value: 'help-needed', label: 'Need help determining', description: 'Let us advise you' },
];

const timelineOptions = [
  { value: 'asap', label: 'ASAP', description: 'Rush project (1-2 weeks)' },
  { value: '2-4-weeks', label: '2-4 weeks', description: 'Quick turnaround' },
  { value: '1-2-months', label: '1-2 months', description: 'Standard timeline' },
  { value: '2-3-months', label: '2-3 months', description: 'Comfortable pace' },
  { value: '3-plus-months', label: '3+ months', description: 'Long-term project' },
  { value: 'flexible', label: 'Flexible', description: 'No specific deadline' },
];

export function Step4Budget({ formData, errors, updateField }: Step4Props) {
  const [dateOpen, setDateOpen] = useState(false);
  const selectedDate = formData.startDate ? new Date(formData.startDate) : undefined;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Budget and timeline
        </h2>
        <p className="text-muted-foreground">
          Let us know your investment range and timeline expectations.
        </p>
      </div>

      {/* Budget Selection */}
      <div className="space-y-3">
        <Label className="text-base flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-muted-foreground" />
          Project Budget <span className="text-destructive">*</span>
        </Label>
        <div className="grid sm:grid-cols-2 gap-3">
          {budgetOptions.map((option) => {
            const isSelected = formData.budget === option.value;
            
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('budget', option.value)}
                className={cn(
                  'flex flex-col items-start p-4 rounded-xl border-2 transition-all duration-200 text-left',
                  'hover:border-primary/50 hover:bg-primary/5',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border bg-card'
                )}
                aria-pressed={isSelected}
              >
                <p className={cn(
                  'font-semibold',
                  isSelected ? 'text-primary' : 'text-foreground'
                )}>
                  {option.label}
                </p>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </button>
            );
          })}
        </div>
        {errors.budget && (
          <p className="text-destructive text-sm" role="alert">
            {errors.budget}
          </p>
        )}
      </div>

      {/* Timeline Selection */}
      <div className="space-y-3">
        <Label className="text-base flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          Desired Timeline <span className="text-destructive">*</span>
        </Label>
        <div className="grid sm:grid-cols-2 gap-3">
          {timelineOptions.map((option) => {
            const isSelected = formData.timeline === option.value;
            
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('timeline', option.value)}
                className={cn(
                  'flex flex-col items-start p-4 rounded-xl border-2 transition-all duration-200 text-left',
                  'hover:border-primary/50 hover:bg-primary/5',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border bg-card'
                )}
                aria-pressed={isSelected}
              >
                <p className={cn(
                  'font-semibold',
                  isSelected ? 'text-primary' : 'text-foreground'
                )}>
                  {option.label}
                </p>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </button>
            );
          })}
        </div>
        {errors.timeline && (
          <p className="text-destructive text-sm" role="alert">
            {errors.timeline}
          </p>
        )}
      </div>

      {/* Start Date Picker */}
      <div className="space-y-2">
        <Label className="text-base flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          Preferred Start Date <span className="text-muted-foreground text-xs">(optional)</span>
        </Label>
        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full sm:w-[280px] justify-start text-left font-normal',
                !selectedDate && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                updateField('startDate', date ? date.toISOString() : '');
                setDateOpen(false);
              }}
              disabled={(date) => date < new Date()}
              initialFocus
              className="p-3 pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
        <p className="text-sm text-muted-foreground">
          When would you like to start the project?
        </p>
      </div>
    </div>
  );
}
