import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { 
  Trophy, Calendar, Clock, MapPin, Users, Ticket, CheckCircle, 
  Music, Utensils, Camera, Gift, Star, Crown, Award, Mail, 
  Phone, Gavel, CreditCard, User, DollarSign
} from 'lucide-react';

const rsvpSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  ticketType: z.string().min(1, 'Please select a ticket type'),
  ticketQuantity: z.number().min(1, 'Please select number of tickets').max(4, 'Maximum 4 tickets per order'),
  dietaryRestrictions: z.string().optional(),
  company: z.string().optional(),
});

type RSVPForm = z.infer<typeof rsvpSchema>;

interface CampaignSettings {
  showcaseEventDate: string | null;
  showcaseEventVenue: string | null;
}

export default function Showcase() {
  const [isRSVPDialogOpen, setIsRSVPDialogOpen] = useState(false);
  const [selectedTicketType, setSelectedTicketType] = useState<string>('');
  const { toast } = useToast();

  const { data: campaignSettings } = useQuery<CampaignSettings>({
    queryKey: ['/api/campaign-settings'],
  });

  const form = useForm<RSVPForm>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      ticketType: '',
      ticketQuantity: 1,
      dietaryRestrictions: '',
      company: '',
    },
  });

  const rsvpMutation = useMutation({
    mutationFn: async (data: RSVPForm) => {
      // In a real implementation, this would handle RSVP/ticket purchase
      return await apiRequest('POST', '/api/event-rsvp', data);
    },
    onSuccess: () => {
      setIsRSVPDialogOpen(false);
      form.reset();
      toast({
        title: "RSVP Confirmed!",
        description: "You'll receive a confirmation email with event details shortly.",
      });
    },
    onError: (error) => {
      toast({
        title: "RSVP Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: RSVPForm) => {
    rsvpMutation.mutate(data);
  };

  const ticketTypes = [
    {
      id: 'general',
      name: 'General Admission',
      price: 75,
      description: 'Includes dinner, beverages, and award ceremony',
      available: true
    },
    {
      id: 'nominee-free',
      name: 'Nominee (Free)',
      price: 0,
      description: 'Free admission for nominees + 1 guest',
      available: true
    },
    {
      id: 'winner-premium',
      name: 'Winner Premium',
      price: 0,
      description: 'Winners receive 2 additional free tickets',
      available: true
    }
  ];

  const eventProgram = [
    { time: '6:00 PM', activity: 'Doors Open & Networking', icon: Users },
    { time: '6:30 PM', activity: 'Welcome Cocktail Reception', icon: Utensils },
    { time: '7:00 PM', activity: 'Dinner Service Begins', icon: Utensils },
    { time: '7:30 PM', activity: 'Welcome Remarks', icon: Users },
    { time: '8:00 PM', activity: 'Award Presentations', icon: Trophy },
    { time: '9:00 PM', activity: 'Live Entertainment', icon: Music },
    { time: '9:30 PM', activity: 'Silent Auction Closes', icon: Gavel },
    { time: '10:00 PM', activity: 'After Party & Networking', icon: Star }
  ];

  const eventIncludes = [
    { item: 'Premium catering & beverages', icon: Utensils },
    { item: 'Live music & entertainment', icon: Music },
    { item: 'Award presentations & networking', icon: Trophy },
    { item: 'Silent auction supporting local nonprofits', icon: Gift },
    { item: 'Professional photography', icon: Camera },
    { item: 'Commemorative event program', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Trophy className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-6">
            Awards Showcase Event
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Join us for an elegant evening celebrating Denver's finest local businesses at the Denver Art Museum
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={isRSVPDialogOpen} onOpenChange={setIsRSVPDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                  <Ticket className="w-5 h-5 mr-2" />
                  Get Tickets
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-legend-blue">Reserve Your Tickets</DialogTitle>
                  <DialogDescription>
                    Secure your spot at Denver's premier local business celebration
                  </DialogDescription>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="(303) 555-0123" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="ticketType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ticket Type *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select ticket type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {ticketTypes.map((ticket) => (
                                  <SelectItem key={ticket.id} value={ticket.id}>
                                    {ticket.name} - ${ticket.price}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="ticketQuantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Quantity *</FormLabel>
                            <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue="1">
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">1 Ticket</SelectItem>
                                <SelectItem value="2">2 Tickets</SelectItem>
                                <SelectItem value="3">3 Tickets</SelectItem>
                                <SelectItem value="4">4 Tickets</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company/Organization (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Your company name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dietaryRestrictions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dietary Restrictions (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Vegetarian, gluten-free, etc." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400"
                      disabled={rsvpMutation.isPending}
                    >
                      {rsvpMutation.isPending ? 'Processing...' : 'Reserve Tickets'}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
            
            <Button size="lg" variant="outline" className="border-legend-blue text-legend-blue hover:bg-legend-blue hover:text-white">
              Download Event Details
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Event Details */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Event Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">Saturday, March 15th, 2025</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">6:00 PM - 10:00 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">
                    {campaignSettings?.showcaseEventVenue || 'Denver Art Museum'}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-legend-gold" />
                  <span className="text-gray-700">150 Guests • Semi-formal attire</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-legend-gold">
              <CardHeader>
                <CardTitle className="text-legend-blue">What's Included</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventIncludes.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-legend-emerald rounded-full flex items-center justify-center">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-700">{item.item}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Ticket className="w-5 h-5 mr-2" />
                  Ticket Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ticketTypes.map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold text-legend-blue">{ticket.name}</h3>
                        <p className="text-sm text-gray-600">{ticket.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-legend-gold">
                          ${ticket.price}
                        </div>
                        {ticket.available && (
                          <Badge className="bg-legend-emerald text-white text-xs">Available</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-1">Free for Nominees & Winners</h4>
                      <p className="text-sm text-blue-700">
                        All nominees receive free admission plus one guest. Winners get 2 additional tickets.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Event Program & Venue */}
          <div className="space-y-8">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Elegant awards ceremony venue with formal dining setup" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover" 
              />
              <div className="absolute -bottom-6 -left-6 bg-legend-gold rounded-xl p-6 text-legend-blue">
                <div className="text-center">
                  <div className="text-2xl font-bold">$75</div>
                  <div className="text-sm">General Admission</div>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Event Program
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventProgram.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4">
                        <div className="w-16 text-sm font-semibold text-legend-blue">
                          {item.time}
                        </div>
                        <div className="w-8 h-8 bg-legend-gold/20 rounded-full flex items-center justify-center">
                          <Icon className="w-4 h-4 text-legend-blue" />
                        </div>
                        <span className="text-gray-700 flex-1">{item.activity}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-warm-coral">
              <CardHeader>
                <CardTitle className="text-warm-coral flex items-center">
                  <Gavel className="w-5 h-5 mr-2" />
                  Silent Auction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Support local nonprofits through our silent auction featuring donated items from 
                  local businesses including gift baskets, services, and unique experiences.
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-warm-coral/10 rounded-lg">
                    <div className="text-xl font-bold text-warm-coral">$5,000</div>
                    <div className="text-sm text-gray-600">Expected Revenue</div>
                  </div>
                  <div className="p-3 bg-legend-emerald/10 rounded-lg">
                    <div className="text-xl font-bold text-legend-emerald">Online</div>
                    <div className="text-sm text-gray-600">Bidding Platform</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Venue & Logistics */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-legend-blue text-center">
              Venue & Event Logistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-legend-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">Location</h3>
                <p className="text-gray-700 text-sm">
                  Denver Art Museum<br />
                  100 W 14th Ave Pkwy<br />
                  Denver, CO 80204
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-legend-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">Parking</h3>
                <p className="text-gray-700 text-sm">
                  Complimentary valet parking<br />
                  Available from 5:30 PM<br />
                  Street parking also available
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-legend-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-legend-blue" />
                </div>
                <h3 className="font-semibold text-legend-blue mb-2">Dress Code</h3>
                <p className="text-gray-700 text-sm">
                  Semi-formal attire<br />
                  Business professional to<br />
                  cocktail attire preferred
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sponsor Recognition */}
        <Card className="mb-12 bg-legend-blue text-white">
          <CardContent className="p-8 text-center">
            <h2 className="font-serif text-3xl font-bold mb-4">
              Event Sponsors
            </h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              This celebration is made possible by our generous sponsors who champion Denver's local business community
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl p-4 flex items-center justify-center h-20">
                <span className="text-legend-blue font-semibold text-sm">Venue Partner</span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-center justify-center h-20">
                <span className="text-legend-blue font-semibold text-sm">Beverage Sponsor</span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-center justify-center h-20">
                <span className="text-legend-blue font-semibold text-sm">Media Partner</span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-center justify-center h-20">
                <span className="text-legend-blue font-semibold text-sm">Photo Booth</span>
              </div>
            </div>

            <Button variant="outline" className="border-legend-gold text-legend-gold hover:bg-legend-gold hover:text-legend-blue">
              Become an Event Sponsor
            </Button>
          </CardContent>
        </Card>

        {/* Contact & Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-legend-blue text-center">
              Questions About the Event?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-6">
              Our team is here to help with any questions about tickets, accommodations, or event details.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5 text-legend-gold" />
                <span>events@locallegendsdenver.com</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-5 h-5 text-legend-gold" />
                <span>(303) 555-EVENT</span>
              </div>
            </div>

            <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
              <Mail className="w-4 h-4 mr-2" />
              Contact Event Team
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
