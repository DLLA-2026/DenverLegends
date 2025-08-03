import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { BUSINESS_CATEGORIES, SPECIAL_AWARDS, DENVER_NEIGHBORHOODS } from '@/lib/constants';
import { Heart, Gift, Award, CheckCircle, Info } from 'lucide-react';

const nominationSchema = z.object({
  firstName: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  newsletterOptIn: z.boolean().default(false),
  businessName: z.string().min(1, 'Business name is required'),
  category: z.string().min(1, 'Please select a category'),
  neighborhood: z.string().optional(),
  contactInfo: z.string().optional(),
  reason: z.string().max(200, 'Reason must be 200 characters or less').optional(),
  isSpecialAward: z.boolean().default(false),
  specialAwardType: z.string().optional(),
});

type NominationForm = z.infer<typeof nominationSchema>;

export default function Nominate() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<NominationForm>({
    resolver: zodResolver(nominationSchema),
    defaultValues: {
      firstName: '',
      email: '',
      newsletterOptIn: false,
      businessName: '',
      category: '',
      neighborhood: '',
      contactInfo: '',
      reason: '',
      isSpecialAward: false,
      specialAwardType: '',
    },
  });

  const createNomination = useMutation({
    mutationFn: async (data: NominationForm) => {
      // First create or get user
      const userResponse = await apiRequest('POST', '/api/users', {
        email: data.email,
        firstName: data.firstName,
        newsletterOptIn: data.newsletterOptIn,
      });
      const user = await userResponse.json();

      // Then create nomination
      if (data.isSpecialAward && data.specialAwardType) {
        return await apiRequest('POST', '/api/special-nominations', {
          businessName: data.businessName,
          category: data.category,
          neighborhood: data.neighborhood,
          contactInfo: data.contactInfo,
          userId: user.id,
          awardType: data.specialAwardType,
          reason: data.reason,
        });
      } else {
        return await apiRequest('POST', '/api/nominations', {
          businessName: data.businessName,
          category: data.category,
          neighborhood: data.neighborhood,
          contactInfo: data.contactInfo,
          userId: user.id,
          reason: data.reason,
        });
      }
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Nomination Submitted!",
        description: "Thank you for supporting local business. You've been entered to win prizes!",
      });
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['/api/nominations/recent'] });
      queryClient.invalidateQueries({ queryKey: ['/api/campaign-settings'] });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: NominationForm) => {
    createNomination.mutate(data);
  };

  const reasonLength = form.watch('reason')?.length || 0;
  const isSpecialAward = form.watch('isSpecialAward');

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center border-legend-gold shadow-xl">
            <CardContent className="pt-8 pb-8">
              <CheckCircle className="w-16 h-16 text-legend-emerald mx-auto mb-6" />
              <h1 className="font-serif text-3xl font-bold text-legend-blue mb-4">
                Thank You for Your Nomination!
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                Your nomination has been submitted and is under review. You've been automatically 
                entered into our prize drawing for a chance to win $100 in local gift cards!
              </p>
              
              <div className="bg-legend-gold/10 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-legend-blue mb-3">What happens next?</h3>
                <ul className="text-left space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-legend-emerald rounded-full mt-2"></div>
                    <span>We'll review your nomination within 24-48 hours</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-legend-emerald rounded-full mt-2"></div>
                    <span>Approved businesses will be added to the voting ballot</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-legend-emerald rounded-full mt-2"></div>
                    <span>The business will receive an email with their claim code</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-legend-emerald rounded-full mt-2"></div>
                    <span>You'll be notified if you win any prizes!</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => {
                    setIsSubmitted(false);
                    form.reset();
                  }}
                  variant="outline"
                  className="border-legend-blue text-legend-blue hover:bg-legend-blue hover:text-white"
                >
                  Nominate Another Business
                </Button>
                <Button 
                  onClick={() => window.location.href = '/vote'}
                  className="bg-legend-gold text-legend-blue hover:bg-yellow-400"
                >
                  Start Voting
                </Button>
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
          <Heart className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            Who's Your Favorite Local Spot in Denver?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Nominate a business you love for the 2025 Denver Local Legends Awards™ and help them get the recognition they deserve. Winners will be featured in the official Denver Local Legends Magazine™ and celebrated citywide.
          </p>
        </div>

        {/* What We're Looking For Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="border-legend-gold/20 bg-gradient-to-br from-legend-gold/5 to-transparent">
            <CardContent className="p-8">
              <h2 className="font-serif text-2xl font-bold text-legend-blue mb-4 text-center">
                What We're Looking For:
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                We're spotlighting independently owned businesses that make Denver shine—from neighborhood cafés to trusted contractors, family-run retailers, wellness studios, barbers, bakeries, and beyond. If they make you feel like a regular, they belong here.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue">Nomination Form</CardTitle>
                <CardDescription>
                  Help us discover Denver's most loved local businesses
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Eligibility Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-2">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-blue-800 mb-2">What Qualifies As A Local Business?</h3>
                      <p className="text-sm text-blue-700">
                        <strong>INDEPENDENT:</strong> Owner has full decision-making authority, with majority of outlets in/around Denver.<br/>
                        <strong>LOCALLY OWNED:</strong> Privately held, owners are Colorado residents, registered in Colorado with no corporate HQ outside the state.
                      </p>
                    </div>
                  </div>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-legend-blue">Your Information</h3>
                      
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Your first name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormDescription>
                              Required for prize eligibility and voting
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="newsletterOptIn"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm">
                                Send me updates about the awards and local business news
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Business Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-legend-blue">Business Information</h3>
                      
                      <FormField
                        control={form.control}
                        name="businessName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter the business name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="isSpecialAward"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm font-medium">
                                This is for a Special Recognition Award
                              </FormLabel>
                              <FormDescription>
                                Check this if you're nominating for Hidden Gem, Legacy Legend, Rising Star, or Community Champion
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />

                      {isSpecialAward ? (
                        <FormField
                          control={form.control}
                          name="specialAwardType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Special Award Category *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select special award type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {SPECIAL_AWARDS.map((award) => (
                                    <SelectItem key={award.id} value={award.id}>
                                      {award.name} - {award.description}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      ) : (
                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Business Category *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a category" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {BUSINESS_CATEGORIES.map((category) => (
                                    <SelectItem key={category.id} value={category.id}>
                                      {category.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}

                      <FormField
                        control={form.control}
                        name="neighborhood"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Neighborhood/Location</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select neighborhood (optional)" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {DENVER_NEIGHBORHOODS.map((neighborhood) => (
                                  <SelectItem key={neighborhood} value={neighborhood}>
                                    {neighborhood}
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
                        name="contactInfo"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Contact Info (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Phone, website, or social media" {...field} />
                            </FormControl>
                            <FormDescription>
                              Helps us verify and contact the business
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Why You Love Them</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us what makes this business special..."
                                className="min-h-[100px]"
                                {...field}
                              />
                            </FormControl>
                            <div className="flex justify-between items-center">
                              <FormDescription>
                                Share what makes this business a Local Legend
                              </FormDescription>
                              <div className="text-sm text-gray-500">
                                {reasonLength}/200
                              </div>
                            </div>
                            <Progress value={(reasonLength / 200) * 100} className="h-1" />
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400 py-6 text-lg font-semibold"
                      disabled={createNomination.isPending}
                    >
                      {createNomination.isPending ? (
                        'Submitting...'
                      ) : (
                        <>
                          <Heart className="w-5 h-5 mr-2" />
                          Submit Nomination
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Incentives */}
            <Card className="border-legend-gold">
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Gift className="w-5 h-5 mr-2" />
                  Prize Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-legend-gold/10 rounded-lg">
                    <h3 className="font-bold text-legend-blue text-lg">$100</h3>
                    <p className="text-sm text-gray-600">Local Gift Card Pack</p>
                  </div>
                  
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Every nomination = entry to win</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Weekly winner announcements</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-legend-emerald rounded-full"></div>
                      <span>Grand prize for most engaged voter</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Progress Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue">Campaign Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Total Nominations</span>
                      <span className="font-semibold">2,847</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Categories Covered</span>
                      <span className="font-semibold">14/14</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Special Awards Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-legend-blue flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Special Awards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {SPECIAL_AWARDS.map((award) => (
                    <div key={award.id} className="text-sm">
                      <div className="font-semibold text-legend-blue">{award.name.replace(' Award', '')}</div>
                      <div className="text-gray-600">{award.description}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
