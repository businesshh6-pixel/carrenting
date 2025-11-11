export type Car = {
    id: string;
    name: string;
    type: 'Sedan' | 'SUV' | 'Sports' | 'Electric';
    brand: 'Tesla' | 'BMW' | 'Mercedes' | 'Porsche' | 'Audi' | 'Lamborghini';
    pricePerDay: number;
    image: string;
};
  
export const cars: Car[] = [
    {
      id: 'car-1',
      name: 'Porsche 911 Turbo S',
      type: 'Sports',
      brand: 'Porsche',
      pricePerDay: 850,
      image: 'car-porsche-911',
    },
    {
      id: 'car-2',
      name: 'Lamborghini Huracan',
      type: 'Sports',
      brand: 'Lamborghini',
      pricePerDay: 1200,
      image: 'car-lambo-huracan',
    },
    {
      id: 'car-3',
      name: 'Tesla Model S Plaid',
      type: 'Electric',
      brand: 'Tesla',
      pricePerDay: 450,
      image: 'car-tesla-model-s',
    },
    {
      id: 'car-4',
      name: 'Mercedes-Benz G-Class',
      type: 'SUV',
      brand: 'Mercedes',
      pricePerDay: 700,
      image: 'car-mercedes-g-class',
    },
    {
      id: 'car-5',
      name: 'BMW M5 Competition',
      type: 'Sedan',
      brand: 'BMW',
      pricePerDay: 550,
      image: 'car-bmw-m5',
    },
    {
        id: 'car-6',
        name: 'Audi R8 Spyder',
        type: 'Sports',
        brand: 'Audi',
        pricePerDay: 950,
        image: 'car-audi-r8',
    },
    {
        id: 'car-7',
        name: 'Tesla Cybertruck',
        type: 'Electric',
        brand: 'Tesla',
        pricePerDay: 600,
        image: 'car-tesla-cybertruck',
    },
    {
        id: 'car-8',
        name: 'BMW X7',
        type: 'SUV',
        brand: 'BMW',
        pricePerDay: 480,
        image: 'car-bmw-x7',
    },
];

export type PricingPlan = {
    title: string;
    description: string;
    price: number;
    features: string[];
    isFeatured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
    {
        title: 'Basic',
        description: 'Perfect for short trips and city driving.',
        price: 150,
        features: ['Up to 100 miles/day', 'Standard Vehicle Selection', 'Basic Insurance Coverage'],
    },
    {
        title: 'Premium',
        description: 'The ideal choice for enthusiasts and long journeys.',
        price: 450,
        features: ['Up to 250 miles/day', 'Premium Vehicle Selection', 'Full Insurance Coverage', 'GPS Navigation Included'],
        isFeatured: true,
    },
    {
        title: 'Executive',
        description: 'The ultimate luxury experience.',
        price: 950,
        features: ['Unlimited miles', 'Exclusive & Supercar Selection', 'Premium Insurance & Concierge', 'Airport Pickup/Drop-off'],
    },
];

export type Testimonial = {
    id: string;
    quote: string;
    name: string;
    image: string;
};

export const testimonials: Testimonial[] = [
    {
        id: 'testimonial-1',
        quote: 'The best car rental experience I have ever had. The Porsche 911 was immaculate and the service was top-notch. Highly recommend DriveX!',
        name: 'Alex Johnson',
        image: 'testimonial-alex',
    },
    {
        id: 'testimonial-2',
        quote: 'Renting the Tesla was a breeze. The car was delivered to my hotel and the entire process was digital and seamless. Will definitely use again.',
        name: 'Samantha Carter',
        image: 'testimonial-samantha',
    },
    {
        id: 'testimonial-3',
        quote: 'An unforgettable weekend with the Lamborghini from DriveX. It was a head-turner everywhere I went. The staff were professional and helpful.',
        name: 'Michael Chen',
        image: 'testimonial-michael',
    },
    {
        id: 'testimonial-4',
        quote: 'The G-Wagon was perfect for our family trip. Spacious, luxurious, and handled beautifully. DriveX made our vacation special.',
        name: 'Emily Rodriguez',
        image: 'testimonial-emily',
    },
];
