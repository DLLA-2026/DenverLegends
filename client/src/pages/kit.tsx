import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Download, Share2, FileText, QrCode, Target, CheckCircle, Gift, Star, Trophy, Users, TrendingUp } from 'lucide-react';

export default function Kit() {
  // Load external form script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://link.homeservicepro.io/js/form_embed.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Clean up script when component unmounts
      const existingScript = document.querySelector('script[src="https://link.homeservicepro.io/js/form_embed.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Crown className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            Business Resource Kit
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to promote your nomination and increase your chances of winning the Denver Local Legends Awards™
          </p>
        </div>

        {/* Value Proposition */}
        <div className="mb-12">
          <Card className="border-legend-gold/20 bg-gradient-to-br from-legend-gold/5 to-transparent">
            <CardContent className="p-8 text-center">
              <Trophy className="w-16 h-16 text-legend-gold mx-auto mb-4" />
              <h2 className="font-serif text-3xl font-bold text-legend-blue mb-4">
                Stand Out From The Competition
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
                Our comprehensive Business Resource Kit provides everything nominated businesses need to maximize their visibility, 
                engage customers, and increase their chances of winning. Get professional marketing materials, insider tips, 
                and proven strategies used by previous winners.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What's Included */}
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-legend-blue text-center mb-8">
            What's Included in Your Kit
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Marketing Materials */}
            <Card className="border-legend-emerald/20 hover:border-legend-emerald/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-legend-emerald rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-legend-blue">Marketing Materials</CardTitle>
                <CardDescription>Professional graphics and templates</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Official nominee badge graphics</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Social media post templates</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Email signature banners</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Window clings and print materials</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Digital Tools */}
            <Card className="border-legend-blue/20 hover:border-legend-blue/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-legend-blue rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-legend-blue">Digital Tools</CardTitle>
                <CardDescription>Tech-powered engagement tools</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Custom QR code for voting</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>GoLocalDenver.com profile boost</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>LEGEND100 promotional code</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Social media hashtag strategy</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Winning Strategies */}
            <Card className="border-legend-gold/20 hover:border-legend-gold/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-legend-gold rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-legend-blue" />
                </div>
                <CardTitle className="text-legend-blue">Winning Strategies</CardTitle>
                <CardDescription>Insider tips from past winners</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Customer engagement playbook</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Social media best practices</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Email campaign templates</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald" />
                    <span>Community outreach guide</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-12">
          <Card className="bg-legend-blue text-white">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <Star className="w-12 h-12 text-legend-gold mx-auto mb-4" />
                <h2 className="font-serif text-3xl font-bold mb-4">
                  Success Stories
                </h2>
                <p className="text-gray-200 max-w-2xl mx-auto">
                  See how previous winners used their Business Resource Kit to engage customers and win their categories
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/10 rounded-xl p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-legend-gold mx-auto mb-3" />
                  <div className="text-2xl font-bold text-legend-gold mb-2">312%</div>
                  <p className="text-sm text-gray-200">Increase in social media engagement</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6 text-center">
                  <Users className="w-8 h-8 text-legend-gold mx-auto mb-3" />
                  <div className="text-2xl font-bold text-legend-gold mb-2">1,847</div>
                  <p className="text-sm text-gray-200">New customer interactions</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6 text-center">
                  <Trophy className="w-8 h-8 text-legend-gold mx-auto mb-3" />
                  <div className="text-2xl font-bold text-legend-gold mb-2">89%</div>
                  <p className="text-sm text-gray-200">Of kit users became finalists</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Get Your Kit Form */}
        <div className="mb-12">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-legend-blue text-2xl">
                Get Your Business Resource Kit
              </CardTitle>
              <CardDescription className="text-lg">
                Complete the form below to access your promotional toolkit and winning strategies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ minHeight: '493px' }}>
                <iframe
                  src="https://link.homeservicepro.io/widget/form/qEONQXnVww1AZnKlO070"
                  style={{ width: '100%', height: '100%', border: 'none', borderRadius: '3px' }}
                  id="inline-qEONQXnVww1AZnKlO070"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="DLLA Business Resource Kit"
                  data-height="493"
                  data-layout-iframe-id="inline-qEONQXnVww1AZnKlO070"
                  data-form-id="qEONQXnVww1AZnKlO070"
                  title="DLLA Business Resource Kit"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <Card className="border-legend-blue/20 bg-gradient-to-br from-legend-blue/5 to-transparent">
            <CardContent className="p-8">
              <h2 className="font-serif text-2xl font-bold text-legend-blue text-center mb-8">
                How It Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center text-2xl font-bold text-legend-blue mx-auto mb-4">1</div>
                  <h3 className="font-semibold text-legend-blue mb-2">Get Nominated</h3>
                  <p className="text-sm text-gray-600">Have someone nominate your business for the Denver Local Legends Awards</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center text-2xl font-bold text-legend-blue mx-auto mb-4">2</div>
                  <h3 className="font-semibold text-legend-blue mb-2">Get Your Kit</h3>
                  <p className="text-sm text-gray-600">Fill out the form above to receive your personalized promotional materials</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center text-2xl font-bold text-legend-blue mx-auto mb-4">3</div>
                  <h3 className="font-semibold text-legend-blue mb-2">Start Promoting</h3>
                  <p className="text-sm text-gray-600">Download materials and implement winning strategies from past champions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Benefits */}
        <div className="text-center">
          <Card className="border-legend-emerald/20 bg-gradient-to-br from-legend-emerald/5 to-transparent">
            <CardContent className="p-8">
              <Gift className="w-12 h-12 text-legend-emerald mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-bold text-legend-blue mb-4">
                Exclusive Nominee Benefits
              </h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Beyond the resource kit, nominees get access to exclusive networking events, 
                media opportunities, and a chance to be featured in Denver Local Legends Magazine™.
              </p>
              <Badge className="bg-legend-emerald text-white text-sm px-4 py-2">
                <CheckCircle className="w-4 h-4 mr-2" />
                100% Free for All Nominees
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}