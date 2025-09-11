import type { Badge } from './badge-types';

interface BadgeDisplayProps {
  badge: Badge;
  showProgress?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function BadgeDisplay({ badge, showProgress = false, size = 'md' }: BadgeDisplayProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg'
  };

  const getColorClasses = (color: string, isEarned: boolean) => {
    if (!isEarned) return 'bg-gray-200 text-gray-500';
    
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-500 text-white',
      gold: 'bg-yellow-500 text-white',
      purple: 'bg-purple-500 text-white',
      green: 'bg-green-500 text-white',
      red: 'bg-red-500 text-white',
      orange: 'bg-orange-500 text-white',
      yellow: 'bg-yellow-400 text-black',
      pink: 'bg-pink-500 text-white',
      rainbow: 'bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 text-white'
    };
    
    return colorMap[color] || 'bg-gray-500 text-white';
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div 
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center border-2 ${
          badge.is_earned ? 'border-gray-300' : 'border-gray-200'
        } ${getColorClasses(badge.color, badge.is_earned || false)}`}
        title={badge.description}
      >
        <span className="text-lg">{badge.icon}</span>
      </div>
      
      <div className="text-center">
        <p className={`text-xs font-medium ${badge.is_earned ? 'text-gray-900' : 'text-gray-500'}`}>
          {badge.name}
        </p>
        
        {showProgress && badge.progress !== undefined && !badge.is_earned && (
          <div className="mt-1">
            <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${Math.min(100, badge.progress)}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round(badge.progress)}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
