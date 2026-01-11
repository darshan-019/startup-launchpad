import { Link2, Users, MessageSquare, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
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

interface Step5Props {
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}

const referralSources = [
  { value: 'google', label: 'Google Search' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'referral', label: 'Referral from friend/colleague' },
  { value: 'previous-client', label: 'Previous client' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'other', label: 'Other' },
];

export function Step5Details({ formData, errors, updateField }: Step5Props) {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Additional details
        </h2>
        <p className="text-muted-foreground">
          Share any additional information that will help us understand your vision.
        </p>
      </div>

      {/* Reference Website */}
      <div className="space-y-2">
        <Label htmlFor="referenceUrl" className="flex items-center gap-2">
          <Link2 className="w-4 h-4 text-muted-foreground" />
          Reference Website <span className="text-muted-foreground text-xs">(optional)</span>
        </Label>
        <Input
          id="referenceUrl"
          type="url"
          value={formData.referenceUrl || ''}
          onChange={(e) => updateField('referenceUrl', e.target.value)}
          placeholder="https://example.com"
          className={cn(
            'transition-colors',
            errors.referenceUrl && 'border-destructive focus-visible:ring-destructive'
          )}
        />
        {errors.referenceUrl ? (
          <p className="text-destructive text-sm" role="alert">
            {errors.referenceUrl}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Share a website you like for design inspiration
          </p>
        )}
      </div>

      {/* Competitors */}
      <div className="space-y-2">
        <Label htmlFor="competitors" className="flex items-center gap-2">
          <Users className="w-4 h-4 text-muted-foreground" />
          Competitors/Similar Sites <span className="text-muted-foreground text-xs">(optional)</span>
        </Label>
        <Textarea
          id="competitors"
          value={formData.competitors || ''}
          onChange={(e) => updateField('competitors', e.target.value)}
          placeholder="List competitor websites or similar projects..."
          rows={3}
          className={cn(
            'resize-none transition-colors',
            errors.competitors && 'border-destructive focus-visible:ring-destructive'
          )}
        />
        {errors.competitors && (
          <p className="text-destructive text-sm" role="alert">
            {errors.competitors}
          </p>
        )}
      </div>

      {/* How did you hear about us */}
      <div className="space-y-2">
        <Label htmlFor="howDidYouHear" className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-muted-foreground" />
          How did you hear about us? <span className="text-muted-foreground text-xs">(optional)</span>
        </Label>
        <Select
          value={formData.howDidYouHear || ''}
          onValueChange={(value) => updateField('howDidYouHear', value)}
        >
          <SelectTrigger id="howDidYouHear" className="w-full">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {referralSources.map((source) => (
              <SelectItem key={source.value} value={source.value}>
                {source.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="additionalNotes" className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          Additional Notes <span className="text-muted-foreground text-xs">(optional)</span>
        </Label>
        <Textarea
          id="additionalNotes"
          value={formData.additionalNotes || ''}
          onChange={(e) => updateField('additionalNotes', e.target.value)}
          placeholder="Any other details, questions, or special requirements..."
          rows={4}
          className={cn(
            'resize-none transition-colors',
            errors.additionalNotes && 'border-destructive focus-visible:ring-destructive'
          )}
        />
        {errors.additionalNotes && (
          <p className="text-destructive text-sm" role="alert">
            {errors.additionalNotes}
          </p>
        )}
      </div>

      {/* Form-level error display */}
      {errors.form && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-destructive text-sm font-medium">{errors.form}</p>
        </div>
      )}

      {/* Final note */}
      <div className="pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          You're almost done! Click "Submit Application" to send your project request.
        </p>
      </div>
    </div>
  );
}
