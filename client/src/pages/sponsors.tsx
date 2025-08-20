import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { BUSINESS_CATEGORIES, SPONSOR_TIERS } from '@/lib/constants';
import { HandHeart, Crown, Star, Users, BarChart3, Mail, Calendar, Gift, Trophy, Megaphone, Camera, Building, MapPin } from 'lucide-react';
import { Link } from 'wouter';

interface Sponsor {
  id: string;
  name: string;
  tier: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  categorySponsorship: string | null;
  active: boolean;
}

export default function Sponsors() {
  const { data: sponsors } = useQuery<Sponsor[]>({
    queryKey: ['/api/sponsors'],
  });

  const sponsorsByTier = sponsors?.reduce((acc, sponsor) => {
    if (!acc[sponsor.tier]) acc[sponsor.tier] = [];
    acc[sponsor.tier].push(sponsor);
    return acc;
  }, {} as Record<string, Sponsor[]>) || {};

  const availableCategories = BUSINESS_CATEGORIES.filter(category => 
    !sponsors?.some(sponsor => sponsor.categorySponsorship === category.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <HandHeart className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
            Become a Champion of Denver Local Legends
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Align your brand with a community-powered movement supporting local business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
              Download Partner Deck
            </Button>
            <Button size="lg" variant="outline" className="border-legend-blue text-legend-blue hover:bg-legend-blue hover:text-white">
              Contact Us
            </Button>
          </div>
        </section>

        {/* Why Sponsor Section */}
        <section className="mb-16">
          <Card className="border-legend-emerald">
            <CardHeader>
              <CardTitle className="text-legend-blue text-center">
                Why Partner with the Denver Local Legends Awards?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Impact Metrics */}
                <div>
                  <h3 className="font-semibold text-legend-blue mb-4">Community Impact & Reach</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Expected Engaged Locals</span>
                      <span className="font-bold text-legend-emerald">20,000+</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span>Social Media Impressions</span>
                      <span className="font-bold text-legend-emerald">50,000+</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span>Email Subscribers</span>
                      <span className="font-bold text-legend-emerald">5,000+</span>
                    </div>
                    <Progress value={95} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span>Businesses Nominated</span>
                      <span className="font-bold text-legend-emerald">300+</span>
                    </div>
                    <Progress value={70} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span>Gala Attendees</span>
                      <span className="font-bold text-legend-emerald">150</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                </div>

                {/* Budget Transparency */}
                <div>
                  <h3 className="font-semibold text-legend-blue mb-4">Transparent Budget Allocation</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-legend-gold/10 rounded-lg">
                      <span className="flex items-center">
                        <Trophy className="w-4 h-4 mr-2" />
                        Premium Gala Experience
                      </span>
                      <span className="font-bold">30%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-legend-emerald/10 rounded-lg">
                      <span className="flex items-center">
                        <Megaphone className="w-4 h-4 mr-2" />
                        Marketing & Promotion
                      </span>
                      <span className="font-bold">30%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-legend-blue/10 rounded-lg">
                      <span className="flex items-center">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Contest Operations
                      </span>
                      <span className="font-bold">15%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-warm-coral/10 rounded-lg">
                      <span className="flex items-center">
                        <Gift className="w-4 h-4 mr-2" />
                        Partner Benefits
                      </span>
                      <span className="font-bold">10%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-legend-emerald/10 rounded-lg">
                      <span className="flex items-center">
                        <HandHeart className="w-4 h-4 mr-2" />
                        Small-Biz Grant Pool
                      </span>
                      <span className="font-bold">10%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                      <span>Contingency</span>
                      <span className="font-bold">5%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-legend-blue rounded-xl text-white text-center">
                <h3 className="font-semibold mb-2">Small-Biz Grant Pool Impact</h3>
                <p className="text-gray-200 mb-4">
                  10% of every partnership contributes directly to supporting Denver's local businesses through grants
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="font-bold text-legend-gold">$15,000+</div>
                    <div>Projected Grant Pool</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="font-bold text-legend-gold">5-10</div>
                    <div>Businesses Supported</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="font-bold text-legend-gold">100%</div>
                    <div>Transparent Impact</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Sponsorship Tiers */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-legend-blue text-center mb-12">
            Partnership Opportunities
          </h2>

          <div className="space-y-8">
            {/* Founding Partner */}
            <Card className="border-legend-blue shadow-xl">
              <CardHeader className="bg-legend-blue text-white">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Crown className="w-6 h-6 mr-2" />
                    Founding Partner
                  </span>
                  <span className="text-2xl font-bold">$50,000</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-legend-blue mb-3">Premium Benefits Include:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>"Denver Local Legends Awards presented by [Your Brand]"</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Logo on all marketing materials and campaigns</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Custom co-branded content opportunities</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Local Legends Report™ cover sponsor</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Speaking opportunity at Awards Showcase</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-legend-blue mb-3">Additional Perks:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span>First choice of category naming rights</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span>16 VIP event tickets</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span>Dedicated email campaigns to 5,000+ subscribers</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span>Social media co-branding throughout campaign</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span><strong>$5,000 Small-Biz Grant Pool contribution</strong></span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                        <span>Co-sign oversized grant checks at gala</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Button 
                    className="bg-legend-gold text-legend-blue hover:bg-yellow-400"
                    onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                  >
                    Become a Founding Partner
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Platinum Sponsor */}
            <Card className="border-gray-400 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-600 to-gray-700 text-white">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Crown className="w-6 h-6 mr-2" />
                    Platinum Partner
                  </span>
                  <span className="text-2xl font-bold">$25,000</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-legend-blue mb-3">Premium Benefits Include:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Prominent logo on all marketing materials</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Co-branded social media campaigns</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Featured content in Local Legends Report™</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Stage presence at Awards Showcase</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Premium website placement</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-legend-blue mb-3">Additional Perks:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span>Category naming rights available</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span>8 VIP event tickets</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span>3 dedicated email campaigns to subscribers</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span>Priority access to partnership opportunities</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span><strong>$2,500 Small-Biz Grant Pool contribution</strong></span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <span>Grant recipient announcement recognition</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Button 
                    className="bg-gray-600 text-white hover:bg-gray-700"
                    onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                  >
                    Become a Platinum Partner
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Business Success Partner */}
            <Card className="border-legend-gold">
              <CardHeader className="bg-legend-gold text-white">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Star className="w-6 h-6 mr-2" />
                    Business Success Partner
                  </span>
                  <span className="text-2xl font-bold">$15,000</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Logo on all campaign assets</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Category naming rights available</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>On-stage recognition at gala</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-blue rounded-full"></div>
                        <span>2 dedicated emails to 303 Pulse list</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-blue rounded-full"></div>
                        <span>6 VIP event tickets</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-blue rounded-full"></div>
                        <span>Social media features</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-blue rounded-full"></div>
                        <span><strong>$1,500 Small-Biz Grant Pool contribution</strong></span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Button 
                    className="bg-legend-gold text-white hover:bg-yellow-500"
                    onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                  >
                    Become a Business Success Partner
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Category Sponsor */}
            <Card className="border-legend-emerald">
              <CardHeader className="bg-legend-emerald text-white">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Trophy className="w-6 h-6 mr-2" />
                    Category Partner
                  </span>
                  <span className="text-2xl font-bold">$10,000</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>"[Category] presented by [Your Brand]"</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Logo on category voting page</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Presenter of category award</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>Social media features</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span>5 VIP event tickets</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                        <span><strong>$1,000 Small-Biz Grant Pool contribution</strong></span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Button 
                    className="bg-legend-emerald text-white hover:bg-green-600"
                    onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                  >
                    Partner with a Category
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Additional Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-warm-coral">
                <CardHeader className="bg-warm-coral text-white">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      Neighborhood Builder
                    </span>
                    <span className="text-xl font-bold">$5,000</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warm-coral rounded-full"></div>
                      <span>Logo on website, report, and emails</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warm-coral rounded-full"></div>
                      <span>Mention in event promotions</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warm-coral rounded-full"></div>
                      <span>1 dedicated partner spotlight</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warm-coral rounded-full"></div>
                      <span>4 VIP event tickets</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warm-coral rounded-full"></div>
                      <span><strong>$500 Small-Biz Grant Pool contribution</strong></span>
                    </li>
                  </ul>
                  <div className="mt-4 flex justify-center">
                    <Button 
                      className="bg-warm-coral text-white hover:bg-red-500"
                      onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                    >
                      Become a Neighborhood Builder
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-400">
                <CardHeader className="bg-gray-600 text-white">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Community Connector
                    </span>
                    <span className="text-xl font-bold">$2,500</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      <span>Logo on voting site & report</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      <span>Event recognition</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      <span>2 VIP event tickets</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      <span><strong>$250 Small-Biz Grant Pool contribution</strong></span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      <span>Coupon included in voter confirmation emails</span>
                    </li>
                  </ul>
                  <div className="mt-4 flex justify-center">
                    <Button 
                      className="bg-gray-600 text-white hover:bg-gray-700"
                      onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                    >
                      Become a Community Connector
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Category Sponsorship Opportunities */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-legend-blue text-center mb-8">
            Available Category Sponsorships
          </h2>
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Sponsor a specific business category and become the exclusive supporter of Denver's top local businesses in your chosen sector.
            </p>
          </div>
          <Card>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {BUSINESS_CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  return (
                    <div key={category.id} className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-legend-gold hover:shadow-lg transition-all duration-300">
                      <div className={`${category.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-lg text-legend-blue mb-2">{category.name}</h4>
                      <p className="text-2xl font-bold text-legend-gold mb-4">$10,000</p>
                      <p className="text-sm text-gray-600 mb-4">Exclusive category sponsorship with premier branding opportunities</p>
                      <Button 
                        className="w-full bg-legend-gold hover:bg-legend-gold/90 text-legend-blue font-semibold"
                        onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                      >
                        Claim Sponsorship
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Small-Biz Grant Pool Details */}
        <section className="mb-16">
          <Card className="border-legend-emerald bg-gradient-to-r from-legend-emerald/5 to-legend-blue/5">
            <CardHeader>
              <CardTitle className="text-legend-blue text-center flex items-center justify-center">
                <Gift className="w-6 h-6 mr-2" />
                Denver Small-Biz Grant Pool
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-legend-blue mb-4">
                  Supporting Local Business Growth Through Sponsorship
                </h3>
                <p className="text-gray-600 max-w-3xl mx-auto">
                  10% of every partnership dollar flows directly into grants for Denver's local businesses. 
                  This creates measurable community impact that partners can showcase to stakeholders and customers.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-legend-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                    <HandHeart className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-legend-blue mb-2">Direct Impact</h4>
                  <p className="text-sm text-gray-600">
                    Grants go directly to local businesses for equipment, marketing, or expansion needs
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-legend-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-legend-blue mb-2">Gala Recognition</h4>
                  <p className="text-sm text-gray-600">
                    Grant recipients announced at the Awards Showcase with partners presenting oversized checks
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-legend-blue mb-2">CSR Storytelling</h4>
                  <p className="text-sm text-gray-600">
                    Full transparency and reporting on grant impact for partner CSR communications
                  </p>
                </div>
              </div>
              
              <div className="bg-legend-blue rounded-xl p-6 text-white text-center">
                <h4 className="font-semibold mb-2">Total Projected Grant Pool: $15,000+</h4>
                <p className="text-gray-200 text-sm">
                  Based on full partnership participation, supporting 5-10 local businesses with meaningful grants
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Partner Benefits Details */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-legend-blue text-center mb-8">
            Partner Benefits Breakdown
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Megaphone className="w-5 h-5 mr-2" />
                  Marketing Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>Logo placements on all materials</span>
                    <span className="font-semibold text-legend-emerald">$4,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Email newsletter features</span>
                    <span className="font-semibold text-legend-emerald">$3,500</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Dedicated social media promotion</span>
                    <span className="font-semibold text-legend-emerald">$2,500</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Trophy className="w-5 h-5 mr-2" />
                  Event Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>Speaking opportunities at gala</span>
                    <span className="font-semibold text-legend-emerald">$4,500</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Exhibition booth space</span>
                    <span className="font-semibold text-legend-emerald">$4,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>VIP experiences and networking</span>
                    <span className="font-semibold text-legend-emerald">$3,500</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Content Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>Professional photography</span>
                    <span className="font-semibold text-legend-emerald">$1,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Custom content creation</span>
                    <span className="font-semibold text-legend-emerald">$3,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Post-event media assets</span>
                    <span className="font-semibold text-legend-emerald">$1,000</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <Card className="border-legend-blue bg-legend-blue text-white">
            <CardContent className="p-8 text-center">
              <h2 className="font-serif text-3xl font-bold mb-4">Ready to Champion Local Business?</h2>
              <p className="text-xl mb-8 text-gray-100">
                Let's discuss how your organization can make a meaningful impact on Denver's local economy
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>sponsors@locallegendsdenver.com</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Schedule a call anytime</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">Partnership Opportunities</h3>
                  <ul className="space-y-1 text-sm">
                    <li>• Custom sponsorship packages available</li>
                    <li>• In-kind sponsorship options</li>
                    <li>• Year-round partnership opportunities</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-legend-blue hover:bg-gray-100">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Our Team
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-legend-blue">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule a Call
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Analytics Access */}
        <section className="mt-16 mb-8">
          <div className="text-center">
            <Card className="border-legend-blue/20 bg-gray-50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-legend-blue mb-2">Sponsor Analytics Dashboard</h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Access detailed performance metrics and engagement analytics for your sponsorship investment
                </p>
                <Link href="/sponsor-analytics">
                  <Button className="bg-legend-blue text-white hover:bg-blue-700">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
