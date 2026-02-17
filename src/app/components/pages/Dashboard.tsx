import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { CampaignWidgets } from '@/app/components/CampaignWidgets';
import { mockCampaigns } from '@/data/mockCampaignData';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle,
  ArrowUp,
  ArrowDown,
  ClipboardCheck,
  ArrowRight
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const stats = [
    {
      label: 'Total Resources',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      label: 'Active Agencies',
      value: '23',
      change: '+3',
      trend: 'up',
      icon: Building2,
      color: 'green'
    },
    {
      label: 'Avg Utilization',
      value: '78.5%',
      change: '+5.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'purple'
    },
    {
      label: 'Total Revenue (MTD)',
      value: '$2.4M',
      change: '-3.1%',
      trend: 'down',
      icon: DollarSign,
      color: 'orange'
    },
  ];

  const utilizationData = [
    { month: 'Aug', internal: 75, borrowed: 12, lent: 18 },
    { month: 'Sep', internal: 78, borrowed: 15, lent: 22 },
    { month: 'Oct', internal: 82, borrowed: 18, lent: 25 },
    { month: 'Nov', internal: 76, borrowed: 14, lent: 20 },
    { month: 'Dec', internal: 79, borrowed: 16, lent: 23 },
    { month: 'Jan', internal: 81, borrowed: 19, lent: 26 },
  ];

  const roleDistribution = [
    { name: 'Software Engineer', value: 420 },
    { name: 'UX Designer', value: 180 },
    { name: 'Product Manager', value: 95 },
    { name: 'Data Analyst', value: 142 },
    { name: 'QA Engineer', value: 210 },
    { name: 'Other', value: 200 },
  ];

  const projectHealth = [
    { status: 'On Track', count: 45, color: '#10b981' },
    { status: 'At Risk', count: 12, color: '#f59e0b' },
    { status: 'Critical', count: 5, color: '#ef4444' },
  ];

  const recentBorrowRequests = [
    { id: 1, agency: 'Acme Digital', role: 'Senior Developer', status: 'pending', duration: '3 months', cost: '$45K' },
    { id: 2, agency: 'CreativeCo', role: 'UX Designer', status: 'approved', duration: '2 months', cost: '$28K' },
    { id: 3, agency: 'TechVentures', role: 'Product Manager', status: 'pending', duration: '6 months', cost: '$72K' },
    { id: 4, agency: 'Digital Wave', role: 'Data Engineer', status: 'rejected', duration: '4 months', cost: '$52K' },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#6b7280'];

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Executive Dashboard</h1>
        <p className="text-gray-600 mt-1">Resource and Engagement Platform Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Utilization Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Utilization Trends (Last 6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="internal" stroke="#3b82f6" strokeWidth={2} name="Internal" />
                <Line type="monotone" dataKey="borrowed" stroke="#8b5cf6" strokeWidth={2} name="Borrowed" />
                <Line type="monotone" dataKey="lent" stroke="#10b981" strokeWidth={2} name="Lent" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Resource Distribution by Role</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Project Health & Recent Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Health */}
        <Card>
          <CardHeader>
            <CardTitle>Project Health Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projectHealth.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-700">{item.status}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{item.count} projects</span>
                </div>
              ))}
              <div className="pt-4 mt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">Total Active</span>
                  <span className="text-lg font-semibold text-gray-900">62</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Borrow Requests */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Borrow Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentBorrowRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{request.agency}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{request.role}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {request.duration} • {request.cost}
                    </div>
                  </div>
                  <Badge 
                    variant={
                      request.status === 'approved' ? 'default' : 
                      request.status === 'rejected' ? 'destructive' : 
                      'secondary'
                    }
                  >
                    {request.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Resource Approvals Widget */}
      <Card className="border-amber-200 bg-amber-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-amber-600" />
              <CardTitle className="text-amber-900">Pending Resource Approvals</CardTitle>
            </div>
            <Badge variant="outline" className="bg-white border-amber-300 text-amber-700">
              3 Awaiting Review
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-200">
              <div className="flex-1">
                <div className="font-medium text-gray-900">Sarah Mitchell - Senior Full-Stack Developer</div>
                <div className="text-sm text-gray-600 mt-1">
                  Digital Transformation Initiative • API Integration & Microservices Architecture
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="text-gray-600">480 hours</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-green-700 font-medium">$175/hr billing</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-blue-700 font-semibold">40% margin</span>
                </div>
              </div>
              <Badge variant="outline" className="text-red-600 bg-red-50 border-red-200">
                High Priority
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-200">
              <div className="flex-1">
                <div className="font-medium text-gray-900">Michael Chen - UX/UI Designer</div>
                <div className="text-sm text-gray-600 mt-1">
                  Mobile App Redesign • User Interface Design & Prototyping
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="text-gray-600">320 hours</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-green-700 font-medium">$125/hr billing</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-blue-700 font-semibold">36% margin</span>
                </div>
              </div>
              <Badge variant="outline" className="text-amber-600 bg-amber-50 border-amber-200">
                Medium Priority
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-200">
              <div className="flex-1">
                <div className="font-medium text-gray-900">David Park - Data Engineer</div>
                <div className="text-sm text-gray-600 mt-1">
                  Data Analytics Platform • ETL Pipeline Development
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="text-gray-600">640 hours</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-green-700 font-medium">$165/hr billing</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-blue-700 font-semibold">42% margin</span>
                </div>
              </div>
              <Badge variant="outline" className="text-red-600 bg-red-50 border-red-200">
                High Priority
              </Badge>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-amber-200">
            <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-100">
              View All Resource Approvals
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alerts & Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>System Alerts & Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium text-amber-900">High Utilization Detected</div>
                <div className="text-sm text-amber-700 mt-1">
                  5 resources are over 95% utilized. Consider redistributing workload or initiating borrow requests.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium text-blue-900">Hidden Capacity Identified</div>
                <div className="text-sm text-blue-700 mt-1">
                  12 resources with shareable capacity detected across 4 agencies. View in Hidden Capacity Radar.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium text-red-900">Tie-Up Expiring Soon</div>
                <div className="text-sm text-red-700 mt-1">
                  Tie-up with "Digital Wave Agency" expires in 15 days. 3 active allocations will be affected.
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaign Widgets */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <CampaignWidgets campaigns={mockCampaigns} />
        </CardContent>
      </Card>
    </div>
  );
}