import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Plus, Clock, CheckCircle, XCircle, AlertCircle, Users, DollarSign, BookOpen, Shield, GitBranch, FileCheck, Layers, List } from 'lucide-react';

interface BorrowRequest {
  id: string;
  requestedBy: string;
  agency: string;
  project: string;
  role: string;
  duration: string;
  hours: number;
  partnerAgency: string;
  estimatedCost: string;
  status: 'pending' | 'approved' | 'rejected';
  createdDate: string;
  suggestedResources: number;
}

export function BorrowRequests() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BorrowRequest['status']>('all');

  const requests: BorrowRequest[] = [
    {
      id: 'BR-001',
      requestedBy: 'John Smith',
      agency: 'Acme Digital',
      project: 'Digital Transformation Initiative',
      role: 'Senior Developer',
      duration: '3 months',
      hours: 480,
      partnerAgency: 'CreativeCo',
      estimatedCost: '$72,000',
      status: 'pending',
      createdDate: '2024-01-28',
      suggestedResources: 3
    },
    {
      id: 'BR-002',
      requestedBy: 'Sarah Johnson',
      agency: 'TechVentures',
      project: 'Mobile App Redesign',
      role: 'UX Designer',
      duration: '2 months',
      hours: 320,
      partnerAgency: 'Digital Wave',
      estimatedCost: '$32,000',
      status: 'approved',
      createdDate: '2024-01-25',
      suggestedResources: 5
    },
    {
      id: 'BR-003',
      requestedBy: 'Michael Chen',
      agency: 'CreativeCo',
      project: 'Data Analytics Platform',
      role: 'Data Analyst',
      duration: '4 months',
      hours: 640,
      partnerAgency: 'Acme Digital',
      estimatedCost: '$54,400',
      status: 'rejected',
      createdDate: '2024-01-20',
      suggestedResources: 2
    },
  ];

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.partnerAgency.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = filteredRequests.filter((r) => r.status === 'pending').length;
  const approvedCount = filteredRequests.filter((r) => r.status === 'approved').length;
  const rejectedCount = filteredRequests.filter((r) => r.status === 'rejected').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Borrow Requests</h1>
          <p className="text-gray-600 mt-1">Manage resource borrowing across agency network</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Create Borrow Request
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Total Requests</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">{filteredRequests.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="text-2xl font-semibold text-amber-600 mt-1">{pendingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <div className="text-sm text-gray-600">Approved</div>
            </div>
            <div className="text-2xl font-semibold text-green-600 mt-1">{approvedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-600" />
              <div className="text-sm text-gray-600">Rejected</div>
            </div>
            <div className="text-2xl font-semibold text-red-600 mt-1">{rejectedCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="Search by request ID, requester, project, partner agency"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:col-span-2"
            />
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | BorrowRequest['status'])}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="requests" className="space-y-6">
        <TabsList>
          <TabsTrigger value="requests">All Requests</TabsTrigger>
          <TabsTrigger value="methodology">How It Works</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Borrow Requests</CardTitle>
                <div className="flex items-center rounded-md border bg-white p-1">
                  <Button
                    variant={viewMode === 'card' ? 'default' : 'ghost'}
                    size="sm"
                    className="h-8 px-2"
                    onClick={() => setViewMode('card')}
                  >
                    <Layers className="w-4 h-4 mr-1" />
                    Card
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    className="h-8 px-2"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4 mr-1" />
                    List
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredRequests.map((request) => (
                    <Card key={request.id} className="border-gray-200">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-gray-900">{request.id}</div>
                            <div className="text-sm text-gray-600">{request.requestedBy} ({request.agency})</div>
                          </div>
                          <Badge variant={
                            request.status === 'approved' ? 'default' :
                            request.status === 'rejected' ? 'destructive' :
                            'secondary'
                          }>
                            {request.status}
                          </Badge>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{request.project}</div>
                          <div className="text-sm text-gray-600">{request.role} for {request.duration}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <div className="text-xs text-gray-500">Partner Agency</div>
                            <div className="font-medium">{request.partnerAgency}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Hours</div>
                            <div className="font-medium">{request.hours}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Suggested Resources</div>
                            <div className="font-medium">{request.suggestedResources}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Est. Cost</div>
                            <div className="font-semibold">{request.estimatedCost}</div>
                          </div>
                        </div>
                        <div>
                          {request.status === 'pending' ? (
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="px-2">
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="px-2">
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button size="sm" variant="outline">View</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Requested By</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Partner Agency</TableHead>
                    <TableHead>Suggested Resources</TableHead>
                    <TableHead>Est. Cost</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-32">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono text-sm">{request.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{request.requestedBy}</div>
                          <div className="text-sm text-gray-500">{request.agency}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium text-gray-900 truncate">{request.project}</div>
                          <div className="text-sm text-gray-500">{request.hours} hours</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.role}</Badge>
                      </TableCell>
                      <TableCell>{request.duration}</TableCell>
                      <TableCell className="font-medium">{request.partnerAgency}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{request.suggestedResources}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{request.estimatedCost}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          request.status === 'approved' ? 'default' :
                          request.status === 'rejected' ? 'destructive' :
                          'secondary'
                        }>
                          {request.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {request.status === 'pending' ? (
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" className="px-2">
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="px-2">
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline">View</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                How Borrow Requests Work
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-3">📊 Overview</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Borrow Requests enable agencies to request resources from partner agencies when internal capacity is exhausted. 
                  The system uses intelligent routing to suggest optimal partners based on cost, availability, contract terms, 
                  and historical performance while maintaining governance and approval workflows.
                </p>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🔄 Request Workflow</h3>
                <div className="space-y-4">
                  {[
                    {
                      step: '1',
                      title: 'Internal Check First',
                      description: 'System automatically checks your internal capacity before suggesting external partners. Promotes internal utilization.',
                      color: 'blue',
                    },
                    {
                      step: '2',
                      title: 'Smart Routing Engine',
                      description: 'If no internal capacity, routing engine analyzes all partner agencies with active tie-up contracts.',
                      color: 'purple',
                    },
                    {
                      step: '3',
                      title: 'Partner Ranking',
                      description: 'Partners ranked by: Cost efficiency (40%), Availability (30%), Past performance (20%), Contract terms (10%).',
                      color: 'green',
                    },
                    {
                      step: '4',
                      title: 'Approval Workflow',
                      description: 'Request routed to your Resource Manager → Partner Agency → Contract validation → Final approval.',
                      color: 'amber',
                    },
                    {
                      step: '5',
                      title: 'Resource Assignment',
                      description: 'Once approved, partner agency assigns specific resource(s) meeting skill requirements.',
                      color: 'red',
                    },
                    {
                      step: '6',
                      title: 'Tracking & Billing',
                      description: 'Hours tracked via Workfront. Costs auto-calculated using partner rate cards. Appears in Financial Dashboard.',
                      color: 'cyan',
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-${item.color}-100 text-${item.color}-700 flex items-center justify-center font-bold text-sm`}>
                        {item.step}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-900">{item.title}</div>
                        <div className="text-sm text-gray-600 mt-1">{item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🧮 Cost Estimation Formula</h3>
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <div className="font-semibold text-sm text-green-900 mb-2">Estimated Cost Calculation</div>
                  <code className="text-xs bg-white px-2 py-1 rounded border block mb-2">
                    Estimated Cost = Required Hours × Partner Rate Card × Duration Factor
                  </code>
                  <p className="text-sm text-green-800 mb-2">
                    Duration Factor adjusts for long-term commitments: &lt;1 month = 1.0x, 1-3 months = 0.95x, 3+ months = 0.90x
                  </p>
                  <div className="text-xs text-green-700 bg-green-100 px-3 py-2 rounded">
                    <strong>Example:</strong> 480 hours × $150/hr × 0.95 (3-month commitment) = $68,400
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🎯 Routing Engine Logic</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="font-semibold text-sm text-blue-900 mb-2">Partner Scoring Algorithm</div>
                    <code className="text-xs bg-white px-2 py-1 rounded border block mb-2">
                      Score = (Cost Efficiency × 0.4) + (Availability × 0.3) + (Past Success × 0.2) + (Contract Terms × 0.1)
                    </code>
                    <div className="space-y-2 text-sm text-blue-800 mt-3">
                      <div><strong>Cost Efficiency:</strong> Partner rate vs. average market rate. Lower = better score.</div>
                      <div><strong>Availability:</strong> Current capacity in requested role. More available hours = higher score.</div>
                      <div><strong>Past Success:</strong> Historical project completion rate and quality scores from previous borrows.</div>
                      <div><strong>Contract Terms:</strong> Active tie-up with favorable terms (turnaround time, cancellation policy).</div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <div className="font-semibold text-sm text-purple-900 mb-2">Internal-First Policy</div>
                    <p className="text-sm text-purple-800">
                      Before suggesting external partners, system checks Hidden Capacity Radar for internal resources with:
                    </p>
                    <ul className="text-sm text-purple-800 mt-2 space-y-1 ml-4">
                      <li>• &lt;70% utilization in requested role</li>
                      <li>• Matching or adjacent skill sets</li>
                      <li>• Availability within requested timeframe</li>
                    </ul>
                    <p className="text-xs text-purple-700 mt-3 bg-purple-100 px-3 py-2 rounded">
                      This prevents unnecessary external costs and maximizes internal talent utilization.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">🔒 Governance & Approvals</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      icon: <Shield className="w-5 h-5 text-blue-600" />,
                      title: 'Multi-Level Approval',
                      description: 'Resource Manager → Finance Review (if &gt;$50K) → Partner Agency Confirmation',
                    },
                    {
                      icon: <FileCheck className="w-5 h-5 text-green-600" />,
                      title: 'Contract Validation',
                      description: 'System verifies active tie-up contract exists before routing request',
                    },
                    {
                      icon: <GitBranch className="w-5 h-5 text-purple-600" />,
                      title: 'No Auto-Assignment',
                      description: 'All requests require explicit approval. No automated resource allocation',
                    },
                    {
                      icon: <DollarSign className="w-5 h-5 text-amber-600" />,
                      title: 'Budget Checks',
                      description: 'Project budget validated before submission. Prevents over-commitment',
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
                <h3 className="text-lg font-semibold mb-4">💡 Best Practices</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: 'Plan Ahead',
                      description: 'Submit borrow requests 2-3 weeks in advance. Partner agencies need time to allocate resources and coordinate.',
                    },
                    {
                      title: 'Provide Context',
                      description: 'Detailed business justification speeds up approval. Include project urgency, client impact, and why internal resources cannot be used.',
                    },
                    {
                      title: 'Use Auto-Routing',
                      description: 'Let the routing engine suggest partners unless you have specific reasons to prefer one. Auto-routing optimizes for cost and quality.',
                    },
                    {
                      title: 'Monitor Costs',
                      description: 'Borrowed resources appear in Financial Dashboard. Review weekly to catch budget overruns early.',
                    },
                  ].map((tip, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border">
                      <div className="font-semibold text-sm text-gray-900 mb-1">{tip.title}</div>
                      <div className="text-sm text-gray-600">{tip.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">❓ Frequently Asked Questions</h3>
                <div className="space-y-3">
                  {[
                    {
                      q: 'What happens if no partner agencies have capacity?',
                      a: 'Request enters a queue and partner agencies are notified. You can also expand your search to agencies outside your current tie-up network.',
                    },
                    {
                      q: 'Can I cancel a borrow request after approval?',
                      a: 'Yes, but cancellation policies depend on your tie-up contract. Typically, cancellations within 48 hours of start date incur penalties.',
                    },
                    {
                      q: 'How are borrowed resources tracked?',
                      a: 'Borrowed resources log hours in Workfront just like internal resources. Hours are tagged with source agency for billing.',
                    },
                    {
                      q: 'What if the borrowed resource underperforms?',
                      a: 'Contact the partner agency\'s Resource Manager. Most tie-up contracts include replacement clauses for underperforming resources.',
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

          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-blue-900">Routing & Recommendation Engine Active</div>
                  <div className="text-sm text-blue-700 mt-1">
                    Internal-first routing logic applied. Partner suggestions are cost-optimized and utilization-aware with explainable scoring.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Borrow Request</DialogTitle>
            <DialogDescription>
              Request resources from partner agencies to fulfill staffing gaps
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="project">Project</Label>
                <Select>
                  <SelectTrigger id="project">
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="p1">Digital Transformation Initiative</SelectItem>
                    <SelectItem value="p2">Mobile App Redesign</SelectItem>
                    <SelectItem value="p3">Data Analytics Platform</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Required Role</Label>
                <Select>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dev">Senior Developer</SelectItem>
                    <SelectItem value="designer">UX Designer</SelectItem>
                    <SelectItem value="pm">Product Manager</SelectItem>
                    <SelectItem value="analyst">Data Analyst</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (months)</Label>
                <Input id="duration" type="number" placeholder="3" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hours">Total Hours</Label>
                <Input id="hours" type="number" placeholder="480" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="partner">Preferred Partner Agency (Optional)</Label>
              <Select>
                <SelectTrigger id="partner">
                  <SelectValue placeholder="Auto-route based on cost & availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto-route (Recommended)</SelectItem>
                  <SelectItem value="creative">CreativeCo</SelectItem>
                  <SelectItem value="tech">TechVentures</SelectItem>
                  <SelectItem value="wave">Digital Wave</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="justification">Business Justification</Label>
              <Textarea 
                id="justification" 
                placeholder="Describe why this resource is needed and business impact..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowCreateDialog(false)}>Submit Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
