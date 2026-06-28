export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  year: string;
  client: string;
  image: string;
  gallery: string[];
  description: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  social: {
    linkedin: string;
    instagram: string;
    twitter: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}
