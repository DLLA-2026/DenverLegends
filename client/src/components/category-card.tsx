import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getCategoryById } from '@/lib/constants';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  categoryId: string;
  nomineeCount?: number;
  onVote?: () => void;
  sponsor?: string;
  className?: string;
}

export default function CategoryCard({ 
  categoryId, 
  nomineeCount = 0, 
  onVote, 
  sponsor,
  className = ""
}: CategoryCardProps) {
  const category = getCategoryById(categoryId);
  
  if (!category) return null;

  const Icon: LucideIcon = category.icon;

  return (
    <div className={`${category.color} rounded-2xl p-6 text-white text-center hover:transform hover:scale-105 transition-all cursor-pointer shadow-lg ${className}`}>
      <Icon className="w-8 h-8 mx-auto mb-3" />
      <h3 className="font-semibold text-sm mb-2">{category.name}</h3>
      {sponsor && (
        <p className="text-xs opacity-80 mb-2">Presented by {sponsor}</p>
      )}
      <p className="text-xs opacity-80 mb-3">{nomineeCount} nominees</p>
      {onVote && (
        <Button 
          size="sm" 
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            onVote();
          }}
          className="bg-white/20 hover:bg-white/30 text-white border-0"
        >
          Vote Now
        </Button>
      )}
    </div>
  );
}
