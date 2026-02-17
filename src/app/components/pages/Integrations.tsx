import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { 
  Plus, 
  CheckCircle, 
  RefreshCw, 
  Settings, 
  Plug, 
  Zap,
  Calendar,
  XCircle
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'connected' | 'disconnected';
  lastSync?: string;
  frequency?: string;
  resources?: number;
  projects?: number;
  color: string;
}

export function Integrations() {
  const [activeTab, setActiveTab] = useState('ppm-tools');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Integration['status']>('all');

  const integrations: Integration[] = [
    {
      id: 'workfront',
      name: 'Adobe Workfront',
      description: 'Enterprise work management platform',
      icon: '📊',
      status: 'connected',
      lastSync: '2024-01-26 10:30 AM',
      frequency: 'Every 15 minutes',
      resources: 145,
      projects: 67,
      color: 'bg-purple-500'
    },
    {
      id: 'monday',
      name: 'Monday.com',
      description: 'Work operating system for teams',
      icon: '📅',
      status: 'connected',
      lastSync: '2024-01-26 10:25 AM',
      frequency: 'Every 30 minutes',
      resources: 98,
      projects: 42,
      color: 'bg-pink-500'
    },
    {
      id: 'clickup',
      name: 'ClickUp',
      description: 'All-in-one productivity platform',
      icon: '✓',
      status: 'disconnected',
      color: 'bg-purple-600'
    },
    {
      id: 'jira',
      name: 'Jira',
      description: 'Project management for software teams',
      icon: '🔷',
      status: 'connected',
      lastSync: '2024-01-26 10:15 AM',
      frequency: 'Every 20 minutes',
      resources: 67,
      projects: 28,
      color: 'bg-blue-600'
    },
    {
      id: 'planview',
      name: 'Planview',
      description: 'Portfolio and resource management',
      icon: '📈',
      status: 'connected',
      lastSync: '2024-01-26 10:20 AM',
      frequency: 'Every 1 hour',
      resources: 42,
      projects: 15,
      color: 'bg-indigo-600'
    },
    {
      id: 'smartsheet',
      name: 'Smartsheet',
      description: 'Collaborative work management',
      icon: '📋',
      status: 'disconnected',
      color: 'bg-blue-500'
    },
  ];

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch =
      integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || integration.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const connectedIntegrations = filteredIntegrations.filter(i => i.status === 'connected');
  const totalResources = connectedIntegrations.reduce((sum, i) => sum + (i.resources || 0), 0);
  const totalProjects = connectedIntegrations.reduce((sum, i) => sum + (i.projects || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Integrations</h1>
          <p className="text-gray-600 mt-1">Connect REP with PPM tools to sync resources and projects</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Custom Integration
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Plug className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Integrations</div>
                <div className="text-2xl font-semibold text-gray-900">{integrations.length}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Active Connections</div>
                <div className="text-2xl font-semibold text-green-600">{connectedIntegrations.length}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <RefreshCw className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Synced Resources</div>
                <div className="text-2xl font-semibold text-gray-900">{totalResources}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Zap className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Synced Projects</div>
                <div className="text-2xl font-semibold text-gray-900">{totalProjects}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="Search integrations by name or description"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:col-span-2"
            />
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | Integration['status'])}
            >
              <option value="all">All Statuses</option>
              <option value="connected">Connected</option>
              <option value="disconnected">Disconnected</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="ppm-tools">PPM Tools</TabsTrigger>
          <TabsTrigger value="custom-integrations">Custom Integrations</TabsTrigger>
          <TabsTrigger value="sync-logs">Sync Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="ppm-tools" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIntegrations.map((integration) => (
              <Card key={integration.id} className={integration.status === 'connected' ? 'border-green-200' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {integration.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{integration.name}</CardTitle>
                        <p className="text-sm text-gray-500">{integration.description}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    {integration.status === 'connected' ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <Badge variant="default" className="bg-green-100 text-green-700">
                          Connected
                        </Badge>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-gray-400" />
                        <Badge variant="secondary">
                          Disconnected
                        </Badge>
                      </>
                    )}
                  </div>

                  {integration.status === 'connected' && (
                    <>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="w-4 h-4" />
                            Last Sync:
                          </div>
                          <span className="font-medium text-gray-900">{integration.lastSync}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Frequency:</span>
                          <span className="font-medium text-gray-900">{integration.frequency}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Resources:</span>
                          <span className="font-medium text-gray-900">{integration.resources}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Projects:</span>
                          <span className="font-medium text-gray-900">{integration.projects}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t">
                        <Button variant="outline" size="sm" className="flex-1 gap-2">
                          <Settings className="w-4 h-4" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 gap-2">
                          <RefreshCw className="w-4 h-4" />
                          Sync Now
                        </Button>
                      </div>
                    </>
                  )}

                  {integration.status === 'disconnected' && (
                    <Button className="w-full gap-2">
                      <Plug className="w-4 h-4" />
                      Connect
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="custom-integrations" className="mt-6">
          <Card>
            <CardContent className="p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                  <Plus className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Create Custom Integration</h3>
                <p className="text-gray-600">
                  Build custom integrations using our REST API to connect with your internal systems or other tools.
                </p>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Custom Integration
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sync-logs" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Sync Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {connectedIntegrations.map((integration) => (
                  <div key={integration.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${integration.color} rounded-lg flex items-center justify-center text-lg`}>
                        {integration.icon}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{integration.name}</div>
                        <div className="text-sm text-gray-600">Last synced: {integration.lastSync}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Success
                      </Badge>
                      <Button variant="ghost" size="sm">
                        View Logs
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Integration Health */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-green-900">All Integrations Healthy</div>
              <div className="text-sm text-green-700 mt-1">
                All {connectedIntegrations.length} active connections are syncing successfully. Last full sync completed 5 minutes ago.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
