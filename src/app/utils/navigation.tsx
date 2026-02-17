/**
 * Optimized Navigation Structure for REP Platform
 * 
 * Provides hierarchical navigation with quick access to key areas
 */

import { Badge } from '@/app/components/ui/badge';
import {
  Home,
  LayoutDashboard,
  Users,
  Briefcase,
  CreditCard,
  Building2,
  FileText,
  FolderKanban,
  Calendar,
  TrendingUp,
  Send,
  Shield,
  DollarSign,
  PieChart,
  Target,
  FileBarChart,
  Map,
  Settings,
  Palette,
  Plug,
  Eye,
  Brain,
  LineChart,
  Sparkles,
  Trophy,
  History,
  Bell,
  Inbox,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: JSX.Element;
  page: string;
  parent?: string;
  badge?: string | number;
  badgeVariant?: 'default' | 'secondary' | 'destructive';
  children?: NavItem[];
}

export const navigationStructure: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: <Home className="w-4 h-4" />,
    page: 'home',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-4 h-4" />,
    page: 'dashboard',
  },
  
  // Core Management
  {
    id: 'core',
    label: 'Core Management',
    icon: <Briefcase className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'users',
        label: 'User Management',
        icon: <Users className="w-4 h-4" />,
        page: 'users',
      },
      {
        id: 'job-roles',
        label: 'Job Roles',
        icon: <Briefcase className="w-4 h-4" />,
        page: 'job-roles',
      },
      {
        id: 'rate-cards',
        label: 'Rate Cards',
        icon: <CreditCard className="w-4 h-4" />,
        page: 'rate-cards',
      },
    ],
  },
  
  // Agency Network
  {
    id: 'network',
    label: 'Agency Network',
    icon: <Building2 className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'agencies',
        label: 'Agency Network',
        icon: <Building2 className="w-4 h-4" />,
        page: 'agencies',
      },
      {
        id: 'tie-ups',
        label: 'Tie-Ups & Contracts',
        icon: <FileText className="w-4 h-4" />,
        page: 'tie-ups',
      },
      {
        id: 'resource-pools',
        label: 'Resource Pools',
        icon: <Users className="w-4 h-4" />,
        page: 'resource-pools',
      },
    ],
  },
  
  // Operations
  {
    id: 'operations',
    label: 'Operations',
    icon: <FolderKanban className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'projects',
        label: 'Projects',
        icon: <FolderKanban className="w-4 h-4" />,
        page: 'projects',
      },
      {
        id: 'campaign-mapper',
        label: 'Campaign Mapper',
        icon: <Map className="w-4 h-4" />,
        page: 'campaign-mapper',
      },
      {
        id: 'staffing-planner',
        label: 'Staffing Planner',
        icon: <Calendar className="w-4 h-4" />,
        page: 'staffing-planner',
      },
      {
        id: 'capacity',
        label: 'Capacity & Utilization',
        icon: <TrendingUp className="w-4 h-4" />,
        page: 'capacity',
      },
    ],
  },
  
  // Resource Requests
  {
    id: 'requests',
    label: 'Resource Requests',
    icon: <Send className="w-4 h-4" />,
    page: '',
    badge: 3,
    badgeVariant: 'destructive',
    children: [
      {
        id: 'borrow-requests',
        label: 'Borrow Requests',
        icon: <Send className="w-4 h-4" />,
        page: 'borrow-requests',
        badge: 2,
      },
      {
        id: 'resource-approvals',
        label: 'Resource Approvals',
        icon: <Shield className="w-4 h-4" />,
        page: 'resource-approvals',
        badge: 1,
      },
    ],
  },
  
  // Financial Intelligence
  {
    id: 'financial',
    label: 'Financial Intelligence',
    icon: <DollarSign className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'financials',
        label: 'Financial Dashboard',
        icon: <DollarSign className="w-4 h-4" />,
        page: 'financials',
      },
      {
        id: 'time-phased-kpi',
        label: 'Time-Phased KPI Reports',
        icon: <LineChart className="w-4 h-4" />,
        page: 'time-phased-kpi',
      },
      {
        id: 'client-profitability',
        label: 'Client Profitability',
        icon: <PieChart className="w-4 h-4" />,
        page: 'client-profitability',
      },
      {
        id: 'client-master',
        label: 'Client Master',
        icon: <FileBarChart className="w-4 h-4" />,
        page: 'client-master',
      },
    ],
  },
  
  // Intelligence & AI
  {
    id: 'intelligence',
    label: 'Intelligence & AI',
    icon: <Brain className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'hidden-capacity',
        label: 'Hidden Capacity Radar',
        icon: <Eye className="w-4 h-4" />,
        page: 'hidden-capacity',
      },
      {
        id: 'ai-matching',
        label: 'AI Resource Matching',
        icon: <Target className="w-4 h-4" />,
        page: 'ai-matching',
      },
      {
        id: 'predictive-planning',
        label: 'Predictive Planning',
        icon: <TrendingUp className="w-4 h-4" />,
        page: 'predictive-planning',
      },
      {
        id: 'ai-copilot',
        label: 'AI Co-Pilot',
        icon: <Sparkles className="w-4 h-4" />,
        page: 'ai-copilot',
      },
      {
        id: 'advanced-analytics',
        label: 'Advanced Analytics',
        icon: <LineChart className="w-4 h-4" />,
        page: 'advanced-analytics',
      },
    ],
  },
  
  // Platform
  {
    id: 'platform',
    label: 'Platform',
    icon: <Settings className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'gamification',
        label: 'Achievements & Rewards',
        icon: <Trophy className="w-4 h-4" />,
        page: 'gamification',
      },
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        icon: <History className="w-4 h-4" />,
        page: 'audit-logs',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: <Bell className="w-4 h-4" />,
        page: 'notifications',
      },
      {
        id: 'integrations',
        label: 'Integrations',
        icon: <Plug className="w-4 h-4" />,
        page: 'integrations',
      },
      {
        id: 'integration-marketplace',
        label: 'Marketplace',
        icon: <Inbox className="w-4 h-4" />,
        page: 'integration-marketplace',
      },
    ],
  },
  
  // Settings
  {
    id: 'settings-group',
    label: 'Settings',
    icon: <Settings className="w-4 h-4" />,
    page: '',
    children: [
      {
        id: 'ui-customization',
        label: 'UI Customization',
        icon: <Palette className="w-4 h-4" />,
        page: 'ui-customization',
      },
      {
        id: 'api-config',
        label: 'API Configuration',
        icon: <Plug className="w-4 h-4" />,
        page: 'api-config',
      },
      {
        id: 'settings',
        label: 'Platform Settings',
        icon: <Settings className="w-4 h-4" />,
        page: 'settings',
      },
      {
        id: 'recycle-bin',
        label: 'Recycle Bin',
        icon: <Inbox className="w-4 h-4" />,
        page: 'recycle-bin',
      },
    ],
  },
];

/**
 * Get navigation path for a page
 */
export function getNavigationPath(pageId: string): NavItem[] {
  const path: NavItem[] = [];
  
  function findPath(items: NavItem[], targetId: string, currentPath: NavItem[]): boolean {
    for (const item of items) {
      const newPath = [...currentPath, item];
      
      if (item.page === targetId) {
        path.push(...newPath);
        return true;
      }
      
      if (item.children && findPath(item.children, targetId, newPath)) {
        return true;
      }
    }
    
    return false;
  }
  
  findPath(navigationStructure, pageId, []);
  return path;
}

/**
 * Get siblings of a page
 */
export function getNavigationSiblings(pageId: string): NavItem[] {
  let siblings: NavItem[] = [];
  
  function findSiblings(items: NavItem[], parent?: NavItem): boolean {
    for (const item of items) {
      if (item.page === pageId) {
        siblings = parent ? parent.children || [] : items;
        return true;
      }
      
      if (item.children && findSiblings(item.children, item)) {
        return true;
      }
    }
    
    return false;
  }
  
  findSiblings(navigationStructure);
  return siblings.filter(item => item.page !== pageId);
}

/**
 * Get total badge count for a section
 */
export function getTotalBadgeCount(item: NavItem): number {
  let count = typeof item.badge === 'number' ? item.badge : 0;
  
  if (item.children) {
    count += item.children.reduce((sum, child) => sum + getTotalBadgeCount(child), 0);
  }
  
  return count;
}