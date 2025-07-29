import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { BUSINESS_CATEGORIES, SPECIAL_AWARDS, getCategoryById, getSpecialAwardById } from '@/lib/constants';
import { Vote, Search, Grid, List, Trophy, Flame, Share2, Mail } from 'lucide-react';
import CategoryCard from '@/components/category-card';

interface Business {
  id: string;
  name: string;
  category: string;
  neighborhood: string | null;
  description: string | null;
  voteCount: number;
}

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  firstName: z.string().optional(),
});

type EmailForm = z.infer<typeof emailSchema>;

export default function VotePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSpecialAward, setSelectedSpecialAward] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [emailCaptured, setEmailCaptured] = useState(false);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const emailForm = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: '',
      firstName: '',
    },
  });

  // Get leaderboard data for selected category
  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery<Business[]>({
    queryKey: ['/api/leaderboard', selectedCategory],
    enabled: !!selectedCategory,
  });

  // Get special award leaderboard
  const { data: specialLeaderboard, isLoading: specialLeaderboardLoading } = useQuery<Business[]>({
    queryKey: ['/api/special-leaderboard', selectedSpecialAward],
    enabled: !!selectedSpecialAward,
  });

  // Vote mutation
  const voteMutation = useMutation({
    mutationFn: async ({ businessId, category, awardType }: { businessId: string; category?: string; awardType?: string }) => {
      if (!userEmail) {
        throw new Error('Email required to vote');
      }

      // Get or create user
      const userResponse = await apiRequest('POST', '/api/users', {
        email: userEmail,
      });
      const user = await userResponse.json();

      // Cast vote
      if (awardType) {
        return await apiRequest('POST', '/api/special-votes', {
          businessId,
          userId: user.id,
          awardType,
        });
      } else {
        return await apiRequest('POST', '/api/votes', {
          businessId,
          userId: user.id,
          category,
        });
      }
    },
    onSuccess: () => {
      toast({
        title: "Vote Cast!",
        description: "Thank you for supporting local business!",
      });
      // Refresh leaderboard
      if (selectedCategory) {
        queryClient.invalidateQueries({ queryKey: ['/api/leaderboard', selectedCategory] });
      }
      if (selectedSpecialAward) {
        queryClient.invalidateQueries({ queryKey: ['/api/special-leaderboard', selectedSpecialAward] });
      }
    },
    onError: (error) => {
      toast({
        title: "Vote Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleVote = (businessId: string, category?: string, awardType?: string) => {
    if (!emailCaptured) {
      setIsEmailDialogOpen(true);
      return;
    }
    voteMutation.mutate({ businessId, category, awardType });
  };

  const handleEmailSubmit = (data: EmailForm) => {
    setUserEmail(data.email);
    setEmailCaptured(true);
    setIsEmailDialogOpen(false);
    toast({
      title: "Email Captured!",
      description: "You can now vote in all categories. Your votes help support local business!",
    });
  };

  const filteredCategories = BUSINESS_CATEGORIES.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSpecialAwards = SPECIAL_AWARDS.filter(award =>
    award.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Vote className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            Vote by Category
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose a category below to see nominees and cast your daily vote
          </p>

          {/* Stats Bar */}
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-legend-blue">2,847</div>
                <div className="text-sm text-gray-600">Total Nominees</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-legend-blue">18</div>
                <div className="text-sm text-gray-600">Categories</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-legend-blue">18,592</div>
                <div className="text-sm text-gray-600">Votes Cast Today</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-legend-emerald">15</div>
                <div className="text-sm text-gray-600">Days Left</div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Selection Interface */}
        {!selectedCategory && !selectedSpecialAward && (
          <>
            {/* Filter Bar */}
            <div className="mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <Tabs defaultValue="all" className="w-full md:w-auto">
                      <TabsList>
                        <TabsTrigger value="all">All Categories</TabsTrigger>
                        <TabsTrigger value="business">Business</TabsTrigger>
                        <TabsTrigger value="special">Special Awards</TabsTrigger>
                      </TabsList>
                    </Tabs>
                    
                    <div className="flex gap-4 items-center w-full md:w-auto">
                      <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          placeholder="Search categories..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          variant={viewMode === 'grid' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setViewMode('grid')}
                        >
                          <Grid className="w-4 h-4" />
                        </Button>
                        <Button
                          variant={viewMode === 'list' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setViewMode('list')}
                        >
                          <List className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Business Categories */}
            <div className="mb-12">
              <h2 className="font-serif text-2xl font-bold text-legend-blue mb-6">Business Categories</h2>
              <div className={viewMode === 'grid' 
                ? "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6" 
                : "space-y-4"
              }>
                {filteredCategories.map((category) => (
                  <div key={category.id} onClick={() => setSelectedCategory(category.id)}>
                    <CategoryCard 
                      categoryId={category.id} 
                      nomineeCount={Math.floor(Math.random() * 200) + 50}
                      onVote={() => setSelectedCategory(category.id)}
                      className="cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Special Awards */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-legend-blue mb-6">Special Recognition Awards</h2>
              <div className="bg-gradient-legend rounded-3xl p-8 text-white">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {filteredSpecialAwards.map((award) => {
                    const Icon = award.icon;
                    return (
                      <div 
                        key={award.id} 
                        className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center cursor-pointer hover:bg-white/30 transition-colors"
                        onClick={() => setSelectedSpecialAward(award.id)}
                      >
                        <Icon className="w-8 h-8 mx-auto mb-3" />
                        <h4 className="font-semibold mb-2">{award.name.replace(' Award', '')}</h4>
                        <p className="text-sm opacity-90 mb-3">{award.description}</p>
                        <Button 
                          size="sm" 
                          variant="secondary"
                          className="bg-white/20 hover:bg-white/30 text-white border-0"
                        >
                          Vote Now
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Voting Interface for Selected Category */}
        {(selectedCategory || selectedSpecialAward) && (
          <div className="space-y-6">
            {/* Back Button and Category Header */}
            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedSpecialAward(null);
                }}
              >
                ← Back to Categories
              </Button>
              
              <div className="text-center">
                {selectedCategory && (
                  <h2 className="font-serif text-3xl font-bold text-legend-blue">
                    {getCategoryById(selectedCategory)?.name} Category
                  </h2>
                )}
                {selectedSpecialAward && (
                  <h2 className="font-serif text-3xl font-bold text-legend-blue">
                    {getSpecialAwardById(selectedSpecialAward)?.name}
                  </h2>
                )}
              </div>
              
              <div></div>
            </div>

            {/* Business Cards */}
            {((selectedCategory && leaderboard) || (selectedSpecialAward && specialLeaderboard)) && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {((selectedCategory ? leaderboard : specialLeaderboard) || []).map((business, index) => (
                  <Card key={business.id} className="relative">
                    {index < 3 && (
                      <div className="absolute -top-2 -right-2 z-10">
                        <Badge className="bg-legend-gold text-legend-blue">
                          <Trophy className="w-3 h-3 mr-1" />
                          Top {index + 1}
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader>
                      <CardTitle className="text-legend-blue flex items-center justify-between">
                        <span>{business.name}</span>
                        {business.voteCount > 50 && (
                          <Flame className="w-5 h-5 text-orange-500" />
                        )}
                      </CardTitle>
                      {business.neighborhood && (
                        <p className="text-sm text-gray-600">{business.neighborhood}</p>
                      )}
                    </CardHeader>
                    
                    <CardContent>
                      {business.description && (
                        <p className="text-gray-700 mb-4 text-sm">{business.description}</p>
                      )}
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Current Votes</span>
                          <span className="font-semibold">{business.voteCount}</span>
                        </div>
                        <Progress value={Math.min((business.voteCount / 100) * 100, 100)} className="h-2" />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 bg-legend-gold text-legend-blue hover:bg-yellow-400"
                          onClick={() => handleVote(business.id, selectedCategory || undefined, selectedSpecialAward || undefined)}
                          disabled={voteMutation.isPending}
                        >
                          <Vote className="w-4 h-4 mr-2" />
                          Vote Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {((selectedCategory && leaderboardLoading) || (selectedSpecialAward && specialLeaderboardLoading)) && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-16 bg-gray-300 rounded mb-4"></div>
                      <div className="h-8 bg-gray-300 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Email Capture Dialog */}
        <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-legend-blue">Enter Your Email to Vote</DialogTitle>
              <DialogDescription>
                We need your email to prevent duplicate voting and to notify you about prizes and winners.
              </DialogDescription>
            </DialogHeader>
            
            <Form {...emailForm}>
              <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-4">
                <FormField
                  control={emailForm.control}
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
                  control={emailForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400">
                  <Mail className="w-4 h-4 mr-2" />
                  Continue to Vote
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
