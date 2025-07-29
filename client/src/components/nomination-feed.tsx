import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getCategoryById } from '@/lib/constants';
import { formatDistanceToNow } from 'date-fns';

interface NominationWithDetails {
  id: string;
  businessId: string;
  userId: string | null;
  reason: string | null;
  approved: boolean;
  createdAt: string;
  business: {
    id: string;
    name: string;
    category: string;
    neighborhood: string | null;
    contactInfo: string | null;
    description: string | null;
    claimed: boolean;
    claimCode: string | null;
    verified: boolean;
    createdAt: string;
  };
  user: {
    id: string;
    email: string;
    firstName: string | null;
    newsletterOptIn: boolean;
    createdAt: string;
  } | null;
}

interface NominationFeedProps {
  limit?: number;
}

export default function NominationFeed({ limit = 10 }: NominationFeedProps) {
  const { data: nominations, isLoading } = useQuery<NominationWithDetails[]>({
    queryKey: ['/api/nominations/recent', { limit }],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-48 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-32"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-3 bg-gray-300 rounded w-20 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!nominations || nominations.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-gray-600">No recent nominations yet. Be the first to nominate a local business!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-8">
        <div className="space-y-6">
          {nominations.map((nomination) => {
            const category = getCategoryById(nomination.business.category);
            const Icon = category?.icon;
            
            return (
              <div key={nomination.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  {Icon && category && (
                    <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-legend-blue">{nomination.business.name}</h3>
                    <p className="text-sm text-gray-600">{nomination.business.neighborhood || 'Denver'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    {formatDistanceToNow(new Date(nomination.createdAt), { addSuffix: true })}
                  </p>
                  {category && (
                    <Badge 
                      className={`${category.color} text-white border-0 text-xs`}
                    >
                      {category.name}
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
