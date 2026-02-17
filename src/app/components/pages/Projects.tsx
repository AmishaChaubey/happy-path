import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Progress } from '@/app/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import {
  Calendar,
  Users,
  Clock,
  AlertTriangle,
  TrendingUp,
  Database,
  Layers,
  List,
  Eye,
} from 'lucide-react';

interface ProjectTaskAssignment {
  ownerName: string;
  ownerAgency: string;
  ownerRole: string;
}

interface ProjectTask {
  id: string;
  name: string;
  status: 'not-started' | 'in-progress' | 'blocked' | 'done';
  description: string;
  dueDate: string;
  allocatedHours: number;
  assignment: ProjectTaskAssignment;
}

interface Project {
  id: string;
  name: string;
  agency: string;
  source: 'Workfront' | 'Monday.com' | 'Manual';
  status: 'on-track' | 'at-risk' | 'critical';
  startDate: string;
  endDate: string;
  allocatedHours: number;
  completedHours: number;
  borrowedResources: number;
  riskIndicator: 'low' | 'medium' | 'high';
  tasks: ProjectTask[];
}

interface ProjectSavedFilter {
  id: string;
  name: string;
  searchTerm: string;
  statusFilter: 'all' | Project['status'];
  sourceFilter: 'all' | Project['source'];
  riskFilter: 'all' | Project['riskIndicator'];
}

export function Projects() {
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Project['status']>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | Project['source']>('all');
  const [riskFilter, setRiskFilter] = useState<'all' | Project['riskIndicator']>('all');
  const [savedFilterName, setSavedFilterName] = useState('');
  const [selectedSavedFilterId, setSelectedSavedFilterId] = useState('all-projects');
  const [savedFilters, setSavedFilters] = useState<ProjectSavedFilter[]>([
    {
      id: 'all-projects',
      name: 'All Projects',
      searchTerm: '',
      statusFilter: 'all',
      sourceFilter: 'all',
      riskFilter: 'all',
    },
    {
      id: 'rm-review',
      name: 'RM Review Queue',
      searchTerm: '',
      statusFilter: 'at-risk',
      sourceFilter: 'all',
      riskFilter: 'medium',
    },
    {
      id: 'monday-webhook',
      name: 'Monday.com Intake',
      searchTerm: '',
      statusFilter: 'all',
      sourceFilter: 'Monday.com',
      riskFilter: 'all',
    },
  ]);

  const applyFilterSet = (filterSet: Omit<ProjectSavedFilter, 'id' | 'name'>) => {
    setSearchTerm(filterSet.searchTerm);
    setStatusFilter(filterSet.statusFilter);
    setSourceFilter(filterSet.sourceFilter);
    setRiskFilter(filterSet.riskFilter);
  };

  const applySavedFilter = (filterId: string) => {
    const target = savedFilters.find((f) => f.id === filterId);
    if (!target) return;
    setSelectedSavedFilterId(filterId);
    applyFilterSet({
      searchTerm: target.searchTerm,
      statusFilter: target.statusFilter,
      sourceFilter: target.sourceFilter,
      riskFilter: target.riskFilter,
    });
  };

  const saveCurrentFilter = () => {
    const trimmed = savedFilterName.trim();
    if (!trimmed) return;
    const id = `custom-${Date.now()}`;
    const next: ProjectSavedFilter = {
      id,
      name: trimmed,
      searchTerm,
      statusFilter,
      sourceFilter,
      riskFilter,
    };
    setSavedFilters((prev) => [...prev, next]);
    setSavedFilterName('');
    setSelectedSavedFilterId(id);
  };

  const handleManualFilterChange = () => {
    setSelectedSavedFilterId('custom');
  };

  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
    setShowDetailsDialog(true);
  };

  const projects: Project[] = [
    {
      id: 'PRJ-001',
      name: 'PDF Services',
      agency: 'Acme Digital',
      source: 'Monday.com',
      status: 'on-track',
      startDate: '2026-01-12',
      endDate: '2026-05-30',
      allocatedHours: 2200,
      completedHours: 980,
      borrowedResources: 3,
      riskIndicator: 'low',
      tasks: [
        {
          id: 'TASK-1101',
          name: 'Back-end Schema Mapping',
          status: 'in-progress',
          description: 'Map source PDF schemas to canonical REP schema and validate transformation rules.',
          dueDate: '2026-02-25',
          allocatedHours: 140,
          assignment: {
            ownerName: 'Jacob',
            ownerAgency: 'Creative Co',
            ownerRole: 'Backend Engineer',
          },
        },
        {
          id: 'TASK-1102',
          name: 'Webhook Payload Validation',
          status: 'in-progress',
          description: 'Validate Monday.com webhook payload and reject malformed records.',
          dueDate: '2026-02-28',
          allocatedHours: 96,
          assignment: {
            ownerName: 'Priya Nair',
            ownerAgency: 'Acme Digital',
            ownerRole: 'Integration Engineer',
          },
        },
      ],
    },
    {
      id: 'PRJ-002',
      name: 'Mobile App Redesign',
      agency: 'CreativeCo',
      source: 'Workfront',
      status: 'at-risk',
      startDate: '2023-11-01',
      endDate: '2024-03-15',
      allocatedHours: 1800,
      completedHours: 1200,
      borrowedResources: 5,
      riskIndicator: 'medium',
      tasks: [
        {
          id: 'TASK-2201',
          name: 'Design System Migration',
          status: 'blocked',
          description: 'Migrate reusable components and token sets to the new design system.',
          dueDate: '2024-03-05',
          allocatedHours: 180,
          assignment: {
            ownerName: 'Michael Chen',
            ownerAgency: 'Digital Wave',
            ownerRole: 'UX/UI Designer',
          },
        },
        {
          id: 'TASK-2202',
          name: 'Accessibility Remediation',
          status: 'in-progress',
          description: 'Implement WCAG fixes identified during QA audits.',
          dueDate: '2024-03-11',
          allocatedHours: 120,
          assignment: {
            ownerName: 'Sara Patel',
            ownerAgency: 'CreativeCo',
            ownerRole: 'Frontend Developer',
          },
        },
      ],
    },
    {
      id: 'PRJ-003',
      name: 'Data Analytics Platform',
      agency: 'TechVentures',
      source: 'Workfront',
      status: 'critical',
      startDate: '2023-09-01',
      endDate: '2024-02-28',
      allocatedHours: 3200,
      completedHours: 2100,
      borrowedResources: 8,
      riskIndicator: 'high',
      tasks: [
        {
          id: 'TASK-3301',
          name: 'ETL Pipeline Hardening',
          status: 'in-progress',
          description: 'Optimize ETL jobs and remove failure points in nightly processing.',
          dueDate: '2024-02-21',
          allocatedHours: 260,
          assignment: {
            ownerName: 'David Park',
            ownerAgency: 'TechVentures',
            ownerRole: 'Data Engineer',
          },
        },
        {
          id: 'TASK-3302',
          name: 'Data Quality Rules',
          status: 'not-started',
          description: 'Add validation checks for null, duplicate, and out-of-range values.',
          dueDate: '2024-02-24',
          allocatedHours: 110,
          assignment: {
            ownerName: 'Lina Gomez',
            ownerAgency: 'Acme Digital',
            ownerRole: 'Analytics Engineer',
          },
        },
      ],
    },
    {
      id: 'PRJ-004',
      name: 'E-commerce Platform',
      agency: 'Digital Wave',
      source: 'Manual',
      status: 'on-track',
      startDate: '2024-01-01',
      endDate: '2024-08-31',
      allocatedHours: 4000,
      completedHours: 1500,
      borrowedResources: 2,
      riskIndicator: 'low',
      tasks: [
        {
          id: 'TASK-4401',
          name: 'Checkout API Integration',
          status: 'in-progress',
          description: 'Integrate payment gateway APIs with fraud and retry handling.',
          dueDate: '2024-06-10',
          allocatedHours: 240,
          assignment: {
            ownerName: 'Anita Rao',
            ownerAgency: 'Digital Wave',
            ownerRole: 'Full-Stack Developer',
          },
        },
        {
          id: 'TASK-4402',
          name: 'Catalog Search Index',
          status: 'done',
          description: 'Build index tuning strategy for better search relevance and speed.',
          dueDate: '2024-05-28',
          allocatedHours: 150,
          assignment: {
            ownerName: 'Marcus Lee',
            ownerAgency: 'CreativeCo',
            ownerRole: 'Search Engineer',
          },
        },
      ],
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.agency.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || project.source === sourceFilter;
    const matchesRisk = riskFilter === 'all' || project.riskIndicator === riskFilter;
    return matchesSearch && matchesStatus && matchesSource && matchesRisk;
  });

  const onTrackCount = filteredProjects.filter((project) => project.status === 'on-track').length;
  const atRiskCount = filteredProjects.filter((project) => project.status === 'at-risk').length;
  const criticalCount = filteredProjects.filter((project) => project.status === 'critical').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-1">Read-only project view with intelligence indicators</p>
        </div>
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600">Total Projects</div>
            <div className="text-2xl font-semibold text-gray-900 mt-1">{filteredProjects.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div className="text-sm text-gray-600">On Track</div>
            </div>
            <div className="text-2xl font-semibold text-green-600 mt-1">{onTrackCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full" />
              <div className="text-sm text-gray-600">At Risk</div>
            </div>
            <div className="text-2xl font-semibold text-amber-600 mt-1">{atRiskCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="text-sm text-gray-600">Critical</div>
            </div>
            <div className="text-2xl font-semibold text-red-600 mt-1">{criticalCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={selectedSavedFilterId}
              onChange={(e) => applySavedFilter(e.target.value)}
            >
              <option value="custom">Custom (Current)</option>
              {savedFilters.map((savedFilter) => (
                <option key={savedFilter.id} value={savedFilter.id}>
                  {savedFilter.name}
                </option>
              ))}
            </select>
            <Input
              placeholder="Search by project, ID, agency"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleManualFilterChange();
              }}
              className="lg:col-span-2"
            />
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | Project['status']);
                handleManualFilterChange();
              }}
            >
              <option value="all">All Statuses</option>
              <option value="on-track">On Track</option>
              <option value="at-risk">At Risk</option>
              <option value="critical">Critical</option>
            </select>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value as 'all' | Project['source']);
                handleManualFilterChange();
              }}
            >
              <option value="all">All Sources</option>
              <option value="Monday.com">Monday.com</option>
              <option value="Workfront">Workfront</option>
              <option value="Manual">Manual</option>
            </select>
            <div className="flex gap-2">
              <select
                className="h-10 rounded-md border border-input bg-background px-3 text-sm flex-1"
                value={riskFilter}
                onChange={(e) => {
                  setRiskFilter(e.target.value as 'all' | Project['riskIndicator']);
                  handleManualFilterChange();
                }}
              >
                <option value="all">All Risk Levels</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setSourceFilter('all');
                  setRiskFilter('all');
                  setSelectedSavedFilterId('all-projects');
                }}
              >
                Clear
              </Button>
            </div>
            <Input
              placeholder="New saved filter name"
              value={savedFilterName}
              onChange={(e) => setSavedFilterName(e.target.value)}
            />
            <Button onClick={saveCurrentFilter} disabled={!savedFilterName.trim()}>
              Save Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {viewMode === 'card' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const completionPercentage = (project.completedHours / project.allocatedHours) * 100;
            return (
              <Card
                key={project.id}
                className={
                  project.status === 'critical'
                    ? 'border-red-200'
                    : project.status === 'at-risk'
                      ? 'border-amber-200'
                      : ''
                }
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{project.name}</CardTitle>
                        <Badge variant="outline" className="text-xs">
                          <Database className="w-3 h-3 mr-1" />
                          {project.source}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">{project.id} • {project.agency}</div>
                    </div>
                    <Badge
                      variant={
                        project.status === 'on-track'
                          ? 'default'
                          : project.status === 'at-risk'
                            ? 'secondary'
                            : 'destructive'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-gray-600">Timeline</div>
                        <div className="font-medium">{project.startDate}</div>
                        <div className="text-gray-500 text-xs">to {project.endDate}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-gray-600">Borrowed Resources</div>
                        <div className="font-medium">{project.borrowedResources} resources</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">Progress</span>
                      </div>
                      <span className="font-medium">{completionPercentage.toFixed(0)}%</span>
                    </div>
                    <Progress value={completionPercentage} className="h-2" />
                  </div>
                  <div
                    className={`flex items-start gap-2 p-3 rounded-lg ${
                      project.riskIndicator === 'high'
                        ? 'bg-red-50 border border-red-200'
                        : project.riskIndicator === 'medium'
                          ? 'bg-amber-50 border border-amber-200'
                          : 'bg-green-50 border border-green-200'
                    }`}
                  >
                    {project.riskIndicator === 'low' ? (
                      <TrendingUp className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          project.riskIndicator === 'high' ? 'text-red-600' : 'text-amber-600'
                        }`}
                      />
                    )}
                    <div className="text-sm">
                      <div className="font-medium">
                        {project.riskIndicator === 'low'
                          ? 'Low Delivery Risk'
                          : project.riskIndicator === 'medium'
                            ? 'Medium Delivery Risk'
                            : 'High Delivery Risk'}
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full" onClick={() => openProjectDetails(project)}>
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <Table className="min-w-[920px]">
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Agency</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Borrowed</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => {
                const completionPercentage = (project.completedHours / project.allocatedHours) * 100;
                return (
                  <TableRow key={project.id}>
                    <TableCell>
                      <div className="font-medium">{project.name}</div>
                      <div className="text-xs text-gray-500">{project.id}</div>
                    </TableCell>
                    <TableCell>{project.agency}</TableCell>
                    <TableCell><Badge variant="outline">{project.source}</Badge></TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          project.status === 'on-track'
                            ? 'default'
                            : project.status === 'at-risk'
                              ? 'secondary'
                              : 'destructive'
                        }
                      >
                        {project.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{project.startDate} to {project.endDate}</TableCell>
                    <TableCell>{completionPercentage.toFixed(0)}%</TableCell>
                    <TableCell>{project.borrowedResources}</TableCell>
                    <TableCell className="capitalize">{project.riskIndicator}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => openProjectDetails(project)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
            </Table>
          </div>
        </Card>
      )}

      {filteredProjects.length === 0 && (
        <Card>
          <CardContent className="p-10 text-center text-gray-600">
            No projects match the selected filters.
          </CardContent>
        </Card>
      )}

      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="w-[calc(100vw-1rem)] max-w-[calc(100vw-1rem)] sm:max-w-5xl max-h-[92vh] overflow-y-auto p-4 sm:p-6">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProject.name}</DialogTitle>
                <DialogDescription>
                  Complete project, task, and assignment-owner details for Resource Manager review and approval.
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Card>
                  <CardContent className="p-3">
                    <div className="text-xs text-gray-500">Project ID</div>
                    <div className="font-medium text-sm">{selectedProject.id}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3">
                    <div className="text-xs text-gray-500">Requesting Agency</div>
                    <div className="font-medium text-sm">{selectedProject.agency}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3">
                    <div className="text-xs text-gray-500">Source PPM Tool</div>
                    <div className="font-medium text-sm">{selectedProject.source}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3">
                    <div className="text-xs text-gray-500">Status</div>
                    <div className="font-medium text-sm capitalize">{selectedProject.status}</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Project Details</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                  <div>
                    <div className="text-gray-500">Timeline</div>
                    <div className="font-medium">{selectedProject.startDate} to {selectedProject.endDate}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Allocated / Completed Hours</div>
                    <div className="font-medium">
                      {selectedProject.allocatedHours}h / {selectedProject.completedHours}h
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500">Borrowed Resources</div>
                    <div className="font-medium">{selectedProject.borrowedResources}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Delivery Risk</div>
                    <div className="font-medium capitalize">{selectedProject.riskIndicator}</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Task and Assignment Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table className="min-w-[900px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Assigned Owner</TableHead>
                        <TableHead>Owner Agency</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedProject.tasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell>
                            <div className="font-medium">{task.name}</div>
                            <div className="text-xs text-gray-500">{task.id}</div>
                          </TableCell>
                          <TableCell className="max-w-[260px]">{task.description}</TableCell>
                          <TableCell className="capitalize">{task.status.replace('-', ' ')}</TableCell>
                          <TableCell>{task.dueDate}</TableCell>
                          <TableCell>{task.allocatedHours}h</TableCell>
                          <TableCell>
                            <div className="font-medium">{task.assignment.ownerName}</div>
                            <div className="text-xs text-gray-500">{task.assignment.ownerRole}</div>
                          </TableCell>
                          <TableCell>{task.assignment.ownerAgency}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
