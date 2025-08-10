import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CountdownTimer from '@/components/countdown-timer';
import NominationFeed from '@/components/nomination-feed';
import CategoryCard from '@/components/category-card';
import { Crown, Heart, ChartBar, Trophy, Gem, Rocket, HandHeart, Ticket, MapPin, Clock, Users, Gift, ArrowRight, Star, MessageSquare } from 'lucide-react';
import { BUSINESS_CATEGORIES, SPECIAL_AWARDS, SPONSOR_TIERS } from '@/lib/constants';
import denverHeroImage from '@/assets/denver-local-business-hero.svg';
import firstBankLogo from '@assets/image_1754078555720.png';

interface CampaignSettings {
  id: string;
  currentPhase: string;
  nominationsEndDate: string | null;
  votingEndDate: string | null;
  showcaseEventDate: string | null;
  showcaseEventVenue: string | null;
  totalNominations: number;
  totalVotes: number;
  totalBusinesses: number;
  updatedAt: string;
}

interface Sponsor {
  id: string;
  name: string;
  tier: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  categorySponsorship: string | null;
  active: boolean;
  createdAt: string;
}

export default function Home() {
  const { data: campaignSettings } = useQuery<CampaignSettings>({
    queryKey: ['/api/campaign-settings'],
  });

  const { data: sponsors } = useQuery<Sponsor[]>({
    queryKey: ['/api/sponsors'],
  });

  const foundingPartners = sponsors?.filter(s => s.tier === 'founding_partner') || [];
  const presentingPartners = sponsors?.filter(s => s.tier === 'presenting_sponsor') || [];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-legend-blue min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-hero">
          <img 
            src={denverHeroImage} 
            alt="Denver local business scene with Rocky Mountains, coffee shops, restaurants, boutiques, bookstores and breweries" 
            className="w-full h-full object-cover opacity-40" 
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="mb-8">
            <Crown className="text-legend-gold w-16 h-16 mx-auto mb-6" />
            
            <div className="mb-8">
              <div className="text-lg md:text-xl font-semibold text-gray-300 mb-4 tracking-wider">
                DENVER LOCAL LEGENDS
              </div>
            </div>
            
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Who Are Denver's True <span className="text-legend-gold">Local Legends</span>?
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-4xl mx-auto">
              Be the first to nominate your favorite local spots and help celebrate Denver's best businesses.
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="mb-8">
            <CountdownTimer targetDate={campaignSettings?.votingEndDate ? new Date(campaignSettings.votingEndDate) : undefined} />
          </div>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/nominate">
              <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400 px-8 py-4 text-lg font-bold shadow-xl">
                <Heart className="w-5 h-5 mr-2" />
                Nominate Your Favorite
              </Button>
            </Link>
            <Link href="/vote">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-legend-gold text-legend-gold hover:bg-legend-gold hover:text-legend-blue px-8 py-4 text-lg font-bold"
              >
                <ChartBar className="w-5 h-5 mr-2" />
                See Current Leaders
              </Button>
            </Link>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-legend-gold">
                {campaignSettings?.totalNominations?.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-gray-300">Nominations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-legend-gold">
                {campaignSettings?.totalVotes?.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-gray-300">Votes Cast</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-legend-gold">
                {campaignSettings?.totalBusinesses?.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-gray-300">Businesses</div>
            </div>
          </div>
        </div>
      </section>


      {/* What Is a Local Legend Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
              What Is a <span className="text-legend-gold">Local Legend</span>?
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                A Local Legend isn't just a business. It's the breakfast spot where memories are made, 
                the coffee shop that knows your order, the bookstore that feels like home. These are 
                the independently owned gems that make Denver neighborhoods feel like communities.
              </p>
              <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  This isn't just a contest
                </h3>
                <p className="text-lg text-blue-100 mb-8">
                  It's a movement to support our local economy and celebrate the unique character that makes Denver home.
                </p>
                
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                      {campaignSettings?.totalNominations || 500}+
                    </div>
                    <div className="text-sm text-blue-100">Businesses Nominated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                      {campaignSettings?.totalVotes ? `${Math.floor(campaignSettings.totalVotes / 1000)},000` : '5,000'}+
                    </div>
                    <div className="text-sm text-blue-100">Votes Cast</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                      18
                    </div>
                    <div className="text-sm text-blue-100">Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Cozy local coffee shop interior" 
                className="w-full h-64 object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold text-lg">Coffee Shop</h3>
                <p className="text-sm opacity-90">Where neighbors become friends</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Local restaurant dining atmosphere" 
                className="w-full h-64 object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold text-lg">Restaurant</h3>
                <p className="text-sm opacity-90">Flavors that tell Denver's story</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Local retail shop interior" 
                className="w-full h-64 object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold text-lg">Retail</h3>
                <p className="text-sm opacity-90">Curated with local love</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three simple steps to celebrate Denver's finest local businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1: Nominate */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-legend rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-legend-blue mb-4">1. Nominate</h3>
              <p className="text-gray-600 mb-6">
                Got a favorite spot? Nominate them in just 60 seconds. Every nomination enters you 
                for a chance to win $100 in local gift cards.
              </p>
              <Link href="/nominate">
                <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                  Start Nominating
                </Button>
              </Link>
            </div>

            {/* Step 2: Vote */}
            <div className="text-center">
              <div className="w-24 h-24 bg-legend-emerald rounded-full flex items-center justify-center mx-auto mb-6">
                <ChartBar className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-legend-blue mb-4">2. Vote</h3>
              <p className="text-gray-600 mb-6">
                Support your favorites with daily votes in each category. Track your voting streak 
                and earn bonus entries for prizes.
              </p>
              <Link href="/vote">
                <Button className="bg-legend-emerald text-white hover:bg-green-600">
                  Vote Daily
                </Button>
              </Link>
            </div>

            {/* Step 3: Celebrate */}
            <div className="text-center">
              <div className="w-24 h-24 bg-warm-coral rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-legend-blue mb-4">3. Celebrate</h3>
              <p className="text-gray-600 mb-6">
                Join us at the Awards Showcase to celebrate winners. Local Legends get featured 
                citywide and earn bragging rights forever.
              </p>
              <Link href="/showcase">
                <Button className="bg-warm-coral text-white hover:bg-red-500">
                  Get Tickets
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Win Amazing Prizes Section */}
          <div className="mt-16">
            <div className="bg-legend-blue rounded-3xl p-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <Gift className="w-8 h-8 text-legend-gold mr-3" />
                <h3 className="font-serif text-3xl font-bold text-legend-gold">Win Amazing Prizes!</h3>
              </div>
              <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
                Every nomination and vote enters you to win $100 Local Gift Card Packs. Plus, weekly drawings throughout the campaign!
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-legend-gold mb-2">$2,000</div>
                  <div className="text-white font-semibold">Total Prize Budget</div>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-legend-gold mb-2">Weekly</div>
                  <div className="text-white font-semibold">Prize Drawings</div>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-legend-gold mb-2">$100</div>
                  <div className="text-white font-semibold">Gift Card Packs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 bg-legend-blue text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Why It Matters
            </h2>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto">
              In a world dominated by corporate chains, Local Legends 
              gives authentic local businesses the recognition they deserve.
            </p>
          </div>

          {/* Three Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
              <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-legend-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">3X More Local Love</h3>
              <p className="text-gray-200">
                When you shop local, your dollar has 3X more impact on Denver's economy than shopping at big chains.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
              <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-legend-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Trusted Local Voices</h3>
              <p className="text-gray-200">
                Local Legends are nominated by neighbors who actually shop there, eat there, and build relationships there.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
              <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-legend-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Recognition That Matters</h3>
              <p className="text-gray-200">
                Winners receive official recognition, press coverage, and marketing assets to help them grow and thrive.
              </p>
            </div>
          </div>

          {/* Community Building Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 text-center border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-6">Every Vote Builds Community</h3>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto mb-8">
              When you nominate and vote for Local Legends, you're not just supporting a 
              business—you're strengthening the fabric of Denver's neighborhoods and 
              celebrating what makes our city unique.
            </p>
            
            <Link href="/why-go-local">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-legend-gold text-legend-gold hover:bg-legend-gold hover:text-legend-blue px-8 py-4 text-lg font-bold"
              >
                Learn More
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
              Vote by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover and support amazing local businesses across Denver's diverse categories
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 mb-12">
            {BUSINESS_CATEGORIES.slice(0, 7).map((category) => (
              <Link key={category.id} href="/vote">
                <CategoryCard 
                  categoryId={category.id} 
                  nomineeCount={Math.floor(Math.random() * 200) + 50}
                />
              </Link>
            ))}
          </div>

          {/* Special Awards Section */}
          <div className="bg-legend-blue rounded-3xl p-8 text-white">
            <h3 className="font-serif text-3xl font-bold text-center mb-8">Special Recognition Awards</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {SPECIAL_AWARDS.map((award) => {
                const Icon = award.icon;
                return (
                  <div key={award.id} className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
                    <Icon className="w-8 h-8 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">{award.name.replace(' Award', '')}</h4>
                    <p className="text-sm opacity-90">{award.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Nominated Feed */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-legend-blue mb-4">
              Recently Nominated
            </h2>
            <p className="text-lg text-gray-600">See the latest businesses nominated by the Denver community</p>
          </div>

          <NominationFeed limit={5} />

          <div className="text-center mt-8">
            <Link href="/vote">
              <Button size="lg" className="bg-legend-blue text-white hover:bg-blue-800">
                View All Nominations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-20 bg-legend-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-legend-gold">Champions</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              These forward-thinking organizations are supporting Denver's local business community
            </p>
          </div>

          {/* Founding Partners */}
          {foundingPartners.length > 0 && (
            <div className="mb-16">
              <h3 className="text-center text-legend-gold font-semibold text-lg mb-8">FOUNDING PARTNERS</h3>
              <div className="flex justify-center items-center space-x-12 flex-wrap gap-4">
                {foundingPartners.map((sponsor) => (
                  <div key={sponsor.id} className="bg-white rounded-xl p-6 flex items-center justify-center h-24 w-48">
                    {sponsor.logoUrl ? (
                      <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-12 max-w-full object-contain" />
                    ) : (
                      <span className="text-legend-blue font-bold text-lg">{sponsor.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Presenting Partners */}
          {presentingPartners.length > 0 && (
            <div className="mb-16">
              <h3 className="text-center text-legend-gold font-semibold text-lg mb-8">PRESENTING PARTNERS</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {presentingPartners.map((sponsor) => (
                  <div key={sponsor.id} className="bg-white rounded-xl p-4 flex items-center justify-center h-20">
                    {sponsor.logoUrl ? (
                      <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-8 max-w-full object-contain" />
                    ) : (
                      <span className="text-legend-blue font-semibold text-sm">{sponsor.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="text-center">
            <Card className="bg-white/10 backdrop-blur-sm border-0 max-w-2xl mx-auto">
              <CardContent className="p-8 text-center">
                <h3 className="font-serif text-2xl font-bold text-legend-gold mb-4">Become a Champion</h3>
                <p className="text-gray-200 mb-6">
                  Align your brand with a community-powered movement supporting local business
                </p>
                <Link href="/partners">
                  <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                    <HandHeart className="w-5 h-5 mr-2" />
                    Partner With Us
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards Showcase Event Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
                Awards Showcase Event
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Join us for an elegant evening celebrating Denver's finest local businesses at 
                the Denver Art Museum.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">Saturday, September 27th, 2025 • 6:00 PM - 10:00 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">Denver Art Museum</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">150 Guests • Semi-formal attire</span>
                </div>
              </div>

              <Card className="bg-legend-gold/10 border-legend-gold/20 mb-8">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-legend-blue mb-3">What's Included:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Premium catering & beverages</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Live music & entertainment</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Award presentations & networking</span>
                    </li>

                  </ul>
                </CardContent>
              </Card>

              <div className="flex space-x-4">
                <Link href="/showcase">
                  <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                    <Ticket className="w-5 h-5 mr-2" />
                    Get Tickets
                  </Button>
                </Link>
                <Link href="/showcase">
                  <Button size="lg" variant="outline" className="border-legend-blue text-legend-blue hover:bg-legend-blue hover:text-white">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Elegant awards ceremony venue with formal dining setup" 
                className="rounded-2xl shadow-2xl" 
              />
              <div className="absolute -bottom-6 -left-6 bg-legend-gold rounded-xl p-6 text-legend-blue">
                <div className="text-center">
                  <div className="text-2xl font-bold">$75</div>
                  <div className="text-sm">General Admission</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
