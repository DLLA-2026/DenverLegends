import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { BUSINESS_CATEGORIES, SPECIAL_AWARDS, getCategoryById, getSpecialAwardById } from '@/lib/constants';
import { Trophy, Crown, Medal, Star, MapPin, Phone, Globe, Download, Filter, Search } from 'lucide-react';

interface Winner {
  id: string;
  name: string;
  category: string;
  neighborhood: string | null;
  description: string | null;
  contactInfo: string | null;
  voteCount: number;
  rank: number;
}

export default function Winners() {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - in real app, this would come from API
  const mockWinners: Winner[] = [
    {
      id: '1',
      name: 'Snooze, an A.M. Eatery',
      category: 'restaurant',
      neighborhood: 'Capitol Hill',
      description: 'Creative breakfast and lunch spot known for signature pancakes and pineapple upside down pancakes.',
      contactInfo: '(303) 297-0700',
      voteCount: 1247,
      rank: 1
    },
    {
      id: '2',
      name: 'Denver Biscuit Company',
      category: 'restaurant',
      neighborhood: 'Glendale',
      description: 'Southern comfort food featuring house-made biscuits and creative breakfast combinations.',
      contactInfo: '(303) 377-7900',
      voteCount: 1098,
      rank: 2
    },
    // Add more mock winners...
  ];

  const filteredWinners = mockWinners.filter(winner => {
    const matchesCategory = selectedCategory === 'all' || winner.category === selectedCategory;
    const matchesSearch = winner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (winner.neighborhood && winner.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-legend-gold" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Trophy className="w-6 h-6 text-orange-600" />;
      default:
        return <Star className="w-6 h-6 text-legend-blue" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-legend-gold text-legend-blue';
      case 2:
        return 'bg-gray-100 text-gray-800';
      case 3:
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-legend-blue text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Trophy className="w-12 h-12 text-legend-gold mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-legend-blue mb-4">
            Local Legends Winners Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating Denver's most loved local businesses chosen by the community
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex gap-4 items-center w-full md:w-auto">
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2024" disabled>2024 (Coming Soon)</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {BUSINESS_CATEGORIES.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                    {SPECIAL_AWARDS.map((award) => (
                      <SelectItem key={award.id} value={award.id}>
                        {award.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-4 items-center w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search winners..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Winner Categories Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Crown className="w-8 h-8 text-legend-gold mx-auto mb-2" />
              <div className="text-2xl font-bold text-legend-blue">14</div>
              <div className="text-sm text-gray-600">Category Winners</div>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Star className="w-8 h-8 text-legend-emerald mx-auto mb-2" />
              <div className="text-2xl font-bold text-legend-blue">4</div>
              <div className="text-sm text-gray-600">Special Awards</div>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Trophy className="w-8 h-8 text-warm-coral mx-auto mb-2" />
              <div className="text-2xl font-bold text-legend-blue">52,847</div>
              <div className="text-sm text-gray-600">Total Votes</div>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Medal className="w-8 h-8 text-legend-blue mx-auto mb-2" />
              <div className="text-2xl font-bold text-legend-blue">1,245</div>
              <div className="text-sm text-gray-600">Nominees</div>
            </CardContent>
          </Card>
        </div>

        {/* Winners Grid */}
        {filteredWinners.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Winners Found</h3>
              <p className="text-gray-500">
                Try adjusting your filters or search terms to find winners.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWinners.map((winner) => {
              const category = getCategoryById(winner.category) || getSpecialAwardById(winner.category);
              
              return (
                <Card key={winner.id} className="relative overflow-hidden">
                  {/* Rank Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className={`${getRankColor(winner.rank)} flex items-center space-x-1`}>
                      {getRankIcon(winner.rank)}
                      <span className="ml-1">
                        {winner.rank === 1 ? 'Winner' : `#${winner.rank}`}
                      </span>
                    </Badge>
                  </div>

                  {/* Winner Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-legend-gold/20 to-legend-blue/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        {category && (
                          <>
                            <category.icon className="w-12 h-12 text-legend-blue mx-auto mb-2" />
                            <Badge className={`${'color' in category ? category.color : 'bg-legend-blue'} text-white`}>
                              {category.name}
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Local Legend Badge */}
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-legend-gold text-legend-blue font-bold">
                        <Crown className="w-3 h-3 mr-1" />
                        LOCAL LEGEND
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-legend-blue flex items-center justify-between">
                      <span>{winner.name}</span>
                      <div className="text-sm font-normal text-gray-600">
                        {winner.voteCount.toLocaleString()} votes
                      </div>
                    </CardTitle>
                    {winner.neighborhood && (
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-1" />
                        {winner.neighborhood}
                      </div>
                    )}
                  </CardHeader>

                  <CardContent>
                    {winner.description && (
                      <p className="text-gray-700 mb-4 text-sm">{winner.description}</p>
                    )}

                    {/* Contact Information */}
                    <div className="space-y-2 mb-4">
                      {winner.contactInfo && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{winner.contactInfo}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Globe className="w-4 h-4 mr-2" />
                        Visit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <MapPin className="w-4 h-4 mr-2" />
                        Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Download Winners Report */}
        <Card className="mt-12 border-legend-gold">
          <CardContent className="p-8 text-center">
            <Download className="w-12 h-12 text-legend-gold mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-legend-blue mb-4">
              2025 Denver Local Legends Report
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Download the complete report featuring all winners, statistics, and insights about 
              Denver's local business community.
            </p>
            <Button size="lg" className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
              <Download className="w-5 h-5 mr-2" />
              Download Full Report (PDF)
            </Button>
          </CardContent>
        </Card>

        {/* Future Years Teaser */}
        <Card className="mt-8 bg-legend-blue text-white">
          <CardContent className="p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-4">Stay Tuned for 2026</h3>
            <p className="text-gray-200 mb-6">
              The Denver Local Legends Awards will return next year. Be the first to know when 
              nominations open and help us celebrate even more amazing local businesses.
            </p>
            <Button variant="outline" className="border-legend-gold text-legend-gold hover:bg-legend-gold hover:text-legend-blue">
              Get Notified
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
