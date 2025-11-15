export interface Branch {
  id: string;
  name: string;
  phone: string;
  region: string;
  address?: string;
  coordinates?: {
    x: number;
    y: number;
  };
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  expandedContent: string;
  iconType: 'steering' | 'luxury' | 'clipboard' | 'mountain' | 'document';
}

export interface ContactFormData {
  companyName: string;
  contactPerson: string;
  jobTitle: string;
  email: string;
  phone: string;
  serviceInterest: string;
  numberOfDrivers: string;
  message: string;
}
