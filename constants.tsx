import { Service, Location, Doctor, Testimonial } from './types';
import { ShieldCheck, Smile, Zap, Activity, Heart, Users } from 'lucide-react';

export const LOCATIONS: Location[] = [
  {
    id: 'glendale',
    name: 'Glendale Office',
    address: '609 S. Glendale Ave.',
    city: 'Glendale',
    zip: '91205',
    phone: '(818) 543-3222',
    hours: ['Mon-Fri: 9am - 6pm', 'Sat: By Appt', 'Sun: Closed'],
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.464223456789!2d-118.25!3d34.14!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA4JzI0LjAiTiAxMTjCsDE1JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus',
    features: ['Cosmetic Dentistry', 'Implants', 'Emergency Care']
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles Office',
    address: '4701 Eagle Rock Blvd.',
    city: 'Los Angeles',
    zip: '90041',
    phone: '(323) 255-5550',
    hours: ['Mon-Fri: 8am - 5pm', 'Sat: 9am - 2pm', 'Sun: Closed'],
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.464223456789!2d-118.22!3d34.13!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA3JzQ4LjAiTiAxMTjCsDEzJzEyLjAiVw!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus',
    features: ['Orthodontics', 'General Dentistry', 'Oral Surgery']
  },
  {
    id: 'north-hollywood',
    name: 'North Hollywood',
    address: '12460 Oxnard Street',
    city: 'North Hollywood',
    zip: '91606',
    phone: '(818) 763-9353',
    hours: ['Mon-Fri: 10am - 7pm', 'Sat: By Appt', 'Sun: Closed'],
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.464223456789!2d-118.40!3d34.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDEwJzQ4LjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus',
    features: ['Family Dentistry', 'Teeth Whitening', 'Sedation']
  },
  {
    id: 'upland',
    name: 'Upland Office',
    address: '930 W. Foothill Blvd, Suite D',
    city: 'Upland',
    zip: '91786',
    phone: '(909) 985-3500',
    hours: ['Mon-Fri: 9am - 6pm', 'Sat: Closed', 'Sun: Closed'],
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.464223456789!2d-117.66!3d34.10!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA2JzAwLjAiTiAxMTfCsDM5JzM2LjAiVw!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus',
    features: ['Implants', 'Veneers', 'Checkups']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    shortDescription: 'Transform your smile with veneers, whitening, and bonding.',
    fullDescription: 'Our cosmetic dentistry services are designed to enhance the aesthetics of your smile. Whether you want a brighter smile, straighter teeth, or a complete makeover, our expert team uses the latest technology to deliver stunning results.',
    benefits: ['Boost self-confidence', 'Look younger', 'Correct imperfections', 'Long-lasting results'],
    iconName: 'Smile'
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    shortDescription: 'Permanent solutions for missing teeth that look and feel natural.',
    fullDescription: 'Dental implants are the gold standard for replacing missing teeth. They provide a permanent, stable, and natural-looking solution that helps preserve jawbone density and restores full chewing function.',
    benefits: ['Permanent solution', 'Prevents bone loss', 'Natural look and feel', 'No dietary restrictions'],
    iconName: 'ShieldCheck'
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    shortDescription: 'Straighten your teeth with Invisalign® or traditional braces.',
    fullDescription: 'We offer comprehensive orthodontic treatments for children, teens, and adults. Choose from traditional braces for complex corrections or clear aligners like Invisalign for a discreet path to a straight smile.',
    benefits: ['Improved bite function', 'Easier cleaning', 'Aesthetically pleasing', 'Prevents jaw pain'],
    iconName: 'Activity'
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    shortDescription: 'Same-day appointments for toothaches, trauma, and urgent needs.',
    fullDescription: 'Dental emergencies can’t wait. We set aside time every day to treat urgent cases. Whether it is a severe toothache, a knocked-out tooth, or a broken crown, we are here to get you out of pain fast.',
    benefits: ['Immediate pain relief', 'Save natural teeth', 'Prevent infection spread', 'Peace of mind'],
    iconName: 'Zap'
  },
  {
    id: 'general',
    title: 'General Dentistry',
    shortDescription: 'Routine cleanings, exams, and preventative care for the whole family.',
    fullDescription: 'Preventative care is the foundation of a healthy smile. Our general dentistry services include comprehensive exams, professional cleanings, oral cancer screenings, and fluoride treatments to keep your teeth healthy for life.',
    benefits: ['Early detection', 'Prevent cavities', 'Gum health', 'Fresh breath'],
    iconName: 'Heart'
  },
  {
    id: 'sedation',
    title: 'Sedation Dentistry',
    shortDescription: 'Relaxing, anxiety-free dental experiences for nervous patients.',
    fullDescription: 'We understand that dental anxiety is real. Our sedation options ensure you remain calm and comfortable throughout your procedure. Wake up with your dental work done and little memory of the treatment.',
    benefits: ['Anxiety-free', 'Pain-free', 'Combine treatments', 'Relaxed state'],
    iconName: 'Users'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'sahabi',
    name: 'Dr. Kamran Sahabi',
    title: 'Founder & Cosmetic Dentist',
    bio: 'With over 20 years of experience, Dr. Sahabi is dedicated to providing high-quality dental care. He specializes in cosmetic transformations and implant dentistry.',
    specialties: ['Cosmetic Dentistry', 'Implantology', 'Full Mouth Reconstruction'],
    imageUrl: 'https://picsum.photos/300/300?random=1'
  },
  {
    id: 'smith',
    name: 'Dr. Sarah Smith',
    title: 'Orthodontist',
    bio: 'Dr. Smith is passionate about creating beautiful smiles for all ages. She is a certified Invisalign provider and stays current with the latest orthodontic techniques.',
    specialties: ['Orthodontics', 'Invisalign', 'Pediatric Dentistry'],
    imageUrl: 'https://picsum.photos/300/300?random=2'
  },
  {
    id: 'chen',
    name: 'Dr. Michael Chen',
    title: 'General Dentist',
    bio: 'Dr. Chen focuses on preventative care and patient education. His gentle approach puts even the most anxious patients at ease.',
    specialties: ['General Dentistry', 'Root Canals', 'Preventative Care'],
    imageUrl: 'https://picsum.photos/300/300?random=3'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: "I haven't been to the dentist in years due to fear. The team at the Glendale office made me feel so comfortable. I actually look forward to my visits now!",
    author: "Jennifer M.",
    location: "Glendale",
    rating: 5
  },
  {
    id: '2',
    text: "Dr. Sahabi did my veneers and they look incredible. Natural, white, and perfect. Highly recommend California Dental Group.",
    author: "Robert T.",
    location: "Los Angeles",
    rating: 5
  },
  {
    id: '3',
    text: "Great experience with my kids. The staff is patient and kind. Best family dentist we have found in the valley.",
    author: "Maria G.",
    location: "North Hollywood",
    rating: 5
  }
];

export const INSURANCE_PROVIDERS = [
  "Delta Dental", "MetLife", "Cigna", "Aetna", "Guardian", "United Healthcare", "Blue Cross Blue Shield", "Medi-Cal (Select Locations)"
];