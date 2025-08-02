import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// Chart components commented out temporarily to avoid type issues
// import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Eye, MousePointer, BarChart3, Users, Calendar, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { useState } from 'react';

interface SponsorAnalytics {
  sponsor: {
    id: string;
    name: string;
    tier: string;
    logoUrl: string | null;
    websiteUrl: string | null;
    categorySponsorship: string | null;
  };
  totalViews: number;
  totalClicks: number;
  categoryViews: number;
  engagementRate: number;
}

interface SponsorEngagementSummary {
  totalViews: number;
  totalClicks: number;
  categoryViews: number;
  dailyBreakdown: Array<{
    date: string;
    views: number;
    clicks: number;
    engagement: number;
  }>;
}

const TIER_COLORS = {
  founding_partner: '#FFD700',
  presenting_sponsor: '#C0C0C0',
  category_sponsor: '#CD7F32',
  neighborhood_builder: '#4A90E2',
  community_connector: '#50C878'
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function PartnerAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30');
  const [selectedSponsor, setSelectedSponsor] = useState<string>('');

  const { data: allSponsorsAnalytics, isLoading: isLoadingAll } = useQuery<SponsorAnalytics[]>({
    queryKey: ['/api/sponsors/analytics', selectedPeriod],
  });

  const { data: sponsorSummary, isLoading: isLoadingSummary } = useQuery<SponsorEngagementSummary>({
    queryKey: ['/api/sponsors/engagement-summary', selectedSponsor, selectedPeriod],
    enabled: !!selectedSponsor,
  });

  const totalEngagement = allSponsorsAnalytics?.reduce((sum, sponsor) => 
    sum + sponsor.totalViews + sponsor.totalClicks + sponsor.categoryViews, 0
  ) || 0;

  const avgEngagementRate = allSponsorsAnalytics?.length 
    ? allSponsorsAnalytics.reduce((sum, sponsor) => sum + sponsor.engagementRate, 0) / allSponsorsAnalytics.length
    : 0;

  const topPerformingSponsor = allSponsorsAnalytics?.reduce((top, current) =>
    current.totalViews + current.totalClicks > (top?.totalViews + top?.totalClicks || 0) ? current : top
  );

  const tierDistribution = allSponsorsAnalytics?.reduce((acc, sponsor) => {
    acc[sponsor.sponsor.tier] = (acc[sponsor.sponsor.tier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(tierDistribution || {}).map(([tier, count]) => ({
    name: tier.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value: count,
    color: TIER_COLORS[tier as keyof typeof TIER_COLORS]
  }));

  if (isLoadingAll) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-legend-blue border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-legend-blue mb-2">Partner Analytics Dashboard</h1>
          <p className="text-gray-600">Track partner engagement and performance metrics</p>
          
          <div className="flex gap-4 mt-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedSponsor} onValueChange={setSelectedSponsor}>
              <SelectTrigger className="w-60">
                <SelectValue placeholder="Select partner for details" />
              </SelectTrigger>
              <SelectContent>
                {allSponsorsAnalytics?.map(sponsor => (
                  <SelectItem key={sponsor.sponsor.id} value={sponsor.sponsor.id}>
                    {sponsor.sponsor.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Engagement</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEngagement.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Last {selectedPeriod} days
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Engagement Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgEngagementRate.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">
                Click-through rate
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Sponsors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allSponsorsAnalytics?.length || 0}</div>
              <p className="text-xs text-muted-foreground">
                Across all tiers
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Performer</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold truncate">{topPerformingSponsor?.sponsor.name || 'N/A'}</div>
              <p className="text-xs text-muted-foreground">
                {topPerformingSponsor ? `${(topPerformingSponsor.totalViews + topPerformingSponsor.totalClicks).toLocaleString()} interactions` : 'No data'}
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sponsor Tier Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Sponsor Tier Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-legend-blue mb-4">Sponsor Distribution</div>
                      <div className="space-y-2">
                        {pieData.map((entry, index) => (
                          <div key={index} className="flex items-center justify-between px-4">
                            <div className="flex items-center">
                              <div className="w-4 h-4 rounded mr-2" style={{ backgroundColor: entry.color }}></div>
                              <span>{entry.name}</span>
                            </div>
                            <span className="font-bold">{entry.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Sponsors */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Sponsors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {allSponsorsAnalytics?.slice(0, 5).map((sponsor, index) => (
                      <div key={sponsor.sponsor.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-legend-blue text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{sponsor.sponsor.name}</p>
                            <Badge variant="outline" className="text-xs">
                              {sponsor.sponsor.tier.replace('_', ' ')}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-legend-blue">
                            {(sponsor.totalViews + sponsor.totalClicks).toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">{sponsor.engagementRate.toFixed(1)}% CTR</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* All Sponsors Performance Table */}
            <Card>
              <CardHeader>
                <CardTitle>Sponsor Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Sponsor</th>
                        <th className="text-left p-2">Tier</th>
                        <th className="text-right p-2">Logo Views</th>
                        <th className="text-right p-2">Website Clicks</th>
                        <th className="text-right p-2">Category Views</th>
                        <th className="text-right p-2">Engagement Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allSponsorsAnalytics?.map((sponsor) => (
                        <tr key={sponsor.sponsor.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">
                            <div className="font-medium">{sponsor.sponsor.name}</div>
                            {sponsor.sponsor.categorySponsorship && (
                              <div className="text-xs text-gray-500">
                                {sponsor.sponsor.categorySponsorship} sponsor
                              </div>
                            )}
                          </td>
                          <td className="p-2">
                            <Badge 
                              variant="outline" 
                              style={{ 
                                borderColor: TIER_COLORS[sponsor.sponsor.tier as keyof typeof TIER_COLORS],
                                color: TIER_COLORS[sponsor.sponsor.tier as keyof typeof TIER_COLORS]
                              }}
                            >
                              {sponsor.sponsor.tier.replace('_', ' ')}
                            </Badge>
                          </td>
                          <td className="text-right p-2">{sponsor.totalViews.toLocaleString()}</td>
                          <td className="text-right p-2">{sponsor.totalClicks.toLocaleString()}</td>
                          <td className="text-right p-2">{sponsor.categoryViews.toLocaleString()}</td>
                          <td className="text-right p-2">
                            <span className={`font-medium ${sponsor.engagementRate > 5 ? 'text-green-600' : sponsor.engagementRate > 2 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {sponsor.engagementRate.toFixed(1)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {selectedSponsor && sponsorSummary && (
              <Card>
                <CardHeader>
                  <CardTitle>Daily Engagement Trends</CardTitle>
                  <p className="text-sm text-gray-600">
                    {allSponsorsAnalytics?.find(s => s.sponsor.id === selectedSponsor)?.sponsor.name}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="h-96 bg-gray-50 rounded p-4">
                    <div className="text-center text-lg font-semibold mb-4">Daily Engagement Trends</div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{sponsorSummary.totalViews}</div>
                        <div className="text-sm text-gray-600">Total Views</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{sponsorSummary.totalClicks}</div>
                        <div className="text-sm text-gray-600">Total Clicks</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-600">{sponsorSummary.categoryViews}</div>
                        <div className="text-sm text-gray-600">Category Views</div>
                      </div>
                    </div>
                    <div className="text-center text-gray-500">
                      Interactive charts will be available once recharts is properly configured
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {!selectedSponsor && (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Select a sponsor to view daily trends</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}