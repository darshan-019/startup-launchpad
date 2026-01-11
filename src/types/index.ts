// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ProjectApplicationData {
  // Step 1: Basic Info
  name: string;
  email: string;
  phone?: string;
  company: string;
  // Step 2: Project Type
  projectType: string;
  projectScope: string;
  hasExistingWebsite?: boolean;
  existingWebsiteUrl?: string;
  // Step 3: Requirements
  features: string[];
  designPreference: string;
  referenceUrls?: string;
  // Step 4: Budget & Timeline
  budget: string;
  timeline: string;
  startDate: string;
  // Step 5: Additional
  description: string;
  goals?: string;
  challenges?: string;
  howDidYouHear?: string;
}

export interface NewsletterFormData {
  email: string;
}

// Multi-step form types
export interface FormStep {
  id: number;
  title: string;
  description: string;
}

export type FormStepStatus = 'pending' | 'current' | 'completed';

// Navigation Types
export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

// Component Props
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
