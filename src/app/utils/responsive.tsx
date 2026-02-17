/**
 * Mobile Responsive Utilities and Components
 * 
 * This module provides responsive design utilities for the Campaign Mapper
 * to ensure proper display on mobile, tablet, and desktop devices.
 */

import { useState, useEffect } from 'react';

// Breakpoint constants
export const BREAKPOINTS = {
  mobile: 640,    // sm
  tablet: 768,    // md
  desktop: 1024,  // lg
  wide: 1280,     // xl
} as const;

/**
 * Hook to detect current device type
 */
export function useDeviceType() {
  const [deviceType, setDeviceType] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      
      if (width < BREAKPOINTS.mobile) {
        setDeviceType('mobile');
      } else if (width < BREAKPOINTS.desktop) {
        setDeviceType('tablet');
      } else {
        setDeviceType('desktop');
      }
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return deviceType;
}

/**
 * Hook to check if viewport matches a specific breakpoint
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

/**
 * Responsive utility classes
 */
export const responsiveClasses = {
  // Container widths
  container: {
    mobile: 'w-full px-4',
    tablet: 'w-full px-6',
    desktop: 'max-w-7xl mx-auto px-8',
  },
  
  // Grid layouts
  grid: {
    mobile: 'grid-cols-1',
    tablet: 'md:grid-cols-2',
    desktop: 'lg:grid-cols-3 xl:grid-cols-4',
  },
  
  // Text sizes
  text: {
    heading: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
    subheading: 'text-lg sm:text-xl md:text-2xl',
    body: 'text-sm sm:text-base',
    small: 'text-xs sm:text-sm',
  },
  
  // Spacing
  spacing: {
    section: 'space-y-4 sm:space-y-6 md:space-y-8',
    stack: 'space-y-2 sm:space-y-3 md:space-y-4',
    inline: 'gap-2 sm:gap-3 md:gap-4',
  },
  
  // Button sizes
  button: {
    mobile: 'h-10 px-4 text-sm',
    tablet: 'md:h-10 md:px-4',
    desktop: 'lg:h-11 lg:px-6',
  },
  
  // Dialog widths
  dialog: {
    mobile: 'w-full max-w-full h-full',
    tablet: 'md:max-w-2xl md:h-auto',
    desktop: 'lg:max-w-4xl',
  },
  
  // Table overrides
  table: {
    container: 'overflow-x-auto -mx-4 sm:mx-0',
    cell: 'whitespace-nowrap sm:whitespace-normal',
  },
};

/**
 * Responsive Card Component
 */
interface ResponsiveCardProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveCard({ children, className = '' }: ResponsiveCardProps) {
  return (
    <div className={`
      bg-white rounded-lg shadow
      p-4 sm:p-6
      ${className}
    `}>
      {children}
    </div>
  );
}

/**
 * Responsive Stack Component
 */
interface ResponsiveStackProps {
  children: React.ReactNode;
  direction?: 'vertical' | 'horizontal';
  className?: string;
}

export function ResponsiveStack({ 
  children, 
  direction = 'vertical',
  className = '' 
}: ResponsiveStackProps) {
  const classes = direction === 'vertical'
    ? 'flex flex-col space-y-4 sm:space-y-6'
    : 'flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6';
  
  return (
    <div className={`${classes} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Responsive Grid Component
 */
interface ResponsiveGridProps {
  children: React.ReactNode;
  cols?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  className?: string;
}

export function ResponsiveGrid({ 
  children, 
  cols = { mobile: 1, tablet: 2, desktop: 3 },
  className = '' 
}: ResponsiveGridProps) {
  const gridClasses = [
    `grid-cols-${cols.mobile || 1}`,
    cols.tablet && `md:grid-cols-${cols.tablet}`,
    cols.desktop && `lg:grid-cols-${cols.desktop}`,
  ].filter(Boolean).join(' ');

  return (
    <div className={`grid ${gridClasses} gap-4 sm:gap-6 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Mobile-specific components visibility
 */
export function MobileOnly({ children }: { children: React.ReactNode }) {
  return <div className="block sm:hidden">{children}</div>;
}

export function DesktopOnly({ children }: { children: React.ReactNode }) {
  return <div className="hidden sm:block">{children}</div>;
}

export function TabletUp({ children }: { children: React.ReactNode }) {
  return <div className="hidden md:block">{children}</div>;
}

/**
 * Responsive Action Bar (for mobile sticky actions)
 */
interface MobileActionBarProps {
  children: React.ReactNode;
  position?: 'top' | 'bottom';
}

export function MobileActionBar({ children, position = 'bottom' }: MobileActionBarProps) {
  const positionClasses = position === 'bottom'
    ? 'bottom-0 border-t'
    : 'top-0 border-b';

  return (
    <div className={`
      sm:hidden fixed left-0 right-0 ${positionClasses}
      bg-white shadow-lg z-50 p-4
      flex items-center gap-2 overflow-x-auto
    `}>
      {children}
    </div>
  );
}

/**
 * Responsive Drawer/Sheet for mobile
 */
interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function MobileDrawer({ open, onClose, title, children }: MobileDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 sm:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom">
        {title && (
          <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between">
            <h3 className="font-semibold">{title}</h3>
            <button onClick={onClose} className="p-2">
              ×
            </button>
          </div>
        )}
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Utility: Touch-friendly button sizing
 */
export const touchFriendly = {
  minHeight: 'min-h-[44px]',  // iOS guideline
  minWidth: 'min-w-[44px]',
  padding: 'p-3 sm:p-2',
};

/**
 * Responsive Table Wrapper
 */
interface ResponsiveTableProps {
  children: React.ReactNode;
}

export function ResponsiveTable({ children }: ResponsiveTableProps) {
  return (
    <div className="w-full">
      {/* Mobile: Card view */}
      <div className="block md:hidden space-y-4">
        {/* Transform table to cards on mobile - implementation depends on data structure */}
        {children}
      </div>
      
      {/* Desktop: Table view */}
      <div className="hidden md:block overflow-x-auto">
        {children}
      </div>
    </div>
  );
}

/**
 * CSS-in-JS responsive styles (for Tailwind)
 */
export const responsiveStyles = {
  // Campaign Mapper specific
  campaignCard: `
    p-4 md:p-6
    text-sm md:text-base
    rounded-lg
  `,
  
  campaignGrid: `
    grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
    gap-4 md:gap-6
  `,
  
  filterBar: `
    flex flex-col sm:flex-row
    gap-2 sm:gap-4
    items-stretch sm:items-center
  `,
  
  statsCard: `
    p-4 sm:p-6
    text-center sm:text-left
  `,
  
  actionButtons: `
    flex flex-col sm:flex-row
    gap-2 sm:gap-3
    w-full sm:w-auto
  `,
};
