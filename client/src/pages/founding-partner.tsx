import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Crown, Star, Phone, Mail, Calendar, CheckCircle, Award, Users, TrendingUp, Shield } from 'lucide-react';

export default function FoundingPartner() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-legend-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Crown className="text-legend-gold w-16 h-16 mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Become the <span className="text-legend-gold">Founding Partner</span> of the Denver Local Legends Awards
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-4xl mx-auto">
            One Exclusive Position. Permanent Legacy. Authentic Impact.
          </p>
          <div className="flex justify-center">
            <Button 
              size="lg" 
              className="bg-legend-gold text-legend-blue hover:bg-yellow-400 px-8 py-4 text-lg font-bold"
              onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Schedule a Private Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* The Moment Section */}
      <section className="pt-20 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-legend-blue mb-6">The Moment</h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-700 space-y-6">
              <p>
                Denver's small businesses are the heart of our neighborhoods. Big chain stores get all the attention with their ads, but our local favorites, like coffee shops, boutiques, restaurants, and service pros that make our city special, often don't get noticed.
              </p>
              <p>
                The Denver Local Legends Awards is here to fix that. It's not a contest where businesses pay to win. It's a real celebration where people in our community pick their favorite small businesses. This year, one amazing brand can join us from the start and be part of it forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Founding Partner Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-legend-blue mb-6">Why a Founding Partner?</h2>
            <div className="max-w-5xl mx-auto">
              <Card className="bg-legend-blue text-white p-8">
                <CardContent className="p-0">
                  <p className="text-xl leading-relaxed">
                    Because we're building a tradition, not just an event. Our Founding Partner will be the only brand to ever hold this title. Your name will be permanently attached to the Denver Local Legends Awards in all future years, press, and materials, no competition for top billing.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Partner Package */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-legend-blue mb-6">The Founding Partner Package</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              This is more than logo placement. It's permanent leadership in Denver's most authentic local business movement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Permanent Recognition */}
            <Card className="border-4 border-legend-blue bg-white shadow-2xl hover:shadow-blue-900/50 transition-all duration-300 transform hover:scale-110 hover:border-yellow-400" style={{ boxShadow: '0 25px 50px -12px rgba(15, 38, 84, 0.25)' }}>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Shield className="w-12 h-12 text-legend-blue mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-bold text-legend-blue mb-2">Permanent Recognition</h3>
                  <Badge variant="outline" className="border-legend-gold text-legend-blue bg-legend-gold/10">Forever</Badge>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Exclusive "Presented by [Your Brand]" status…forever</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Lifetime homepage placement on DenverLocalLegendsAwards.com</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Inclusion in all archived winner galleries</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Exclusive Year 1 Benefits */}
            <Card className="border-4 border-legend-blue bg-white shadow-2xl hover:shadow-blue-900/50 transition-all duration-300 transform hover:scale-110 hover:border-yellow-400" style={{ boxShadow: '0 25px 50px -12px rgba(15, 38, 84, 0.25)' }}>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Star className="w-12 h-12 text-legend-blue mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-bold text-legend-blue mb-2">Exclusive Year 1 Benefits</h3>
                  <Badge variant="outline" className="border-legend-gold text-legend-blue bg-legend-gold/10">Launch Year</Badge>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>20+ dedicated email mentions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Speaking opportunity at the Awards Showcase + 16 VIP Gala tickets</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Co-branded winner materials (framed certificates, website badges)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Logo on tens of thousands of voting interactions</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Legacy Advisory Role */}
            <Card className="border-4 border-legend-blue bg-white shadow-2xl hover:shadow-blue-900/50 transition-all duration-300 transform hover:scale-110 hover:border-yellow-400" style={{ boxShadow: '0 25px 50px -12px rgba(15, 38, 84, 0.25)' }}>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Award className="w-12 h-12 text-legend-blue mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-bold text-legend-blue mb-2">Legacy Advisory Role</h3>
                  <Badge variant="outline" className="border-legend-gold text-legend-blue bg-legend-gold/10">Ongoing</Badge>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Permanent seat on the Local Legends Advisory Council</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>Influence over category selection, event format, and community programs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-legend-gold mt-0.5 mr-3 flex-shrink-0" />
                    <span>First right of involvement in special initiatives</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Reach Section */}
      <section className="py-20 bg-legend-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-6">The Reach</h2>
            <p className="text-xl text-gray-200">Year 1 Projections</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-legend-gold" />
              </div>
              <div className="text-3xl font-bold text-legend-gold mb-2">5,000+</div>
              <div className="text-gray-200">Engaged Local Voters</div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-legend-gold" />
              </div>
              <div className="text-3xl font-bold text-legend-gold mb-2">300+</div>
              <div className="text-gray-200">Participating Businesses Promoting You Year-Round</div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Star className="w-8 h-8 text-legend-gold" />
              </div>
              <div className="text-3xl font-bold text-legend-gold mb-2">$250K</div>
              <div className="text-gray-200">In Earned Media Value from PR, Social Shares, and Nominee Marketing</div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Award className="w-8 h-8 text-legend-gold" />
              </div>
              <div className="text-3xl font-bold text-legend-gold mb-2">150+</div>
              <div className="text-gray-200">VIP Gala Attendees — The City's Most Connected Local Business Owners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Act Now Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-legend-blue mb-6">Why Act Now?</h2>
            <div className="max-w-4xl mx-auto">
              <Card className="bg-legend-gold border-2 border-legend-gold shadow-2xl p-8 transform hover:scale-105 transition-all duration-300">
                <CardContent className="p-0">
                  <p className="text-xl text-legend-blue leading-relaxed">
                    <strong>This position will never be offered again.</strong> Next year, we'll introduce Category Partner Sponsors and Advisory Council seats, but the Founding Partner role will remain exclusive to you.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Your Legacy Section */}
      <section className="py-20 bg-legend-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-6">Your Legacy</h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-200 space-y-6">
              <p>
                By stepping up in Year 1, your brand will forever be remembered as the company that launched Denver's most meaningful celebration of local business.
              </p>
              <p className="text-xl font-semibold text-legend-gold">
                You won't just be a sponsor — you'll be part of the story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold mb-6 text-legend-blue">Ready to make history?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-white border-2 border-legend-blue/30 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 text-legend-blue mx-auto mb-4" />
                <h3 className="font-semibold mb-2 text-legend-blue">Call</h3>
                <Button 
                  className="bg-legend-blue text-white hover:bg-legend-blue/90 w-full shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open('tel:+13039973901', '_self')}
                >
                  (303) 997-3901
                </Button>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-2 border-legend-blue/30 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 text-legend-blue mx-auto mb-4" />
                <h3 className="font-semibold mb-2 text-legend-blue">Email</h3>
                <Button 
                  className="bg-legend-blue text-white hover:bg-legend-blue/90 w-full shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open('mailto:toby@denverlocallegends.com', '_self')}
                >
                  toby@denverlocallegends.com
                </Button>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-2 border-legend-blue/30 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-legend-blue mx-auto mb-4" />
                <h3 className="font-semibold mb-2 text-legend-blue">Schedule</h3>
                <Button 
                  className="bg-legend-blue text-white hover:bg-legend-blue/90 w-full shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open('https://calendly.com/toby-denverlocallegends/30min', '_blank')}
                >
                  Private Consultation
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="bg-legend-gold/20 rounded-lg p-8 max-w-2xl mx-auto border-2 border-legend-gold shadow-2xl transform hover:scale-105 transition-all duration-300">
            <p className="text-2xl font-bold text-legend-blue mb-2">
              Only one Founding Partner will ever exist.
            </p>
            <p className="text-xl text-legend-blue">Will it be you?</p>
          </div>
        </div>
      </section>
    </div>
  );
}