import { Project, Review } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "The Cobham Renovation",
    description: "Full garden renovation with new Indian sandstone patio, sleeper beds and mature planting scheme.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
  {
    id: 2,
    title: "Esher Tree Management",
    description: "Crown reduction and shaping of multiple mature trees plus hedge management for a large residential property.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Catherine L.",
    location: "Cobham",
    text: "Stephen and his team did an excellent job removing a large oak that was threatening our property. Clean, professional, and reasonably priced. Would highly recommend.",
    rating: 5
  },
  {
    id: 2,
    name: "Mark R.",
    location: "Esher",
    text: "We use Woods for regular garden maintenance and the garden has never looked better. Reliable, thorough and always leave the place spotless.",
    rating: 5
  },
  {
    id: 3,
    name: "Diana K.",
    location: "Weybridge",
    text: "Brilliant landscaping work transforming our tired back garden into a modern patio area with beautiful planting. Professional from start to finish.",
    rating: 5
  },
];
