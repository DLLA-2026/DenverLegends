import { Crown, Heart, Rocket, HandHeart, Gem, Utensils, Beer, Coffee, Cake, ShoppingBag, Dumbbell, Sparkles, Home, PawPrint, Baby, Palette, Leaf, Sun, Briefcase } from "lucide-react";

export const BUSINESS_CATEGORIES = [
  { id: 'restaurant', name: 'Restaurant', icon: Utensils, color: 'bg-category-restaurant' },
  { id: 'bar_brewery', name: 'Bar/Brewery', icon: Beer, color: 'bg-category-bar' },
  { id: 'coffee_shop', name: 'Coffee Shop', icon: Coffee, color: 'bg-category-coffee' },
  { id: 'bakery', name: 'Bakery/Sweet Spot', icon: Cake, color: 'bg-category-bakery' },
  { id: 'retail', name: 'Retail/Local Maker', icon: ShoppingBag, color: 'bg-category-retail' },
  { id: 'wellness', name: 'Wellness/Fitness Studio', icon: Dumbbell, color: 'bg-category-wellness' },
  { id: 'beauty', name: 'Beauty/Spa Experience', icon: Sparkles, color: 'bg-category-beauty' },
  { id: 'home_services', name: 'Home Services Pro', icon: Home, color: 'bg-category-home' },
  { id: 'pet_services', name: 'Pet Services', icon: PawPrint, color: 'bg-category-pet' },
  { id: 'family', name: 'Family Destination', icon: Baby, color: 'bg-category-family' },
  { id: 'arts', name: 'Arts/Entertainment Venue', icon: Palette, color: 'bg-category-arts' },
  { id: 'cannabis', name: 'Cannabis Dispensary', icon: Leaf, color: 'bg-category-cannabis' },
  { id: 'patio', name: 'Patio/Outdoor Experience', icon: Sun, color: 'bg-category-patio' },
  { id: 'professional', name: 'Professional Services', icon: Briefcase, color: 'bg-category-professional' }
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
