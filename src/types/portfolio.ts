export interface Project {
  id: string;
  title: string;
  clientName: string;
  subtitle: string;
  category: 'web-desktop' | 'mobile' | 'hospitality' | 'ecommerce';
  categoryLabel: string;
  tagline: string;
  overview: string;
  image: string;
  featured: boolean;
  keyFeatures: {
    title: string;
    description: string;
  }[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    mobile?: string[];
    desktop?: string[];
    database?: string[];
    utilities?: string[];
  };
  deliverables: string[];
  clientOutcome: string;
  liveUrl?: string;
}

export interface FreelanceService {
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface ClientInquiryData {
  name: string;
  email: string;
  businessName: string;
  serviceType: string;
  budgetRange: string;
  message: string;
}
