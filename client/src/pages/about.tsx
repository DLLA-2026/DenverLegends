import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Info, Calendar, Users, Award, Mail, Phone, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function About() {
  const timeline = [
    { phase: 'Nominations Open', date: 'September 1 - September 18', status: 'active' },
    { phase: 'Finalists Selection', date: 'September 19 - September 24', status: 'upcoming' },
    { phase: 'Voting Period', date: 'September 25 - October 9', status: 'upcoming' },
    { phase: 'Winners Announced', date: 'Thursday, October 16th at Awards Gala', status: 'upcoming' },
  ];

  const eligibilityCriteria = [
    {
      title: 'Independent Ownership',
      description: 'The owner or owners must have full decision-making authority over the business, and the majority of business outlets must be located in or around Denver.'
    },
    {
      title: 'Locally Owned',
      description: 'The business must be privately held and the owner or the majority of the owners must be Colorado residents.'
    },
    {
      title: 'Colorado Registration',
      description: 'The business must be registered in the state of Colorado with no corporate headquarters outside of the state.'
    },
    {
      title: 'Physical Presence',
      description: 'The business must have a physical location within the Denver metropolitan area where customers can visit.'
    }
  ];

  const faqs = [
    {
      question: 'Who can nominate a business?',
      answer: 'Anyone can nominate a local business! You don\'t need to be a customer or have any special relationship with the business. We encourage Denver residents, visitors, and anyone who has had a positive experience with local businesses to participate.'
    },
    {
      question: 'Can I nominate the same business in multiple categories?',
      answer: 'Businesses can be nominated in a maximum of 2 categories to ensure fair competition. If a business receives nominations in more than 2 categories, they will be placed in the categories where they received the most nominations.'
    },
    {
      question: 'How often can I vote?',
      answer: 'You can vote once per day in each category. This means you could potentially vote in all 14 business categories plus 4 special award categories daily throughout the voting period.'
    },
    {
      question: 'What happens if I nominate a business that doesn\'t meet the eligibility criteria?',
      answer: 'All nominations go through a verification process. If a business doesn\'t meet our local and independent criteria, the nomination will not be approved for voting, but the nominator will still be entered into prize drawings.'
    },
    {
      question: 'How are winners determined?',
      answer: 'Winners are determined solely by public voting. The business with the most votes in each category at the end of the voting period will be declared the winner. There is no judging panel - it\'s truly the people\'s choice!'
    },
    {
      question: 'What do winners receive?',
      answer: 'Winners receive recognition at the Awards Showcase event, a physical award, digital badge for marketing, features in the Local Legends Report, and ongoing promotional support through Go Local Denver and 303 Pulse networks.'
    },
    {
      question: 'Can chain restaurants or franchises participate?',
      answer: 'No, only independently owned businesses can participate. This includes locally-owned franchises where the franchisee owns and operates the location independently, but excludes corporate-owned chains.'
    },
    {
      question: 'Is there a cost to participate?',
      answer: 'Nomination and voting are completely free. Businesses that are nominated can claim their profile for free and access basic promotional materials. Premium promotional packages are available for purchase but are not required to win.'
    },
    {
      question: 'How do you prevent voting fraud?',
      answer: 'We use multiple fraud prevention measures including email verification, IP tracking, daily voting limits, and automated systems to detect suspicious voting patterns. Suspected fraudulent votes are investigated and removed.'
    },
    {
      question: 'Can I change my vote after I\'ve submitted it?',
      answer: 'No, votes cannot be changed once submitted. However, since you can vote daily, you can vote for a different business in the same category the next day.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Info className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            About Denver Local Legends Awards
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn everything you need to know about Denver's premier community-driven business awards
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-8 border-legend-gold">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="font-serif text-2xl font-bold text-legend-blue mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                To spotlight independently owned businesses that make Denver neighborhoods feel like home, 
                celebrating the unique character and community spirit that defines the Mile High City.
              </p>
              <div className="bg-gradient-to-br from-blue-600 to-blue-900 rounded-xl p-6 text-white">
                <p className="text-lg font-medium">
                  "This isn't just a contest; it's a movement to support our local economy 
                  and celebrate the businesses that give Denver its soul."
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-legend-blue flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              2025 Campaign Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    item.status === 'active' ? 'bg-legend-emerald' : 
                    item.status === 'completed' ? 'bg-legend-blue' : 'bg-gray-300'
                  }`}>
                    {item.status === 'active' || item.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-white" />
                    ) : (
                      <Clock className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-legend-blue">{item.phase}</h3>
                    <p className="text-sm text-gray-600">{item.date}</p>
                  </div>
                  {item.status === 'active' && (
                    <Badge className="bg-legend-emerald text-white">Active Now</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Eligibility Criteria */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-legend-blue flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Business Eligibility Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">What Qualifies As A Local Business?</h3>
                  <p className="text-sm text-blue-700">
                    To participate in the Denver Local Legends Awards, a business must be both 
                    <strong> Independent</strong> and <strong>Locally Owned</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {eligibilityCriteria.map((criteria, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-legend-gold rounded-full flex items-center justify-center text-legend-blue font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-legend-blue mb-2">{criteria.title}</h3>
                    <p className="text-gray-700">{criteria.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Judging Process */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-legend-blue flex items-center">
              <Award className="w-5 h-5 mr-2" />
              How Winners Are Determined
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-legend-gold/10 rounded-lg">
                <div className="w-12 h-12 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-legend-blue" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">100% Public Vote</h3>
                <p className="text-sm text-gray-600">
                  Winners are determined entirely by community voting. No judges, no panels - just the voice of Denver.
                </p>
              </div>
              
              <div className="text-center p-6 bg-legend-emerald/10 rounded-lg">
                <div className="w-12 h-12 bg-legend-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">Fair & Transparent</h3>
                <p className="text-sm text-gray-600">
                  Advanced fraud detection ensures every vote counts and the results reflect genuine community preference.
                </p>
              </div>
              
              <div className="text-center p-6 bg-legend-blue/10 rounded-lg">
                <div className="w-12 h-12 bg-legend-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">Most Votes Wins</h3>
                <p className="text-sm text-gray-600">
                  The business with the most votes at the end of voting period in each category is declared the winner.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-legend-blue">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-gray-700">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Legal & Rules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-legend-blue">Contest Rules & Legal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <h3 className="font-semibold text-legend-blue mb-2">Contest Period</h3>
                <p>The 2025 Denver Local Legends Awards contest begins September 1, 2025 and ends October 16, 2025 at 11:59 PM MST.</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-legend-blue mb-2">Eligibility</h3>
                <p>Open to all businesses meeting the local and independent criteria outlined above. Employees and immediate family members of contest organizers are eligible to participate.</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-legend-blue mb-2">Prize Information</h3>
                <p>Total prize budget of $2,000 distributed through weekly drawings for nominators and voters. No purchase necessary to win. Prize values vary.</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-legend-blue mb-2">Fraud Prevention</h3>
                <p>Vote manipulation, bot voting, or other fraudulent activities will result in disqualification. Contest organizers reserve the right to investigate suspicious voting patterns.</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-legend-blue mb-2">Data & Privacy</h3>
                <p>Participant information is used solely for contest administration and opt-in communications. See our Privacy Policy for full details.</p>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-legend-blue">
                <p className="text-sm font-semibold text-legend-blue">
                  NOTE: We reserve the right to update and/or clarify these guidelines at our own discretion and without notice. Check back for updates.
                </p>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                For complete contest rules, terms of participation, and legal documentation:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline">Download Contest Rules (PDF)</Button>
                <Button variant="outline">View Privacy Policy</Button>
                <Button variant="outline">Terms of Service</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-legend-blue">
          <CardHeader>
            <CardTitle className="text-legend-blue">Contact & Support</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-legend-blue mb-4">General Inquiries</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-legend-gold" />
                    <span>info@locallegendsdenver.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-legend-gold" />
                    <span>(303) 997-3901</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-legend-gold" />
                    <span>Denver, Colorado</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-legend-blue mb-4">Organized By</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                    <span className="font-semibold text-legend-gold">Go Local Denver</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-legend-gold rounded-full"></div>
                    <span className="font-semibold text-legend-gold">303 Pulse</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Supporting Denver's local business community since 2022, connecting residents 
                  with the independently owned businesses that make our city unique.
                </p>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                <Mail className="w-4 h-4 mr-2" />
                Contact Our Team
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
