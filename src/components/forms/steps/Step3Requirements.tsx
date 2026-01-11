import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { ProjectApplicationData } from '@/types';

interface Step3Props {
  formData: Partial<ProjectApplicationData>;
  errors: Record<string, string>;
  updateField: <K extends keyof ProjectApplicationData>(field: K, value: ProjectApplicationData[K]) => void;
}

const featureGroups = [
  {
    title: 'Core Features',
    features: [
      { id: 'custom-design', label: 'Custom Design' },
      { id: 'responsive', label: 'Responsive Layout (Mobile-friendly)' },
      { id: 'cms', label: 'Content Management System' },
      { id: 'blog', label: 'Blog/News Section' },
      { id: 'contact-forms', label: 'Contact Forms' },
    ],
  },
  {
    title: 'Advanced Features',
    features: [
      { id: 'auth', label: 'User Authentication & Login' },
      { id: 'admin-dashboard', label: 'Admin Dashboard' },
      { id: 'payments', label: 'Payment Integration (Stripe/PayPal)' },
      { id: 'api-integration', label: 'Third-party API Integration' },
      { id: 'search', label: 'Search Functionality' },
      { id: 'multi-language', label: 'Multi-language Support' },
    ],
  },
  {
    title: 'E-commerce Features',
    features: [
      { id: 'product-catalog', label: 'Product Catalog' },
      { id: 'shopping-cart', label: 'Shopping Cart' },
      { id: 'checkout', label: 'Checkout System' },
      { id: 'inventory', label: 'Inventory Management' },
      { id: 'order-tracking', label: 'Order Tracking' },
    ],
  },
  {
    title: 'Technical Requirements',
    features: [
      { id: 'seo', label: 'SEO Optimization' },
      { id: 'performance', label: 'Performance Optimization' },
      { id: 'security', label: 'Security Features' },
      { id: 'analytics', label: 'Analytics Integration' },
      { id: 'email-notifications', label: 'Email Notifications' },
      { id: 'database', label: 'Database Setup' },
    ],
  },
  {
    title: 'Hosting & Deployment',
    features: [
      { id: 'domain', label: 'Domain Registration' },
      { id: 'hosting', label: 'Hosting Setup' },
      { id: 'ssl', label: 'SSL Certificate' },
      { id: 'maintenance', label: 'Ongoing Maintenance' },
      { id: 'backup', label: 'Backup Solutions' },
    ],
  },
];

export function Step3Requirements({ formData, errors, updateField }: Step3Props) {
  const selectedFeatures = formData.features || [];

  const toggleFeature = (featureId: string) => {
    const newFeatures = selectedFeatures.includes(featureId)
      ? selectedFeatures.filter((f) => f !== featureId)
      : [...selectedFeatures, featureId];
    updateField('features', newFeatures);
  };

  const toggleGroup = (groupFeatures: string[], selectAll: boolean) => {
    if (selectAll) {
      const newFeatures = [...new Set([...selectedFeatures, ...groupFeatures])];
      updateField('features', newFeatures);
    } else {
      const newFeatures = selectedFeatures.filter((f) => !groupFeatures.includes(f));
      updateField('features', newFeatures);
    }
  };

  const isGroupFullySelected = (groupFeatures: string[]) =>
    groupFeatures.every((f) => selectedFeatures.includes(f));

  const isGroupPartiallySelected = (groupFeatures: string[]) =>
    groupFeatures.some((f) => selectedFeatures.includes(f)) && !isGroupFullySelected(groupFeatures);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          What features do you need?
        </h2>
        <p className="text-muted-foreground">
          Select all features you need for your project. You can always adjust later.
        </p>
      </div>

      {errors.features && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-destructive text-sm" role="alert">
            {errors.features}
          </p>
        </div>
      )}

      <div className="space-y-8">
        {featureGroups.map((group) => {
          const groupFeatureIds = group.features.map((f) => f.id);
          const isFullySelected = isGroupFullySelected(groupFeatureIds);
          const isPartiallySelected = isGroupPartiallySelected(groupFeatureIds);

          return (
            <div key={group.title} className="space-y-3">
              {/* Group Header with Select All */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">{group.title}</h3>
                <button
                  type="button"
                  onClick={() => toggleGroup(groupFeatureIds, !isFullySelected)}
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  {isFullySelected ? 'Deselect all' : 'Select all'}
                </button>
              </div>

              {/* Feature Grid */}
              <div className="grid sm:grid-cols-2 gap-2">
                {group.features.map((feature) => {
                  const isChecked = selectedFeatures.includes(feature.id);
                  
                  return (
                    <label
                      key={feature.id}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200',
                        'hover:border-primary/50 hover:bg-primary/5',
                        isChecked
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-card'
                      )}
                    >
                      <Checkbox
                        id={feature.id}
                        checked={isChecked}
                        onCheckedChange={() => toggleFeature(feature.id)}
                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <span className={cn(
                        'text-sm',
                        isChecked ? 'text-foreground font-medium' : 'text-muted-foreground'
                      )}>
                        {feature.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected count */}
      <div className="pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-primary">{selectedFeatures.length}</span> features selected
        </p>
      </div>
    </div>
  );
}
