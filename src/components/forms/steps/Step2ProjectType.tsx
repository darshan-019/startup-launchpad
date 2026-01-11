import { useState } from 'react';
import { 
  Globe, 
  Layout, 
  ShoppingCart, 
  RefreshCw, 
  Smartphone, 
  MoreHorizontal,
  Check
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { ProjectApplicationData } from '@/types';

interface Step2Props {
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}

const projectTypes = [
  { id: 'new-website', label: 'New Website', icon: Globe, description: 'Start from scratch' },
  { id: 'web-application', label: 'Web Application', icon: Layout, description: 'Custom web app' },
  { id: 'e-commerce', label: 'E-commerce', icon: ShoppingCart, description: 'Online store' },
  { id: 'redesign', label: 'Redesign', icon: RefreshCw, description: 'Update existing site' },
  { id: 'mobile-app', label: 'Mobile App', icon: Smartphone, description: 'iOS/Android app' },
  { id: 'other', label: 'Other', icon: MoreHorizontal, description: 'Something else' },
];

const projectScopes = [
  { value: 'landing-page', label: 'Single landing page' },
  { value: 'multi-page-small', label: 'Multi-page website (5-10 pages)' },
  { value: 'multi-page-large', label: 'Large website (10+ pages)' },
  { value: 'web-app', label: 'Complex web application' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export function Step2ProjectType({ formData, errors, updateField }: Step2Props) {
  const descriptionLength = formData.description?.length || 0;
  const maxLength = 1000;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          What type of project is this?
        </h2>
        <p className="text-muted-foreground">
          Help us understand the scope of your project.
        </p>
      </div>

      {/* Project Type Cards */}
      <div className="space-y-3">
        <Label className="text-base">
          Project Type <span className="text-destructive">*</span>
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {projectTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = formData.projectType === type.id;
            
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => updateField('projectType', type.id)}
                className={cn(
                  'relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200',
                  'hover:border-primary/50 hover:bg-primary/5',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border bg-card'
                )}
                aria-pressed={isSelected}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center transition-colors',
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className={cn(
                    'font-medium text-sm',
                    isSelected ? 'text-primary' : 'text-foreground'
                  )}>
                    {type.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{type.description}</p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.projectType && (
          <p className="text-destructive text-sm" role="alert">
            {errors.projectType}
          </p>
        )}
      </div>

      {/* Project Scope */}
      <div className="space-y-2">
        <Label htmlFor="projectScope" className="text-base">
          Project Scope <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.projectScope || ''}
          onValueChange={(value) => updateField('projectScope', value)}
        >
          <SelectTrigger
            id="projectScope"
            className={cn(
              'w-full',
              errors.projectScope && 'border-destructive focus:ring-destructive'
            )}
          >
            <SelectValue placeholder="Select project scope" />
          </SelectTrigger>
          <SelectContent>
            {projectScopes.map((scope) => (
              <SelectItem key={scope.value} value={scope.value}>
                {scope.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.projectScope && (
          <p className="text-destructive text-sm" role="alert">
            {errors.projectScope}
          </p>
        )}
      </div>

      {/* Project Description */}
      <div className="space-y-2">
        <Label htmlFor="description" className="text-base">
          Project Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          value={formData.description || ''}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="Describe your project idea, goals, target audience, and any specific requirements..."
          rows={6}
          maxLength={maxLength}
          className={cn(
            'resize-none transition-colors',
            errors.description && 'border-destructive focus-visible:ring-destructive'
          )}
          aria-invalid={!!errors.description}
          aria-describedby="description-counter"
        />
        <div className="flex justify-between items-center">
          {errors.description ? (
            <p className="text-destructive text-sm" role="alert">
              {errors.description}
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">Minimum 50 characters</p>
          )}
          <p
            id="description-counter"
            className={cn(
              'text-sm',
              descriptionLength >= maxLength ? 'text-destructive' : 'text-muted-foreground'
            )}
          >
            {descriptionLength}/{maxLength}
          </p>
        </div>
      </div>
    </div>
  );
}
