import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, BookOpen, Calculator, Shield, Target } from 'lucide-react';

export function FinancialDashboard() {
  const monthlyTrend = [
    { month: 'Aug', borrowCost: 145000, lendRevenue: 98000, margin: 32000 },
    { month: 'Sep', borrowCost: 168000, lendRevenue: 112000, margin: 45000 },
    { month: 'Oct', borrowCost: 192000, lendRevenue: 128000, margin: 38000 },
    { month: 'Nov', borrowCost: 156000, lendRevenue: 105000, margin: 52000 },
    { month: 'Dec', borrowCost: 178000, lendRevenue: 118000, margin: 41000 },
    { month: 'Jan', borrowCost: 185000, lendRevenue: 122000, margin: 48000 },
  ];

  const projectFinancials = [
    { 
      project: 'Digital Transformation', 
      allocated: 240000, 
      actual: 218000, 
      variance: 22000,
      margin: 48000,
      status: 'on-track'
    },
    { 
      project: 'Mobile App Redesign', 
      allocated: 180000, 
      actual: 195000, 
      variance: -15000,
      margin: 32000,
      status: 'over-budget'
    },
    { 
      project: 'Data Analytics Platform', 
      allocated: 320000, 
      actual: 285000, 
      variance: 35000,
      margin: 68000,
      status: 'on-track'
    },
    { 
      project: 'E-commerce Platform', 
      allocated: 400000, 
      actual: 412000, 
      variance: -12000,
      margin: 58000,
      status: 'over-budget'
    },
  ];

  const agencySettlement = [
    { agency: 'Acme Digital', borrowCost: 145000, lendRevenue: 98000, netPosition: -47000 },
    { agency: 'CreativeCo', borrowCost: 67000, lendRevenue: 122000, netPosition: 55000 },
    { agency: 'TechVentures', borrowCost: 98000, lendRevenue: 156000, netPosition: 58000 },
    { agency: 'Digital Wave', borrowCost: 52000, lendRevenue: 78000, netPosition: 26000 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Financial Dashboard</h1>
        <p className="text-gray-600 mt-1">Track borrowing costs, lending revenue, and margin analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Total Borrow Cost (MTD)</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">$185K</div>
            <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
              <TrendingUp className="w-3 h-3" />
              +3.9% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Total Lend Revenue (MTD)</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">$122K</div>
            <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
              <TrendingUp className="w-3 h-3" />
              +3.4% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Project Margin (Avg)</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">$51.5K</div>
            <div className="flex items-center gap-1 text-xs text-amber-600 mt-1">
              <TrendingDown className="w-3 h-3" />
              -2.1% margin drift
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Settlement Pending</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">$247K</div>
            <div className="text-xs text-gray-500 mt-1">Across 4 agencies</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">By Project</TabsTrigger>
          <TabsTrigger value="settlement">Settlement Report</TabsTrigger>
          <TabsTrigger value="methodology">How It Works</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Financial Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${(value as number / 1000).toFixed(0)}K`} />
                    <Legend />
                    <Line type="monotone" dataKey="borrowCost" stroke="#ef4444" strokeWidth={2} name="Borrow Cost" />
                    <Line type="monotone" dataKey="lendRevenue" stroke="#10b981" strokeWidth={2} name="Lend Revenue" />
                    <Line type="monotone" dataKey="margin" stroke="#3b82f6" strokeWidth={2} name="Margin" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Agency Net Position</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={agencySettlement}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="agency" angle={-15} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${(value as number / 1000).toFixed(0)}K`} />
                    <Legend />
                    <Bar dataKey="netPosition" name="Net Position" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project-Level Financial Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectFinancials.map((project) => (
                  <div key={project.project} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{project.project}</div>
                      </div>
                      <Badge variant={project.status === 'on-track' ? 'default' : 'destructive'}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Allocated</div>
                        <div className="font-semibold text-gray-900">
                          ${(project.allocated / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Actual</div>
                        <div className="font-semibold text-gray-900">
                          ${(project.actual / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Variance</div>
                        <div className={`font-semibold ${project.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {project.variance >= 0 ? '+' : ''}${(project.variance / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Margin</div>
                        <div className="font-semibold text-blue-600">
                          ${(project.margin / 1000).toFixed(0)}K
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settlement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Agency Settlement Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {agencySettlement.map((agency) => (
                  <div key={agency.agency} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-semibold text-gray-900">{agency.agency}</div>
                      <Badge variant={agency.netPosition >= 0 ? 'default' : 'secondary'}>
                        {agency.netPosition >= 0 ? 'Net Receiver' : 'Net Payer'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Borrow Cost</div>
                        <div className="font-semibold text-red-600">
                          ${(agency.borrowCost / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Lend Revenue</div>
                        <div className="font-semibold text-green-600">
                          ${(agency.lendRevenue / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Net Position</div>
                        <div className={`font-semibold text-lg ${agency.netPosition >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {agency.netPosition >= 0 ? '+' : ''}${(agency.netPosition / 1000).toFixed(0)}K
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                How Financial Dashboard Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-3">📊 Overview</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  The Financial Dashboard tracks all monetary flows across resource borrowing and lending within your agency network. 
                  It provides real-time margin analytics, cost tracking, and revenue intelligence to ensure profitable operations and 
                  prevent margin erosion.
                </p>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🧮 Key Financial Formulas</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Project Margin',
                      formula: 'Margin = (Project Revenue - Total Resource Cost - Overhead) × 100',
                      description: 'Calculated per project based on allocated budget vs. actual resource costs including borrowed resources.',
                      example: 'If Project Budget = $240K, Actual Cost = $218K, Overhead = $12K, then Margin = $10K (4.2%)',
                    },
                    {
                      title: 'Borrow Cost',
                      formula: 'Borrow Cost = Σ(Borrowed Resource Hours × Partner Rate Card)',
                      description: 'Total cost paid to partner agencies for borrowed resources based on contracted rate cards.',
                      example: 'Developer borrowed for 160 hrs @ $125/hr = $20K borrow cost',
                    },
                    {
                      title: 'Lend Revenue',
                      formula: 'Lend Revenue = Σ(Lent Resource Hours × Your Rate Card)',
                      description: 'Revenue earned from lending your resources to partner agencies.',
                      example: 'Designer lent for 120 hrs @ $95/hr = $11.4K lend revenue',
                    },
                    {
                      title: 'Net Position',
                      formula: 'Net Position = Lend Revenue - Borrow Cost',
                      description: 'Net financial balance with each agency. Positive = owed money, Negative = owe money.',
                      example: 'If you borrowed $67K and lent $122K, Net Position = +$55K (CreativeCo owes you)',
                    },
                    {
                      title: 'Margin Drift',
                      formula: 'Margin Drift = (Current Margin - Planned Margin) / Planned Margin × 100',
                      description: 'Percentage deviation from planned margin. Negative drift indicates margin erosion.',
                      example: 'Planned 20% margin but achieved 18% = -10% margin drift',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <div className="font-semibold text-sm text-blue-900 mb-2">{item.title}</div>
                      <code className="text-xs bg-white px-2 py-1 rounded border block mb-2">
                        {item.formula}
                      </code>
                      <p className="text-sm text-blue-800 mb-2">{item.description}</p>
                      <div className="text-xs text-blue-700 bg-blue-100 px-3 py-2 rounded">
                        <strong>Example:</strong> {item.example}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🔍 Revenue Leakage Detection</h3>
                <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <div className="font-semibold text-sm text-red-900 mb-2">Automated Detection Logic</div>
                  <div className="space-y-2 text-sm text-red-800">
                    <div><strong>🚨 Trigger 1:</strong> Project spending &gt;105% of allocated budget</div>
                    <div><strong>🚨 Trigger 2:</strong> Margin drift exceeds -5% from baseline</div>
                    <div><strong>🚨 Trigger 3:</strong> Borrowed resource cost &gt; lent revenue for 2+ consecutive months</div>
                    <div><strong>🚨 Trigger 4:</strong> Untracked hours detected (hours worked but not logged in Workfront)</div>
                  </div>
                  <div className="mt-3 p-3 bg-white rounded border border-red-200">
                    <div className="text-xs font-medium text-red-900 mb-1">Recommended Actions:</div>
                    <ul className="text-xs text-red-800 space-y-1">
                      <li>• Review rate cards for borrowed resources</li>
                      <li>• Audit project allocations for over-staffing</li>
                      <li>• Negotiate better lending rates with partners</li>
                      <li>• Enable automatic alerts for future projects</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">📈 Data Sources & Integration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      icon: <Calculator className="w-5 h-5 text-green-600" />,
                      title: 'Workfront Integration',
                      description: 'Project budgets, allocated hours, actual hours tracked from PPM system',
                    },
                    {
                      icon: <DollarSign className="w-5 h-5 text-blue-600" />,
                      title: 'Rate Card Master',
                      description: 'Hourly rates for all roles, updated automatically when rate cards change',
                    },
                    {
                      icon: <Shield className="w-5 h-5 text-purple-600" />,
                      title: 'Contract Data',
                      description: 'Borrow/lend terms from Tie-Up agreements ensure accurate cost calculations',
                    },
                    {
                      icon: <Target className="w-5 h-5 text-amber-600" />,
                      title: 'Timesheet Data',
                      description: 'Actual hours worked by borrowed/lent resources for precise billing',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 p-3 bg-gray-50 rounded-lg border">
                      <div className="flex-shrink-0 p-2 bg-white rounded-lg">
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-900">{item.title}</div>
                        <div className="text-xs text-gray-600 mt-1">{item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">💡 Use Cases & Best Practices</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: 'Monthly Financial Reviews',
                      description: 'Use the Monthly Trends chart to identify seasonal patterns in borrowing/lending. Adjust resource planning for high-demand periods.',
                    },
                    {
                      title: 'Project Budget Monitoring',
                      description: 'Check "By Project" tab weekly to catch budget overruns early. Set up alerts for projects exceeding 90% of allocated budget.',
                    },
                    {
                      title: 'Agency Settlement Planning',
                      description: 'Review Net Position monthly to plan cash flow. Schedule settlements before net position exceeds $100K to maintain healthy relationships.',
                    },
                    {
                      title: 'Margin Optimization',
                      description: 'If margin drift is negative, analyze if borrowed resources are too expensive or if you\'re under-charging clients.',
                    },
                  ].map((useCase, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border">
                      <div className="font-semibold text-sm text-gray-900 mb-1">{useCase.title}</div>
                      <div className="text-sm text-gray-600">{useCase.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">❓ Frequently Asked Questions</h3>
                <div className="space-y-3">
                  {[
                    {
                      q: 'Why is my borrow cost higher than lend revenue?',
                      a: 'This indicates you\'re using more borrowed resources than you\'re lending out. Consider expanding your talent pool or negotiating better lending rates.',
                    },
                    {
                      q: 'How often is financial data updated?',
                      a: 'Real-time. Data syncs from Workfront every 15 minutes and rate card changes reflect immediately.',
                    },
                    {
                      q: 'What causes margin drift?',
                      a: 'Common causes: scope creep (unplanned hours), expensive borrowed resources, rate card mismatches, or untracked overhead costs.',
                    },
                    {
                      q: 'Can I export settlement reports for accounting?',
                      a: 'Yes. Click the Export button on Settlement Report tab to download CSV/Excel files for your finance team.',
                    },
                  ].map((faq, idx) => (
                    <div key={idx} className="p-4 bg-blue-50 rounded-lg">
                      <div className="font-semibold text-sm text-blue-900 mb-1 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        {faq.q}
                      </div>
                      <div className="text-sm text-blue-800 ml-6">{faq.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-amber-900">Margin Drift Detected</div>
              <div className="text-sm text-amber-700 mt-1">
                2 projects showing margin erosion. Review allocation-level costs and consider rate card adjustments.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}