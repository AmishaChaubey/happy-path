import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Eye, AlertCircle, TrendingUp, Shield, Users, BookOpen, Calculator, Target, Zap, Lock } from 'lucide-react';

export function HiddenCapacity() {
  const capacitySignals = [
    {
      role: 'Senior Developer',
      agency: 'Acme Digital',
      availableHours: 240,
      resources: 6,
      liquidity: 'green',
      validTieUps: 3,
      avgCostRate: 150,
      timeHorizon: '3 months'
    },
    {
      role: 'UX Designer',
      agency: 'CreativeCo',
      availableHours: 180,
      resources: 4,
      liquidity: 'green',
      validTieUps: 5,
      avgCostRate: 100,
      timeHorizon: '2 months'
    },
    {
      role: 'Product Manager',
      agency: 'TechVentures',
      availableHours: 120,
      resources: 3,
      liquidity: 'amber',
      validTieUps: 2,
      avgCostRate: 140,
      timeHorizon: '4 months'
    },
    {
      role: 'Data Analyst',
      agency: 'Digital Wave',
      availableHours: 80,
      resources: 2,
      liquidity: 'red',
      validTieUps: 1,
      avgCostRate: 85,
      timeHorizon: '2 months'
    },
  ];

  const heatmapData = [
    { role: 'Senior Developer', acme: 'green', creative: 'amber', tech: 'green', wave: 'red' },
    { role: 'UX Designer', acme: 'amber', creative: 'green', tech: 'amber', wave: 'amber' },
    { role: 'Product Manager', acme: 'green', creative: 'red', tech: 'amber', wave: 'red' },
    { role: 'Data Analyst', acme: 'red', creative: 'amber', tech: 'green', wave: 'red' },
    { role: 'QA Engineer', acme: 'amber', creative: 'green', tech: 'red', wave: 'amber' },
  ];

  const getLiquidityColor = (liquidity: string) => {
    switch (liquidity) {
      case 'green': return 'bg-green-500';
      case 'amber': return 'bg-amber-500';
      case 'red': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getLiquidityBorder = (liquidity: string) => {
    switch (liquidity) {
      case 'green': return 'border-green-200 bg-green-50';
      case 'amber': return 'border-amber-200 bg-amber-50';
      case 'red': return 'border-red-200 bg-red-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 flex items-center gap-3">
          <Eye className="w-8 h-8 text-blue-600" />
          Hidden Capacity Radar
        </h1>
        <p className="text-gray-600 mt-1">Strategic differentiator - Identify shareable unused capacity</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="signals">Capacity Signals</TabsTrigger>
          <TabsTrigger value="methodology">How It Works</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-blue-900">Governance & Trust Safeguards Active</div>
                  <div className="text-sm text-blue-700 mt-1">
                    All capacity signals are aggregated and anonymized. No individual performance exposure. Agency opt-in required.
                    Advisory-only insights with explainable signals.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-gray-600">Shareable Capacity</div>
                <div className="text-2xl font-semibold text-gray-900 mt-1">1,240 hrs</div>
                <div className="text-xs text-gray-500 mt-1">Across 15 role types</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <div className="text-sm text-gray-600">High Liquidity</div>
                </div>
                <div className="text-2xl font-semibold text-green-600 mt-1">8 pools</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full" />
                  <div className="text-sm text-gray-600">Medium Liquidity</div>
                </div>
                <div className="text-2xl font-semibold text-amber-600 mt-1">5 pools</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="text-sm text-gray-600">Low Liquidity</div>
                </div>
                <div className="text-2xl font-semibold text-red-600 mt-1">2 pools</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Heatmap Tab */}
        <TabsContent value="heatmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Executive Heatmap - Role × Agency × Time Horizon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium text-gray-700">Role</th>
                      <th className="text-center p-3 font-medium text-gray-700">Acme Digital</th>
                      <th className="text-center p-3 font-medium text-gray-700">CreativeCo</th>
                      <th className="text-center p-3 font-medium text-gray-700">TechVentures</th>
                      <th className="text-center p-3 font-medium text-gray-700">Digital Wave</th>
                    </tr>
                  </thead>
                  <tbody>
                    {heatmapData.map((row) => (
                      <tr key={row.role} className="border-b">
                        <td className="p-3 font-medium text-gray-900">{row.role}</td>
                        <td className="p-3">
                          <div className={`w-16 h-16 mx-auto rounded-lg ${getLiquidityColor(row.acme)}`} />
                        </td>
                        <td className="p-3">
                          <div className={`w-16 h-16 mx-auto rounded-lg ${getLiquidityColor(row.creative)}`} />
                        </td>
                        <td className="p-3">
                          <div className={`w-16 h-16 mx-auto rounded-lg ${getLiquidityColor(row.tech)}`} />
                        </td>
                        <td className="p-3">
                          <div className={`w-16 h-16 mx-auto rounded-lg ${getLiquidityColor(row.wave)}`} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-6 mt-4 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded" />
                  <span className="text-sm text-gray-600">High Liquidity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-amber-500 rounded" />
                  <span className="text-sm text-gray-600">Medium Liquidity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded" />
                  <span className="text-sm text-gray-600">Low Liquidity</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Capacity Signals Tab */}
        <TabsContent value="signals" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capacitySignals.map((signal) => (
              <Card key={`${signal.role}-${signal.agency}`} className={getLiquidityBorder(signal.liquidity)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{signal.role}</CardTitle>
                      <div className="text-sm text-gray-600 mt-1">{signal.agency}</div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getLiquidityColor(signal.liquidity)}`} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Available Hours</div>
                      <div className="text-xl font-semibold text-gray-900">{signal.availableHours} hrs</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Time Horizon</div>
                      <div className="text-xl font-semibold text-gray-900">{signal.timeHorizon}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-3 border-t">
                    <div>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                        <Users className="w-3 h-3" />
                        Resources
                      </div>
                      <div className="font-semibold text-gray-900">{signal.resources}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                        <TrendingUp className="w-3 h-3" />
                        Avg Rate
                      </div>
                      <div className="font-semibold text-gray-900">${signal.avgCostRate}/hr</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Valid Tie-Ups</div>
                      <div className="font-semibold text-gray-900">{signal.validTieUps}</div>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg border ${
                    signal.liquidity === 'green' ? 'bg-green-50 border-green-200' :
                    signal.liquidity === 'amber' ? 'bg-amber-50 border-amber-200' :
                    'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-start gap-2">
                      <Eye className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        signal.liquidity === 'green' ? 'text-green-600' :
                        signal.liquidity === 'amber' ? 'text-amber-600' :
                        'text-red-600'
                      }`} />
                      <div className="text-sm">
                        <div className={`font-medium ${
                          signal.liquidity === 'green' ? 'text-green-900' :
                          signal.liquidity === 'amber' ? 'text-amber-900' :
                          'text-red-900'
                        }`}>
                          {signal.liquidity === 'green' ? 'High Shareable Liquidity' :
                           signal.liquidity === 'amber' ? 'Medium Shareable Liquidity' :
                           'Low Shareable Liquidity'}
                        </div>
                        <div className={`mt-1 ${
                          signal.liquidity === 'green' ? 'text-green-700' :
                          signal.liquidity === 'amber' ? 'text-amber-700' :
                          'text-red-700'
                        }`}>
                          {signal.liquidity === 'green' && 
                            `${signal.resources} resources with ${signal.availableHours}hrs available. ${signal.validTieUps} active tie-ups enable immediate sharing.`}
                          {signal.liquidity === 'amber' && 
                            `Moderate capacity detected. Consider expanding tie-up network for better utilization.`}
                          {signal.liquidity === 'red' && 
                            `Limited shareable capacity. Tie-up expansion needed to unlock value.`}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">View Explainable Signal Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-purple-900">Advisory-Only Recommendations</div>
                  <div className="text-sm text-purple-700 mt-1">
                    Hidden Capacity Radar provides strategic insights only. No auto-assignment or individual performance scoring.
                    All actions require manual approval and contract validation.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* How It Works Tab */}
        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                How Hidden Capacity Radar Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-3">📊 Overview</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Hidden Capacity Radar is a strategic intelligence tool that identifies underutilized resources across 
                  your agency network. It uses anonymized, aggregated data to reveal shareable capacity while protecting 
                  individual privacy and maintaining governance controls.
                </p>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🔍 Detection Algorithm</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Utilization Analysis',
                      description: 'Resources with <70% utilization over 4-week rolling period are flagged as having available capacity.',
                      formula: 'Utilization = (Allocated Hours / Total Available Hours) × 100',
                    },
                    {
                      title: 'Skill Versatility Scoring',
                      description: 'Resources with multi-role capabilities receive higher versatility scores, making them more shareable.',
                      formula: 'Versatility = (Secondary Skills / Total Skills) × Proficiency Level',
                    },
                    {
                      title: 'Tie-Up Validation',
                      description: 'Only capacity from agencies with active, approved tie-up contracts appears in results.',
                      formula: 'Valid Tie-Ups = Active Contracts × Contract Liquidity Rating',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <div className="font-semibold text-sm text-blue-900 mb-2">{item.title}</div>
                      <p className="text-sm text-blue-800 mb-2">{item.description}</p>
                      <code className="text-xs bg-white px-2 py-1 rounded border block">
                        {item.formula}
                      </code>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🎯 Liquidity Score Calculation</h3>
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <div className="font-semibold text-sm text-green-900 mb-2">Formula</div>
                  <code className="text-xs bg-white px-2 py-1 rounded border block mb-3">
                    Liquidity Score = (Available Hours × 0.4) + (Valid Tie-Ups × 0.3) + (Skill Match × 0.3)
                  </code>
                  <div className="space-y-2 text-xs text-green-800">
                    <div><strong>🟢 High (80-100):</strong> Immediately shareable with multiple tie-up options</div>
                    <div><strong>🟡 Medium (50-79):</strong> Shareable with some constraints or limited tie-ups</div>
                    <div><strong>🔴 Low (0-49):</strong> Limited shareability, tie-up expansion recommended</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🔒 Governance & Privacy</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      icon: <Shield className="w-5 h-5 text-blue-600" />,
                      title: 'Anonymization',
                      description: 'Individual resource data is never exposed. All signals are aggregated by role and agency.',
                    },
                    {
                      icon: <Lock className="w-5 h-5 text-purple-600" />,
                      title: 'Agency Opt-In',
                      description: 'Agencies must explicitly opt-in to share capacity data. Can be disabled anytime.',
                    },
                    {
                      icon: <Target className="w-5 h-5 text-green-600" />,
                      title: 'Advisory Only',
                      description: 'No auto-assignment. All recommendations require manual approval and contract validation.',
                    },
                    {
                      icon: <Zap className="w-5 h-5 text-amber-600" />,
                      title: 'Explainable Signals',
                      description: 'Every recommendation includes reasoning and data sources for full transparency.',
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
                <h3 className="text-lg font-semibold mb-4">💡 Use Cases & Benefits</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: 'Emergency Project Coverage',
                      description: 'Quickly identify available resources when your team is at capacity. See which partner agencies have developers, designers, or PMs ready to deploy.',
                    },
                    {
                      title: 'Cost Optimization',
                      description: 'Leverage underutilized resources from partner agencies instead of hiring externally. Reduce bench costs while maximizing network value.',
                    },
                    {
                      title: 'Strategic Planning',
                      description: 'Use capacity heatmaps to inform tie-up expansion decisions. Identify which skill gaps could be filled through partnerships.',
                    },
                    {
                      title: 'Fair Resource Distribution',
                      description: 'Ensure equitable distribution of opportunities across your network while maintaining high-quality matches.',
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
                      q: 'Is individual resource performance exposed?',
                      a: 'No. All data is aggregated by role and agency. Individual names, performance metrics, and utilization are never shown.',
                    },
                    {
                      q: 'How often is the radar updated?',
                      a: 'Capacity signals refresh every 6 hours based on utilization data from connected PPM tools (Workfront, etc.).',
                    },
                    {
                      q: 'Can we disable Hidden Capacity for our agency?',
                      a: 'Yes. Agencies can opt-out completely via Settings → Hidden Capacity Controls. This removes all your data from the radar.',
                    },
                    {
                      q: 'What if a signal suggests a resource but they\'re unavailable?',
                      a: 'Signals are advisory only. Always validate availability directly with the agency before making any commitments.',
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
    </div>
  );
}