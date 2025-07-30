import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Crown, Download, Share2, BarChart3, Users, Star, CheckCircle, Gift, Megaphone } from 'lucide-react';

const claimSchema = z.object({
  businessId: z.string().min(1, 'Business ID is required'),
  claimCode: z.string().min(1, 'Claim code is required').toUpperCase(),
});

type ClaimForm = z.infer<typeof claimSchema>;

interface Business {
  id: string;
  name: string;
  category: string;
  neighborhood: string | null;
  description: string | null;
  claimed: boolean;
  claimCode: string | null;
  verified: boolean;
}

export default function Claim() {
  const [claimedBusiness, setClaimedBusiness] = useState<Business | null>(null);
  const { toast } = useToast();

  const form = useForm<ClaimForm>({
    resolver: zodResolver(claimSchema),
    defaultValues: {
      businessId: '',
      claimCode: '',
    },
  });

  const claimMutation = useMutation({
    mutationFn: async (data: ClaimForm) => {
      const response = await apiRequest('POST', '/api/businesses/claim', data);
      return await response.json();
    },
    onSuccess: (business) => {
      setClaimedBusiness(business);
      toast({
        title: "Business Claimed Successfully!",
        description: "You now have access to your nominee dashboard and toolkit.",
      });
    },
    onError: (error) => {
      toast({
        title: "Claim Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ClaimForm) => {
    claimMutation.mutate(data);
  };

  if (claimedBusiness) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Header */}
          <div className="text-center mb-12">
            <CheckCircle className="w-16 h-16 text-legend-emerald mx-auto mb-4" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
              Congratulations!
            </h1>
            <p className="text-xl text-gray-600">
              You've successfully claimed <strong>{claimedBusiness.name}</strong>
            </p>
            <Badge className="mt-4 bg-legend-gold text-legend-blue text-lg px-4 py-2">
              <Crown className="w-5 h-5 mr-2" />
              NOMINEE
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Business Dashboard */}
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Your Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-legend-gold/10 rounded-lg">
                    <div className="text-2xl font-bold text-legend-blue">247</div>
                    <div className="text-sm text-gray-600">Total Votes</div>
                  </div>
                  <div className="text-center p-4 bg-legend-emerald/10 rounded-lg">
                    <div className="text-2xl font-bold text-legend-emerald">#3</div>
                    <div className="text-sm text-gray-600">Category Rank</div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Category Competition</span>
                    <span className="font-semibold">Restaurant</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>1. Leading Restaurant</span>
                      <span>324 votes</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>2. Second Place</span>
                      <span>289 votes</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-legend-blue">
                      <span>3. {claimedBusiness.name}</span>
                      <span>247 votes</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-legend-blue text-white hover:bg-blue-800">
                  <Users className="w-4 h-4 mr-2" />
                  View Detailed Analytics
                </Button>
              </CardContent>
            </Card>

            {/* GoLocalDenver Profile */}
            <Card className="border-legend-gold">
              <CardHeader>
                <CardTitle className="text-legend-blue">Free Profile Upgrade</CardTitle>
                <CardDescription>
                  Claim your enhanced GoLocalDenver.com profile with code LEGEND100
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-legend-gold/10 rounded-lg p-4">
                  <h3 className="font-semibold text-legend-blue mb-2">What's Included:</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Premium business listing</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Customer review management</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Event promotion tools</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Analytics dashboard</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-legend-gold mb-2">LEGEND100</div>
                  <p className="text-sm text-gray-600 mb-4">Use this code at GoLocalDenver.com</p>
                  <Button className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400">
                    Claim Free Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Nominee Toolkit */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-legend-blue flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Nominee Toolkit
              </CardTitle>
              <CardDescription>
                Download everything you need to promote your nomination and encourage votes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                  <Share2 className="w-6 h-6" />
                  <span className="text-sm">Social Media Templates</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                  <Megaphone className="w-6 h-6" />
                  <span className="text-sm">Email Templates</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                  <Star className="w-6 h-6" />
                  <span className="text-sm">Nominee Badge</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                  <BarChart3 className="w-6 h-6" />
                  <span className="text-sm">QR Voting Code</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upgrade Options */}
          <Card className="mt-8 border-warm-coral">
            <CardHeader>
              <CardTitle className="text-warm-coral flex items-center">
                <Gift className="w-5 h-5 mr-2" />
                Visibility Boost Options
              </CardTitle>
              <CardDescription>
                Increase your chances of winning with premium promotional opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border rounded-lg hover:border-warm-coral transition-colors">
                  <h3 className="font-semibold text-legend-blue mb-2">Spotlight Ad</h3>
                  <div className="text-2xl font-bold text-warm-coral mb-2">$99</div>
                  <p className="text-sm text-gray-600 mb-4">Featured placement on voting page</p>
                  <Button variant="outline" className="border-warm-coral text-warm-coral hover:bg-warm-coral hover:text-white">
                    Learn More
                  </Button>
                </div>
                
                <div className="text-center p-6 border rounded-lg hover:border-warm-coral transition-colors">
                  <h3 className="font-semibold text-legend-blue mb-2">Email Feature</h3>
                  <div className="text-2xl font-bold text-warm-coral mb-2">$149</div>
                  <p className="text-sm text-gray-600 mb-4">Dedicated email to 5,000+ subscribers</p>
                  <Button variant="outline" className="border-warm-coral text-warm-coral hover:bg-warm-coral hover:text-white">
                    Learn More
                  </Button>
                </div>
                
                <div className="text-center p-6 border rounded-lg hover:border-warm-coral transition-colors">
                  <h3 className="font-semibold text-legend-blue mb-2">Founders Circle</h3>
                  <div className="text-2xl font-bold text-warm-coral mb-2">$299</div>
                  <p className="text-sm text-gray-600 mb-4">Annual membership with exclusive benefits</p>
                  <Button variant="outline" className="border-warm-coral text-warm-coral hover:bg-warm-coral hover:text-white">
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Crown className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            You've Been Nominated!
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Claim your business profile to access your nominee dashboard, promotional toolkit, and exclusive benefits
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Claim Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue">Claim Your Promotional Toolkit</CardTitle>
                <CardDescription>
                  Enter your business ID and claim code to access your nominee benefits
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="businessId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business ID</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your business ID" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="claimCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Claim Code</FormLabel>
                          <FormControl>
                            <Input placeholder="LEGEND" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400 py-6 text-lg font-semibold"
                      disabled={claimMutation.isPending}
                    >
                      {claimMutation.isPending ? 'Claiming...' : 'Claim Business'}
                    </Button>
                  </form>
                </Form>

                <Separator className="my-6" />

                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-4">
                    Don't have your claim code? Check your business email or contact us.
                  </p>
                  <Button variant="outline">
                    Contact Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Benefits Sidebar */}
          <div className="space-y-6">
            {/* Free Benefits */}
            <Card className="border-legend-emerald">
              <CardHeader>
                <CardTitle className="text-legend-emerald flex items-center">
                  <Gift className="w-5 h-5 mr-2" />
                  Free Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald mt-0.5" />
                    <span>GoLocalDenver.com profile with LEGEND100 code</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald mt-0.5" />
                    <span>Social media and email templates</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald mt-0.5" />
                    <span>Official nominee badge graphics</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald mt-0.5" />
                    <span>QR code for easy customer voting</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-legend-emerald mt-0.5" />
                    <span>Real-time vote tracking dashboard</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* How It Works */}
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue">How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-legend-gold rounded-full flex items-center justify-center text-xs font-bold text-legend-blue">1</div>
                    <span>Enter your business ID and claim code received via email</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-legend-gold rounded-full flex items-center justify-center text-xs font-bold text-legend-blue">2</div>
                    <span>Access your nominee dashboard and promotional tools</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-legend-gold rounded-full flex items-center justify-center text-xs font-bold text-legend-blue">3</div>
                    <span>Share with customers and track your votes in real-time</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Can't find your claim code or need assistance? Our team is here to help.
                </p>
                <Button variant="outline" className="w-full">
                  Get Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
