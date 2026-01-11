import { User, Mail, Phone, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { ProjectApplicationData } from '@/types';

interface Step1Props {
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}

export function Step1BasicInfo({ formData, errors, updateField }: Step1Props) {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Tell us about yourself
        </h2>
        <p className="text-muted-foreground">
          We'll use this information to contact you about your project.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            value={formData.name || ''}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="John Doe"
            className={cn(
              'transition-colors',
              errors.name && 'border-destructive focus-visible:ring-destructive'
            )}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-destructive text-sm" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-muted-foreground" />
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email || ''}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="john@company.com"
            className={cn(
              'transition-colors',
              errors.email && 'border-destructive focus-visible:ring-destructive'
            )}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-destructive text-sm" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-2">
          <Label htmlFor="company" className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground" />
            Company Name <span className="text-muted-foreground text-xs">(optional)</span>
          </Label>
          <Input
            id="company"
            type="text"
            value={formData.company || ''}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Your Company"
            className={cn(
              'transition-colors',
              errors.company && 'border-destructive focus-visible:ring-destructive'
            )}
          />
          {errors.company && (
            <p className="text-destructive text-sm" role="alert">
              {errors.company}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-muted-foreground" />
            Phone Number <span className="text-muted-foreground text-xs">(optional)</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+1 (555) 000-0000"
            className={cn(
              'transition-colors',
              errors.phone && 'border-destructive focus-visible:ring-destructive'
            )}
          />
          {errors.phone && (
            <p className="text-destructive text-sm" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
