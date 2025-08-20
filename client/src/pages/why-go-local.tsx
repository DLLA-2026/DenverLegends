import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, DollarSign, Users, Building, MapPin, ArrowRight, ExternalLink, TrendingUp, HandHeart, Star, CheckCircle } from 'lucide-react';

export default function WhyGoLocal() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-legend-blue text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-legend-gold" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Why Go Local?
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Every time you choose a local business, you're voting for the kind of Denver you want to live in.
          </p>
        </div>
      </section>

      {/* Navigation */}
      <section className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex justify-center space-x-8 py-4">
            <a href="#economic-impact" className="text-legend-blue hover:text-legend-gold font-medium">Economic Impact</a>
            <a href="#community-giving" className="text-legend-blue hover:text-legend-gold font-medium">Community Giving</a>
            <a href="#what-is-local" className="text-legend-blue hover:text-legend-gold font-medium">What Is Local?</a>
            <a href="#how-to-shop" className="text-legend-blue hover:text-legend-gold font-medium">How to Shop Local</a>
          </nav>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Economic Impact Section */}
        <section id="economic-impact" className="mb-20">
          <div className="text-center mb-12">
            <DollarSign className="w-12 h-12 mx-auto mb-4 text-legend-gold" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-legend-blue mb-6">
              The Economic Multiplier Effect
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every dollar you spend at a local business creates a ripple effect that strengthens our entire community.
            </p>
          </div>

          {/* Money Flow Visualization */}
          <Card className="mb-12 overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div className="bg-legend-blue text-white p-6 rounded-xl">
                    <div className="flex items-center mb-3">
                      <Building className="w-6 h-6 mr-3 text-legend-gold" />
                      <h3 className="font-bold text-lg">Local Independent Business</h3>
                    </div>
                    <div className="text-3xl font-bold text-legend-gold mb-2">48¢</div>
                    <p className="text-sm">of every dollar stays in Denver</p>
                  </div>
                  
                  <div className="bg-gray-500 text-white p-6 rounded-xl">
                    <div className="flex items-center mb-3">
                      <Building className="w-6 h-6 mr-3 text-gray-300" />
                      <h3 className="font-bold text-lg">Big-Box Chain Store</h3>
                    </div>
                    <div className="text-3xl font-bold text-gray-300 mb-2">14¢</div>
                    <p className="text-sm">of every dollar stays in Denver</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg text-legend-blue mb-4">Where Your Local Dollar Goes:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Employee wages and benefits</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Local suppliers and services</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>City and state taxes</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Owner reinvestment in community</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-gray-600 leading-relaxed">
            Every time you buy a latte, hire a plumber, or take a yoga class from an independent Denver business, 
            up to 48¢ of your dollar stays right here, looping through wages, local suppliers, and taxes that pay 
            for better parks and roads. Big-box chains keep less than 14¢ in town.
            <sup><a href="#citation-1" className="text-legend-blue hover:underline ml-1">1</a></sup>
          </p>
        </section>

        {/* Community Giving Section */}
        <section id="community-giving" className="mb-20">
          <div className="text-center mb-12">
            <HandHeart className="w-12 h-12 mx-auto mb-4 text-legend-gold" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-legend-blue mb-6">
              Community Good
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Local businesses don't just serve customers—they serve the community.
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-legend-blue mb-4">250%</div>
                <p className="text-xl font-semibold text-legend-blue">
                  More Charitable Giving Than Chain Stores
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-3 text-legend-blue" />
                  <h4 className="font-semibold text-legend-blue mb-2">Little League Sponsors</h4>
                  <p className="text-sm text-gray-600">Supporting youth sports and activities</p>
                </div>
                <div className="text-center">
                  <Heart className="w-8 h-8 mx-auto mb-3 text-legend-blue" />
                  <h4 className="font-semibold text-legend-blue mb-2">Food Bank Partners</h4>
                  <p className="text-sm text-gray-600">Stocking neighborhood pantries</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-3 text-legend-blue" />
                  <h4 className="font-semibold text-legend-blue mb-2">Local Event Supporters</h4>
                  <p className="text-sm text-gray-600">Sponsoring community festivals and causes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-gray-600 leading-relaxed">
            Local owners don't just bank profits—they pay it forward. National research shows small businesses 
            donate 250% more to local nonprofits than their big-brand counterparts. From sponsoring Little League 
            jerseys to stocking the neighborhood food bank, they show up when it counts.
            <sup><a href="#citation-2" className="text-legend-blue hover:underline ml-1">2</a></sup>
          </p>
        </section>

        {/* What Is Local Section */}
        <section id="what-is-local" className="mb-20">
          <div className="text-center mb-12">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-legend-gold" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-legend-blue mb-6">
              What Makes a Business "Local"?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  <h3 className="font-bold text-lg text-legend-blue">Independent & Local</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li>• Owned by Denver area residents</li>
                  <li>• Makes local hiring decisions</li>
                  <li>• Keeps profits in the community</li>
                  <li>• Sources from local suppliers when possible</li>
                  <li>• Makes community investment decisions locally</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Building className="w-6 h-6 text-red-600 mr-3" />
                  <h3 className="font-bold text-lg text-legend-blue">Chain & Franchise</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li>• Corporate headquarters elsewhere</li>
                  <li>• Standardized hiring practices</li>
                  <li>• Profits flow to distant shareholders</li>
                  <li>• National supplier contracts</li>
                  <li>• Corporate community giving programs</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How to Shop Local Section */}
        <section id="how-to-shop" className="mb-20">
          <div className="text-center mb-12">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-legend-gold" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-legend-blue mb-6">
              Multiple Ways to Shop Local
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Supporting local businesses is easier than ever, whether you prefer in-person or online shopping.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Building className="w-8 h-8 mx-auto mb-4 text-legend-gold" />
                <h4 className="font-semibold text-legend-blue mb-2">Visit In-Store</h4>
                <p className="text-sm text-gray-600">Browse, touch, and experience products firsthand</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <ExternalLink className="w-8 h-8 mx-auto mb-4 text-legend-gold" />
                <h4 className="font-semibold text-legend-blue mb-2">Shop Online</h4>
                <p className="text-sm text-gray-600">Many local businesses offer online ordering and delivery</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 mx-auto mb-4 text-legend-gold" />
                <h4 className="font-semibold text-legend-blue mb-2">Book Services</h4>
                <p className="text-sm text-gray-600">From hair salons to home repair, hire local professionals</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="w-8 h-8 mx-auto mb-4 text-legend-gold" />
                <h4 className="font-semibold text-legend-blue mb-2">Gift Local</h4>
                <p className="text-sm text-gray-600">Gift cards and local products make meaningful presents</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-legend-blue text-white rounded-3xl p-8 text-center">
          <h2 className="font-serif text-3xl font-bold mb-6">
            Ready to Celebrate Denver's Local Legends?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            That's why the Local Legends Denver Awards exist: to celebrate the cafés, salons, credit unions, 
            and craft studios that make our city irreplaceable—and to remind all of us that every swipe of a 
            card is a vote for the kind of community we want.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/nominate">
              <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400 px-8 py-4 text-lg font-bold">
                <Heart className="w-5 h-5 mr-2" />
                Nominate a Local Legend
              </Button>
            </Link>
            <Link href="/nominate">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-legend-gold text-legend-gold hover:bg-legend-gold hover:text-legend-blue px-8 py-4 text-lg font-bold"
              >
                <Star className="w-5 h-5 mr-2" />
                Vote for Favorites
              </Button>
            </Link>
          </div>
        </section>

        {/* Citations */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h3 className="font-semibold text-legend-blue mb-4">Sources:</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p id="citation-1">
              <strong>1.</strong> American Independent Business Alliance (AMIBA). 
              <a href="https://amiba.net" target="_blank" rel="noopener noreferrer" className="text-legend-blue hover:underline ml-1">
                amiba.net <ExternalLink className="w-3 h-3 inline ml-1" />
              </a>
            </p>
            <p id="citation-2">
              <strong>2.</strong> Small Business Administration Office of Advocacy, "Small Business Giving Study." 
              <a href="https://www.score.org" target="_blank" rel="noopener noreferrer" className="text-legend-blue hover:underline ml-1">
                Score.org <ExternalLink className="w-3 h-3 inline ml-1" />
              </a>
            </p>
          </div>
        </section>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-4 right-4 z-50">
        <Link href="/nominate">
          <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400 shadow-xl px-6 py-3 font-bold">
            <Heart className="w-4 h-4 mr-2" />
            Nominate a Legend
          </Button>
        </Link>
      </div>
    </div>
  );
}