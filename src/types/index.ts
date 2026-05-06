export type NavItem = {
  label: string;
  href: string;
};

export type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight?: boolean;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Stat = {
  value: string;
  label: string;
  description?: string;
};

export type LogoItem = {
  name: string;
};
