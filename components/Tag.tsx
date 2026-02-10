'use client';

interface TagProps {
  tag: string;
  active?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export default function Tag({ tag, active = false, onClick, size = 'md' }: TagProps) {
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1.5';
  
  const baseClasses = `inline-block font-body font-medium rounded-full border transition-all ${sizeClasses}`;
  
  const stateClasses = active
    ? 'bg-burnt-sienna text-white border-burnt-sienna'
    : 'bg-gray-50 text-slate-mid border-gray-200 hover:border-burnt-sienna hover:text-burnt-sienna';

  const interactiveClasses = onClick ? 'cursor-pointer' : '';

  return (
    <span
      className={`${baseClasses} ${stateClasses} ${interactiveClasses}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {tag}
    </span>
  );
}
