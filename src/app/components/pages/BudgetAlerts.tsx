/**
 * Budget Alert System
 * Real-time budget monitoring and alerting
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  Clock,
  CheckCircle,
  XCircle,
  Bell,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react';
import { toast } from 'sonner';

interface BudgetAlert {
  id: string;
  projectId: string;
  projectName: string;
  clientName: string;
  budget: number;
  spent: number;
  remaining: number;
  utilizationPercent: number;
  burnRate: number; // Per day
  daysRemaining: number;
  projectedOverage: number;
  severity: 'info' | 'warning' | 'critical' | 'exceeded';
  threshold: number;
  createdAt: string;
  acknowledged: boolean;
}

const mockAlerts: BudgetAlert[] = [
  {
    id: 'alert_1',
    projectId: 'proj_123',
    projectName: 'Marketing Campaign Q1',
    clientName: 'Acme Corp',
    budget: 50000,
    spent: 52000,
    remaining: -2000,
    utilizationPercent: 104,
    burnRate: 450,
    daysRemaining: 0,
    projectedOverage: 2000,
    severity: 'exceeded',
    threshold: 100,
    createdAt: '2026-02-13T08:30:00Z',
    acknowledged: false,
  },
  {
    id: 'alert_2',
    projectId: 'proj_456',
    projectName: 'Website Redesign',
    clientName: 'TechStart Inc',
    budget: 80000,
    spent: 75000,
    remaining: 5000,
    utilizationPercent: 93.75,
    burnRate: 800,
    daysRemaining: 6,
    projectedOverage: 800,
    severity: 'critical',
    threshold: 90,
    createdAt: '2026-02-13T09:15:00Z',
    acknowledged: false,
  },
  {
    id: 'alert_3',
    projectId: 'proj_789',
    projectName: 'Mobile App Development',
    clientName: 'Retail Solutions',
    budget: 120000,
    spent: 100000,
    remaining: 20000,
    utilizationPercent: 83.33,
    burnRate: 1200,
    daysRemaining: 16,
    projectedOverage: 0,
    severity: 'warning',
    threshold: 80,
    createdAt: '2026-02-13T10:00:00Z',
    acknowledged: false,
  },
  {
    id: 'alert_4',
    projectId: 'proj_101',
    projectName: 'Brand Identity',
    clientName: 'Fashion Co',
    budget: 35000,
    spent: 24500,
    remaining: 10500,
    utilizationPercent: 70,
    burnRate: 350,
    daysRemaining: 30,
    projectedOverage: 0,
    severity: 'info',
    threshold: 70,
    createdAt: '2026-02-13T11:00:00Z',
    acknowledged: true,
  },
];

export function BudgetAlerts() {
  const [alerts, setAlerts] = useState<BudgetAlert[]>(mockAlerts);
  const [filter, setFilter] = useState<'all' | 'exceeded' | 'critical' | 'warning' | 'info'>('all');
  const [showAcknowledged, setShowAcknowledged] = useState(false);

  const filteredAlerts = alerts.filter(alert => {
    if (!showAcknowledged && alert.acknowledged) return false;
    if (filter === 'all') return true;
    return alert.severity === filter;
  });

  const handleAcknowledge = (alertId: string) => {
    setAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, acknowledged: true } : a
    ));
    toast.success('Alert acknowledged');
  };

  const handleDismiss = (alertId: string) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
    toast.success('Alert dismissed');
  };

  const getSeverityConfig = (severity: BudgetAlert['severity']) => {
    switch (severity) {
      case 'exceeded':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: XCircle,
          badge: 'destructive' as const,
          label: 'Budget Exceeded',
        };
      case 'critical':
        return {
          color: 'bg-orange-100 text-orange-800 border-orange-200',
          icon: AlertTriangle,
          badge: 'destructive' as const,
          label: 'Critical',
        };
      case 'warning':
        return {
          color: 'bg-amber-100 text-amber-800 border-amber-200',
          icon: AlertTriangle,
          badge: 'default' as const,
          label: 'Warning',
        };
      case 'info':
        return {
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: Bell,
          badge: 'secondary' as const,
          label: 'Info',
        };
    }
  };

  const stats = {
    total: alerts.filter(a => !a.acknowledged).length,
    exceeded: alerts.filter(a => a.severity === 'exceeded' && !a.acknowledged).length,
    critical: alerts.filter(a => a.severity === 'critical' && !a.acknowledged).length,
    warning: alerts.filter(a => a.severity === 'warning' && !a.acknowledged).length,
    totalAtRisk: alerts.filter(a => 
      ['exceeded', 'critical', 'warning'].includes(a.severity) && !a.acknowledged
    ).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Budget Alerts</h1>
          <p className="text-gray-600 mt-1">
            Real-time monitoring of project budgets and spending
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowAcknowledged(!showAcknowledged)}>
            {showAcknowledged ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {showAcknowledged ? 'Hide' : 'Show'} Acknowledged
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Alerts</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700">Exceeded</p>
                <p className="text-2xl font-semibold text-red-900">{stats.exceeded}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Critical</p>
                <p className="text-2xl font-semibold text-orange-900">{stats.critical}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Warning</p>
                <p className="text-2xl font-semibold text-amber-900">{stats.warning}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">At Risk</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalAtRisk}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All ({stats.total})
        </Button>
        <Button
          variant={filter === 'exceeded' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('exceeded')}
        >
          Exceeded ({stats.exceeded})
        </Button>
        <Button
          variant={filter === 'critical' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('critical')}
        >
          Critical ({stats.critical})
        </Button>
        <Button
          variant={filter === 'warning' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('warning')}
        >
          Warning ({stats.warning})
        </Button>
        <Button
          variant={filter === 'info' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('info')}
        >
          Info
        </Button>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {showAcknowledged ? 'No alerts found' : 'All clear!'}
              </h3>
              <p className="text-gray-600">
                {showAcknowledged 
                  ? 'No alerts match your current filter.'
                  : 'All project budgets are within safe thresholds.'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map(alert => {
            const config = getSeverityConfig(alert.severity);
            const Icon = config.icon;

            return (
              <Card 
                key={alert.id} 
                className={`border-2 ${config.color} ${alert.acknowledged ? 'opacity-60' : ''}`}
              >
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <Icon className={`w-6 h-6 mt-0.5 ${alert.severity === 'exceeded' ? 'text-red-600' : alert.severity === 'critical' ? 'text-orange-600' : alert.severity === 'warning' ? 'text-amber-600' : 'text-blue-600'}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-900 truncate">
                              {alert.projectName}
                            </h3>
                            <Badge variant={config.badge}>{config.label}</Badge>
                            {alert.acknowledged && (
                              <Badge variant="secondary">Acknowledged</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{alert.clientName}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-600">Budget</p>
                          <p className="text-lg font-semibold text-gray-900">
                            ${alert.budget.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Spent</p>
                          <p className={`text-lg font-semibold ${alert.spent > alert.budget ? 'text-red-600' : 'text-gray-900'}`}>
                            ${alert.spent.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Remaining</p>
                          <p className={`text-lg font-semibold ${alert.remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                            ${Math.abs(alert.remaining).toLocaleString()}
                            {alert.remaining < 0 && ' over'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Utilization</p>
                          <p className={`text-lg font-semibold ${alert.utilizationPercent > 100 ? 'text-red-600' : alert.utilizationPercent > 90 ? 'text-orange-600' : 'text-gray-900'}`}>
                            {alert.utilizationPercent.toFixed(1)}%
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-3 bg-white bg-opacity-50 rounded">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-gray-500" />
                          <div>
                            <p className="text-xs text-gray-600">Burn Rate</p>
                            <p className="text-sm font-semibold text-gray-900">
                              ${alert.burnRate}/day
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <div>
                            <p className="text-xs text-gray-600">Days Left</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {alert.daysRemaining > 0 ? alert.daysRemaining : 'Overdue'}
                            </p>
                          </div>
                        </div>
                        {alert.projectedOverage > 0 && (
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-red-500" />
                            <div>
                              <p className="text-xs text-gray-600">Projected Over</p>
                              <p className="text-sm font-semibold text-red-600">
                                ${alert.projectedOverage.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2 flex-shrink-0">
                      {!alert.acknowledged && (
                        <Button 
                          onClick={() => handleAcknowledge(alert.id)}
                          variant="outline"
                          size="sm"
                          className="w-full lg:w-auto"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Acknowledge
                        </Button>
                      )}
                      <Button 
                        onClick={() => handleDismiss(alert.id)}
                        variant="ghost"
                        size="sm"
                        className="w-full lg:w-auto"
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
