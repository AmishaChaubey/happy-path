import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Calendar,
  Users,
  Briefcase,
  TrendingUp,
  DollarSign,
  Clock,
  Target,
  BarChart3,
  Layers,
  Filter,
  Download,
  Eye,
  Settings,
  BookOpen,
  AlertCircle,
  Zap,
  Shield,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
} from 'recharts';

const resourcePlannerData = [
  { project: 'Digital Transformation', budgeted: 500, actual: 450, available: 50, role: 'Developer' },
  { project: 'Mobile App Redesign', budgeted: 300, actual: 320, available: -20, role: 'Designer' },
  { project: 'Cloud Migration', budgeted: 800, actual: 750, available: 50, role: 'DevOps' },
  { project: 'CRM Implementation', budgeted: 600, actual: 580, available: 20, role: 'Analyst' },
];

const workloadData = [
  { user: 'Sarah Mitchell', capacity: 100, allocated: 85, available: 15, status: 'optimal' },
  { user: 'Michael Chen', capacity: 100, allocated: 110, available: -10, status: 'overallocated' },
  { user: 'Emily Rodriguez', capacity: 100, allocated: 60, available: 40, status: 'underutilized' },
  { user: 'James Wilson', capacity: 100, allocated: 95, available: 5, status: 'optimal' },
  { user: 'Lisa Anderson', capacity: 100, allocated: 75, available: 25, status: 'optimal' },
  { user: 'David Brown', capacity: 100, allocated: 120, available: -20, status: 'overallocated' },
];

const scenarioData = [
  { scenario: 'Current State', cost: 1200000, resources: 45, projects: 12, roi: 18 },
  { scenario: 'Growth Scenario', cost: 1800000, resources: 65, projects: 18, roi: 22 },
  { scenario: 'Optimized', cost: 1400000, resources: 52, projects: 15, roi: 25 },
];

export function StaffingPlanner() {
  const [selectedView, setSelectedView] = useState<'planner' | 'workload' | 'scenario' | 'methodology'>('planner');
  const [selectedTimeframe, setSelectedTimeframe] = useState('quarter');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'bg-green-500';
      case 'overallocated':
        return 'bg-red-500';
      case 'underutilized':
        return 'bg-amber-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-semibold text-gray-900">Staffing Planner</h1>
          </div>
          <p className="text-gray-600 mt-1">
            Strategic workforce planning and resource optimization
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2">
            <Settings className="w-4 h-4" />
            Configure
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Resources</p>
                <p className="text-2xl font-semibold text-gray-900">45</p>
                <p className="text-xs text-green-600 mt-1">↑ 5 new this quarter</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg. Utilization</p>
                <p className="text-2xl font-semibold text-gray-900">82.5%</p>
                <p className="text-xs text-green-600 mt-1">Optimal range</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overallocated</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
                <p className="text-xs text-amber-600 mt-1">Requires attention</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Available Capacity</p>
                <p className="text-2xl font-semibold text-gray-900">125h</p>
                <p className="text-xs text-purple-600 mt-1">This week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedView} onValueChange={(v) => setSelectedView(v as any)} className="w-full">
        <TabsList>
          <TabsTrigger value="planner">
            <Layers className="w-4 h-4 mr-2" />
            Resource Planner
          </TabsTrigger>
          <TabsTrigger value="workload">
            <BarChart3 className="w-4 h-4 mr-2" />
            Workload Balancer
          </TabsTrigger>
          <TabsTrigger value="scenario">
            <Eye className="w-4 h-4 mr-2" />
            Scenario Planner
          </TabsTrigger>
          <TabsTrigger value="methodology">
            <BookOpen className="w-4 h-4 mr-2" />
            How It Works
          </TabsTrigger>
        </TabsList>

        {/* Resource Planner Tab */}
        <TabsContent value="planner" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>System-Level Resource Planner</CardTitle>
                  <CardDescription>
                    Budget and allocate resources across multiple projects
                  </CardDescription>
                </div>
                <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-5 gap-4 pb-3 border-b font-semibold text-sm text-gray-600">
                  <div>Project</div>
                  <div>Role</div>
                  <div className="text-right">Budgeted (hrs)</div>
                  <div className="text-right">Actual (hrs)</div>
                  <div className="text-right">Available (hrs)</div>
                </div>

                {resourcePlannerData.map((item, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 items-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{item.project}</div>
                    <div className="text-sm text-gray-600">{item.role}</div>
                    <div className="text-right font-semibold">{item.budgeted}</div>
                    <div className="text-right">{item.actual}</div>
                    <div className={`text-right font-semibold ${item.available >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.available >= 0 ? '+' : ''}{item.available}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={resourcePlannerData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="project" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="budgeted" fill="#3b82f6" name="Budgeted Hours" />
                    <Bar dataKey="actual" fill="#10b981" name="Actual Hours" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Resource Pools by Skill */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Pools by Skills & Departments</CardTitle>
              <CardDescription>Organize resources based on common skills and structure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg hover:border-blue-500 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold">Development Team</h4>
                    </div>
                    <Badge>18 members</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">1,440 hrs/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allocated:</span>
                      <span className="font-semibold">1,200 hrs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-semibold text-green-600">240 hrs</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg hover:border-blue-500 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold">Design Team</h4>
                    </div>
                    <Badge>8 members</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">640 hrs/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allocated:</span>
                      <span className="font-semibold">580 hrs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-semibold text-green-600">60 hrs</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg hover:border-blue-500 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold">DevOps Team</h4>
                    </div>
                    <Badge>5 members</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">400 hrs/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allocated:</span>
                      <span className="font-semibold">420 hrs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-semibold text-red-600">-20 hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workload Balancer Tab */}
        <TabsContent value="workload" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Workload Balancer - Heat Map View</CardTitle>
              <CardDescription>
                Visual capacity management with drag-and-drop assignment adjustments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workloadData.map((user, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{user.user}</div>
                          <div className="text-xs text-gray-600">
                            {user.allocated}% allocated • {user.available}% available
                          </div>
                        </div>
                      </div>
                      <Badge className={`${getStatusColor(user.status)} text-white`}>
                        {user.status === 'optimal' && 'Optimal'}
                        {user.status === 'overallocated' && 'Overallocated'}
                        {user.status === 'underutilized' && 'Underutilized'}
                      </Badge>
                    </div>
                    <div className="w-full h-8 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getStatusColor(user.status)} transition-all`}
                        style={{ width: `${Math.min(user.allocated, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-blue-900">Workload Optimization Tips</div>
                    <div className="text-sm text-blue-700 mt-1">
                      • 2 team members are overallocated - consider redistributing tasks<br />
                      • 1 team member has significant capacity - ideal for new assignments<br />
                      • Overall team utilization is healthy at 82.5%
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scenario Planner Tab */}
        <TabsContent value="scenario" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Planner - Strategic Planning</CardTitle>
              <CardDescription>
                Compare multiple workforce scenarios to optimize resource allocation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {scenarioData.map((scenario, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      scenario.scenario === 'Optimized'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{scenario.scenario}</h4>
                      {scenario.scenario === 'Optimized' && (
                        <Badge className="bg-green-500">Recommended</Badge>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Total Cost:</span>
                        <span className="font-semibold">${(scenario.cost / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Resources:</span>
                        <span className="font-semibold">{scenario.resources}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Projects:</span>
                        <span className="font-semibold">{scenario.projects}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Projected ROI:</span>
                        <span className="font-semibold text-green-600">{scenario.roi}%</span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-4"
                      variant={scenario.scenario === 'Optimized' ? 'default' : 'outline'}
                    >
                      {scenario.scenario === 'Optimized' ? 'Apply Scenario' : 'View Details'}
                    </Button>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-semibold mb-4">Scenario Comparison</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={scenarioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="scenario" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="resources" fill="#3b82f6" name="Resources" />
                    <Bar yAxisId="left" dataKey="projects" fill="#10b981" name="Projects" />
                    <Bar yAxisId="right" dataKey="roi" fill="#f59e0b" name="ROI %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Methodology Tab */}
        <TabsContent value="methodology" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>
                Understand the underlying methodology and processes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Resource Allocation</p>
                    <p className="text-2xl font-semibold text-gray-900">Budgeted vs Actual</p>
                    <p className="text-xs text-gray-600 mt-1">Allocate resources based on project needs</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Users className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Workload Balancing</p>
                    <p className="text-2xl font-semibold text-gray-900">Optimal Utilization</p>
                    <p className="text-xs text-gray-600 mt-1">Ensure team members are not overallocated</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Eye className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Scenario Planning</p>
                    <p className="text-2xl font-semibold text-gray-900">Strategic Resource Management</p>
                    <p className="text-xs text-gray-600 mt-1">Compare different workforce scenarios</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Info Card */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900">Staffing Planner Access</div>
              <div className="text-sm text-blue-700 mt-1">
                Access tools: Resource Planner (Resourcing area) • Scenario Planner (Planning module) • 
                Workload Balancer (Team view) • Skill Management (User profiles)
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}