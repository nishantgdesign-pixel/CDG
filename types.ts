export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  iconName: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  hours: string[];
  mapUrl: string;
  features: string[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  location: string;
  rating: number;
}