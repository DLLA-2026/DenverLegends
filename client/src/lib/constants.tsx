import { Crown, Heart, Rocket, HandHeart, Gem, Utensils, Beer, Coffee, Cake, ShoppingBag, Dumbbell, Sparkles, Home, PawPrint, Baby, Palette, Leaf, Sun, Briefcase } from "lucide-react";

export const BUSINESS_CATEGORIES = [
  { id: 'arts_entertainment', name: 'Arts & Entertainment', icon: Palette, color: 'bg-category-arts' },
  { id: 'business_innovation', name: 'Business & Innovation', icon: Briefcase, color: 'bg-category-business' },
  { id: 'family_community', name: 'Family & Community', icon: Baby, color: 'bg-category-family' },
  { id: 'food_drink', name: 'Food & Drink', icon: Utensils, color: 'bg-category-food' },
  { id: 'home_professional_services', name: 'Home & Professional Services', icon: Home, color: 'bg-category-home' },
  { id: 'health_beauty', name: 'Health & Beauty', icon: Sparkles, color: 'bg-category-beauty' },
  { id: 'local_retail_shopping', name: 'Local Retail & Shopping', icon: ShoppingBag, color: 'bg-category-retail' },
  { id: 'outdoor_lifestyle', name: 'Outdoor & Lifestyle', icon: Sun, color: 'bg-category-outdoor' }
];

export const SPECIAL_AWARDS = [
  { id: 'hidden_gem', name: 'Hidden Gem Award', description: 'For the best-kept secrets', icon: Gem },
  { id: 'legacy_legend', name: 'Legacy Legend Award', description: '15+ years of excellence', icon: Crown },
  { id: 'rising_star', name: 'Rising Star Award', description: 'Under 2 years old', icon: Rocket },
  { id: 'community_champion', name: 'Community Champion Award', description: 'Giving back to Denver', icon: HandHeart }
];

export const SPONSOR_TIERS = [
  { id: 'founding_partner', name: 'Founding Partner', price: 25000 },
  { id: 'presenting_sponsor', name: 'Presenting Sponsor', price: 10000 },
  { id: 'category_sponsor', name: 'Category Sponsor', price: 5000 },
  { id: 'neighborhood_builder', name: 'Neighborhood Builder', price: 5000 },
  { id: 'community_connector', name: 'Community Connector', price: 2500 }
];

export const DENVER_NEIGHBORHOODS = [
  'Capitol Hill', 'RiNo', 'LoDo', 'Cherry Creek', 'Highland', 'Five Points',
  'Washington Park', 'Stapleton', 'Platt Park', 'Colfax', 'Glendale',
  'Lakewood', 'Westminster', 'Thornton', 'Arvada', 'Golden'
];

export function getCategoryById(id: string) {
  return BUSINESS_CATEGORIES.find(cat => cat.id === id);
}

export function getSpecialAwardById(id: string) {
  return SPECIAL_AWARDS.find(award => award.id === id);
}
