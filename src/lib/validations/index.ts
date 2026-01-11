import { z } from 'zod';

// Step 1: Basic Information
export const step1Schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().optional().refine((val) => !val || /^[\d\s\-+()]+$/.test(val), {
    message: 'Please enter a valid phone number',
  }),
  company: z.string().trim().min(2, 'Company name must be at least 2 characters').max(100, 'Company name must be less than 100 characters'),
});

// Step 2: Project Type & Scope
export const step2Schema = z.object({
  projectType: z.string().min(1, 'Please select a project type'),
  projectScope: z.string().min(1, 'Please select a project scope'),
  hasExistingWebsite: z.boolean().optional(),
  existingWebsiteUrl: z.string().trim().url('Please enter a valid URL').optional().or(z.literal('')),
});

// Step 3: Requirements & Features
export const step3Schema = z.object({
  features: z.array(z.string()).min(1, 'Please select at least one feature'),
  designPreference: z.string().min(1, 'Please select a design preference'),
  referenceUrls: z.string().trim().max(500, 'Reference URLs must be less than 500 characters').optional(),
});

// Step 4: Budget & Timeline
export const step4Schema = z.object({
  budget: z.string().min(1, 'Please select a budget range'),
  timeline: z.string().min(1, 'Please select a timeline'),
  startDate: z.string().min(1, 'Please select a start date preference'),
});

// Step 5: Additional Details
export const step5Schema = z.object({
  description: z.string().trim().min(20, 'Please provide more details (at least 20 characters)').max(2000, 'Description must be less than 2000 characters'),
  goals: z.string().trim().max(1000, 'Goals must be less than 1000 characters').optional(),
  challenges: z.string().trim().max(1000, 'Challenges must be less than 1000 characters').optional(),
  howDidYouHear: z.string().optional(),
});

// Complete form schema
export const projectApplicationSchema = z.object({
  // Step 1
  name: step1Schema.shape.name,
  email: step1Schema.shape.email,
  phone: step1Schema.shape.phone,
  company: step1Schema.shape.company,
  // Step 2
  projectType: step2Schema.shape.projectType,
  projectScope: step2Schema.shape.projectScope,
  hasExistingWebsite: step2Schema.shape.hasExistingWebsite,
  existingWebsiteUrl: step2Schema.shape.existingWebsiteUrl,
  // Step 3
  features: step3Schema.shape.features,
  designPreference: step3Schema.shape.designPreference,
  referenceUrls: step3Schema.shape.referenceUrls,
  // Step 4
  budget: step4Schema.shape.budget,
  timeline: step4Schema.shape.timeline,
  startDate: step4Schema.shape.startDate,
  // Step 5
  description: step5Schema.shape.description,
  goals: step5Schema.shape.goals,
  challenges: step5Schema.shape.challenges,
  howDidYouHear: step5Schema.shape.howDidYouHear,
});

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
  company: z.string().trim().optional(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000, 'Message must be less than 1000 characters'),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
});

// Type exports
export type Step1Values = z.infer<typeof step1Schema>;
export type Step2Values = z.infer<typeof step2Schema>;
export type Step3Values = z.infer<typeof step3Schema>;
export type Step4Values = z.infer<typeof step4Schema>;
export type Step5Values = z.infer<typeof step5Schema>;
export type ProjectApplicationValues = z.infer<typeof projectApplicationSchema>;
export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;

// Step schemas array for validation
export const stepSchemas = [step1Schema, step2Schema, step3Schema, step4Schema, step5Schema];
