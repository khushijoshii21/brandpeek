// API Service for BrandPeek
// Using a mock API service that simulates real API calls
// In production, this would connect to a real backend API

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const MOCK_DELAY = 1000; // Simulate network delay

// Mock brand data - In production, this would come from a real API
const MOCK_BRANDS = [
  {
    id: 1,
    name: 'Nike',
    logo: '✓',
    description: 'Just Do It - Innovation in sportswear and athletic gear',
    category: 'Sportswear',
    founded: '1964',
    location: 'Beaverton, Oregon',
    website: 'nike.com',
    tagline: 'Just Do It',
    about: 'A global leader in athletic footwear, apparel, and equipment. Nike inspires athletes worldwide with innovative products and powerful storytelling.',
    followers: '2.5M',
    posts: '12.3K'
  },
  {
    id: 2,
    name: 'Apple',
    logo: '🍎',
    description: 'Think Different - Revolutionary technology products',
    category: 'Technology',
    founded: '1976',
    location: 'Cupertino, California',
    website: 'apple.com',
    tagline: 'Think Different',
    about: 'Revolutionary technology company known for innovative products that have transformed how we communicate, work, and live.',
    followers: '15.8M',
    posts: '8.9K'
  },
  {
    id: 3,
    name: 'Tesla',
    logo: '⚡',
    description: 'Accelerating sustainable energy transition',
    category: 'Automotive',
    founded: '2003',
    location: 'Austin, Texas',
    website: 'tesla.com',
    tagline: 'Accelerating the World\'s Transition to Sustainable Energy',
    about: 'Leading electric vehicle manufacturer and clean energy company, pushing the boundaries of sustainable transportation.',
    followers: '9.2M',
    posts: '5.4K'
  },
  {
    id: 4,
    name: 'Starbucks',
    logo: '☕',
    description: 'Inspiring and nurturing the human spirit',
    category: 'Food & Beverage',
    founded: '1971',
    location: 'Seattle, Washington',
    website: 'starbucks.com',
    tagline: 'To inspire and nurture the human spirit',
    about: 'The world\'s largest coffeehouse chain, creating a third place between home and work for millions of customers daily.',
    followers: '18.5M',
    posts: '15.2K'
  },
  {
    id: 5,
    name: 'Spotify',
    logo: '🎵',
    description: 'Music for everyone - Discover your next favorite song',
    category: 'Entertainment',
    founded: '2006',
    location: 'Stockholm, Sweden',
    website: 'spotify.com',
    tagline: 'Music for everyone',
    about: 'Leading music streaming platform that has revolutionized how people discover and listen to music worldwide.',
    followers: '22.1M',
    posts: '9.8K'
  },
  {
    id: 6,
    name: 'Airbnb',
    logo: '🏠',
    description: 'Belong anywhere - Unique stays and experiences',
    category: 'Travel & Hospitality',
    founded: '2008',
    location: 'San Francisco, California',
    website: 'airbnb.com',
    tagline: 'Belong anywhere',
    about: 'Online marketplace connecting travelers with unique accommodations and experiences around the world.',
    followers: '14.3M',
    posts: '11.7K'
  },
  {
    id: 7,
    name: 'Patagonia',
    logo: '🏔️',
    description: 'Build the best product, cause no unnecessary harm',
    category: 'Outdoor Apparel',
    founded: '1973',
    location: 'Ventura, California',
    website: 'patagonia.com',
    tagline: 'Build the best product, cause no unnecessary harm',
    about: 'Outdoor clothing and gear company with a strong commitment to environmental activism and sustainability.',
    followers: '3.8M',
    posts: '2.1K'
  },
  {
    id: 8,
    name: 'Netflix',
    logo: '📺',
    description: 'See what\'s next - Award-winning original content',
    category: 'Entertainment',
    founded: '1997',
    location: 'Los Gatos, California',
    website: 'netflix.com',
    tagline: 'See what\'s next',
    about: 'World\'s leading streaming entertainment service, producing original content and offering vast library of shows and movies.',
    followers: '28.9M',
    posts: '6.5K'
  }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch list of brands
export const fetchBrands = async () => {
  try {
    await delay(MOCK_DELAY);
    
    // Simulate potential API failure (10% chance)
    if (Math.random() < 0.1) {
      throw new Error('Failed to fetch brands. Please try again.');
    }
    
    // Return first 8 brands
    return {
      success: true,
      data: MOCK_BRANDS.slice(0, 8)
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch brands'
    };
  }
};

// Fetch brand details by ID
export const fetchBrandDetails = async (id) => {
  try {
    await delay(MOCK_DELAY);
    
    // Simulate potential API failure (10% chance)
    if (Math.random() < 0.1) {
      throw new Error('Failed to fetch brand details. Please try again.');
    }
    
    const brand = MOCK_BRANDS.find(b => b.id === parseInt(id));
    
    if (!brand) {
      throw new Error('Brand not found');
    }
    
    return {
      success: true,
      data: brand
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch brand details'
    };
  }
};

