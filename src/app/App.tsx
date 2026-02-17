import { lazy, Suspense, useEffect, useState } from 'react';
import { Sidebar } from '@/app/components/Sidebar';
import { Header } from '@/app/components/Header';
import { CommandMenu } from '@/app/components/CommandMenu';
import { WelcomeModal } from '@/app/components/WelcomeModal';
import { BreadcrumbNav } from '@/app/components/BreadcrumbNav';
import { Toaster } from '@/app/components/ui/sonner';

const Home = lazy(async () => ({ default: (await import('@/app/components/pages/Home')).Home }));
const Dashboard = lazy(async () => ({ default: (await import('@/app/components/pages/Dashboard')).Dashboard }));
const UserManagement = lazy(async () => ({ default: (await import('@/app/components/pages/UserManagement')).UserManagement }));
const JobRoles = lazy(async () => ({ default: (await import('@/app/components/pages/JobRoles')).JobRoles }));
const RateCards = lazy(async () => ({ default: (await import('@/app/components/pages/RateCards')).RateCards }));
const AgencyNetwork = lazy(async () => ({ default: (await import('@/app/components/pages/AgencyNetwork')).AgencyNetwork }));
const TieUps = lazy(async () => ({ default: (await import('@/app/components/pages/TieUps')).TieUps }));
const ResourcePools = lazy(async () => ({ default: (await import('@/app/components/pages/ResourcePools')).ResourcePools }));
const Projects = lazy(async () => ({ default: (await import('@/app/components/pages/Projects')).Projects }));
const CapacityUtilization = lazy(async () => ({ default: (await import('@/app/components/pages/CapacityUtilization')).CapacityUtilization }));
const BorrowRequests = lazy(async () => ({ default: (await import('@/app/components/pages/BorrowRequests')).BorrowRequests }));
const FinancialDashboard = lazy(async () => ({ default: (await import('@/app/components/pages/FinancialDashboard')).FinancialDashboard }));
const HiddenCapacity = lazy(async () => ({ default: (await import('@/app/components/pages/HiddenCapacity')).HiddenCapacity }));
const IndustryStandardHiddenCapacity = lazy(async () => ({ default: (await import('@/app/components/pages/IndustryStandardHiddenCapacity')).IndustryStandardHiddenCapacity }));
const AuditLogs = lazy(async () => ({ default: (await import('@/app/components/pages/AuditLogs')).AuditLogs }));
const Integrations = lazy(async () => ({ default: (await import('@/app/components/pages/Integrations')).Integrations }));
const ResourceApprovals = lazy(async () => ({ default: (await import('@/app/components/pages/ResourceApprovals')).ResourceApprovals }));
const Settings = lazy(async () => ({ default: (await import('@/app/components/pages/Settings')).Settings }));
const AIResourceMatching = lazy(async () => ({ default: (await import('@/app/components/pages/AIResourceMatching')).AIResourceMatching }));
const PredictivePlanning = lazy(async () => ({ default: (await import('@/app/components/pages/PredictivePlanning')).PredictivePlanning }));
const RealTimeNotifications = lazy(async () => ({ default: (await import('@/app/components/pages/RealTimeNotifications')).RealTimeNotifications }));
const StaffingPlanner = lazy(async () => ({ default: (await import('@/app/components/pages/StaffingPlanner')).StaffingPlanner }));
const TimePhasedKPI = lazy(async () => ({ default: (await import('@/app/components/pages/TimePhasedKPI')).TimePhasedKPI }));
const AICoPilot = lazy(async () => ({ default: (await import('@/app/components/pages/AICoPilot')).AICoPilot }));
const IntegrationMarketplace = lazy(async () => ({ default: (await import('@/app/components/pages/IntegrationMarketplace')).IntegrationMarketplace }));
const Gamification = lazy(async () => ({ default: (await import('@/app/components/pages/Gamification')).Gamification }));
const AdvancedAnalytics = lazy(async () => ({ default: (await import('@/app/components/pages/AdvancedAnalytics')).AdvancedAnalytics }));
const ClientProfitability = lazy(async () => ({ default: (await import('@/app/components/pages/ClientProfitability')).ClientProfitability }));
const ClientMaster = lazy(async () => ({ default: (await import('@/app/components/pages/ClientMaster')).ClientMaster }));
const CampaignMapper = lazy(async () => ({ default: (await import('@/app/components/pages/CampaignMapper')).CampaignMapper }));
const RecycleBin = lazy(async () => ({ default: (await import('@/app/components/pages/RecycleBin')).RecycleBin }));
const UICustomization = lazy(async () => ({ default: (await import('@/app/components/pages/UICustomization')).UICustomization }));
const APIConfig = lazy(async () => ({ default: (await import('@/app/components/pages/APIConfig')).APIConfig }));
const WebhookManagement = lazy(async () => ({ default: (await import('@/app/components/pages/WebhookManagement')).WebhookManagement }));
const BudgetAlerts = lazy(async () => ({ default: (await import('@/app/components/pages/BudgetAlerts')).BudgetAlerts }));
const EnhancedStaffingPlanner = lazy(async () => ({ default: (await import('@/app/components/pages/EnhancedStaffingPlanner')).EnhancedStaffingPlanner }));

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export type Page = 
  | 'home'
  | 'dashboard'
  | 'users'
  | 'job-roles'
  | 'rate-cards'
  | 'agencies'
  | 'tie-ups'
  | 'resource-pools'
  | 'projects'
  | 'capacity'
  | 'borrow-requests'
  | 'resource-approvals'
  | 'financials'
  | 'hidden-capacity'
  | 'industry-standard-hidden-capacity'
  | 'audit-logs'
  | 'integrations'
  | 'settings'
  | 'ai-matching'
  | 'predictive-planning'
  | 'notifications'
  | 'staffing-planner'
  | 'enhanced-staffing'
  | 'time-phased-kpi'
  | 'ai-copilot'
  | 'integration-marketplace'
  | 'gamification'
  | 'advanced-analytics'
  | 'client-profitability'
  | 'client-master'
  | 'campaign-mapper'
  | 'recycle-bin'
  | 'ui-customization'
  | 'api-config'
  | 'webhook-management'
  | 'budget-alerts';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;
    const prefetchLikelyPages = () => {
      void import('@/app/components/pages/Dashboard');
      void import('@/app/components/pages/Projects');
      void import('@/app/components/pages/StaffingPlanner');
      void import('@/app/components/pages/ResourceApprovals');
      void import('@/app/components/pages/FinancialDashboard');
    };

    let timerId: number | undefined;
    let idleId: number | undefined;

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(prefetchLikelyPages);
    } else {
      timerId = window.setTimeout(prefetchLikelyPages, 1200);
    }

    return () => {
      if (idleId !== undefined && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'job-roles':
        return <JobRoles />;
      case 'rate-cards':
        return <RateCards />;
      case 'agencies':
        return <AgencyNetwork />;
      case 'tie-ups':
        return <TieUps />;
      case 'resource-pools':
        return <ResourcePools />;
      case 'projects':
        return <Projects />;
      case 'capacity':
        return <CapacityUtilization />;
      case 'borrow-requests':
        return <BorrowRequests />;
      case 'resource-approvals':
        return <ResourceApprovals />;
      case 'financials':
        return <FinancialDashboard />;
      case 'hidden-capacity':
        return <HiddenCapacity />;
      case 'industry-standard-hidden-capacity':
        return <IndustryStandardHiddenCapacity />;
      case 'audit-logs':
        return <AuditLogs />;
      case 'integrations':
        return <Integrations />;
      case 'settings':
        return <Settings />;
      case 'ai-matching':
        return <AIResourceMatching />;
      case 'predictive-planning':
        return <PredictivePlanning />;
      case 'notifications':
        return <RealTimeNotifications />;
      case 'staffing-planner':
        return <StaffingPlanner />;
      case 'enhanced-staffing':
        return <EnhancedStaffingPlanner />;
      case 'time-phased-kpi':
        return <TimePhasedKPI />;
      case 'ai-copilot':
        return <AICoPilot />;
      case 'integration-marketplace':
        return <IntegrationMarketplace />;
      case 'gamification':
        return <Gamification />;
      case 'advanced-analytics':
        return <AdvancedAnalytics />;
      case 'client-profitability':
        return <ClientProfitability />;
      case 'client-master':
        return <ClientMaster />;
      case 'campaign-mapper':
        return <CampaignMapper />;
      case 'recycle-bin':
        return <RecycleBin />;
      case 'ui-customization':
        return <UICustomization />;
      case 'api-config':
        return <APIConfig />;
      case 'webhook-management':
        return <WebhookManagement />;
      case 'budget-alerts':
        return <BudgetAlerts />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="flex-1 overflow-y-auto p-6">
          <BreadcrumbNav currentPage={currentPage} onPageChange={setCurrentPage} />
          <Suspense fallback={<div className="py-8 text-sm text-gray-500">Loading page...</div>}>
            {renderPage()}
          </Suspense>
        </main>
      </div>
      <CommandMenu onPageChange={setCurrentPage} />
      <WelcomeModal />
      <Toaster />
    </div>
  );
}

export default App;
