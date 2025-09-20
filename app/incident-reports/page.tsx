"use client"

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AlertTriangle,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Clock,
  User,
  Calendar,
  FileText,
  Shield,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Pause,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface Incident {
  id: string
  title: string
  description: string
  severity: "Critical" | "High" | "Medium" | "Low"
  status: "Open" | "Investigating" | "Mitigated" | "Closed"
  assignee: string
  reporter: string
  createdAt: string
  updatedAt: string
  category: string
  affectedSystems: string[]
  timeline: TimelineEvent[]
  evidence: Evidence[]
}

interface TimelineEvent {
  id: string
  timestamp: string
  action: string
  user: string
  details: string
}

interface Evidence {
  id: string
  type: "Log" | "Screenshot" | "Network Capture" | "File Sample"
  name: string
  size: string
  uploadedBy: string
  uploadedAt: string
}

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function IncidentReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [newIncident, setNewIncident] = useState({
    title: "",
    description: "",
    severity: "Medium",
    category: "Security Breach",
    affectedSystems: "",
  })

  const incidents: Incident[] = [
    {
      id: "INC-001",
      title: "Unauthorized Access to Customer Database",
      description:
        "Suspicious login activity detected on customer database server with multiple failed authentication attempts followed by successful access from unknown IP address.",
      severity: "Critical",
      status: "Investigating",
      assignee: "Sarah Chen",
      reporter: "Security System",
      createdAt: "2024-01-15T09:30:00Z",
      updatedAt: "2024-01-15T14:45:00Z",
      category: "Data Breach",
      affectedSystems: ["Customer DB Server", "Authentication Service", "Web Application"],
      timeline: [
        {
          id: "1",
          timestamp: "2024-01-15T09:30:00Z",
          action: "Incident Created",
          user: "Security System",
          details: "Automated alert triggered by suspicious login patterns",
        },
        {
          id: "2",
          timestamp: "2024-01-15T10:15:00Z",
          action: "Assigned to Analyst",
          user: "John Smith",
          details: "Incident assigned to Sarah Chen for investigation",
        },
        {
          id: "3",
          timestamp: "2024-01-15T14:45:00Z",
          action: "Evidence Collected",
          user: "Sarah Chen",
          details: "Network logs and authentication records collected for analysis",
        },
      ],
      evidence: [
        {
          id: "1",
          type: "Log",
          name: "auth_server_logs.txt",
          size: "2.3 MB",
          uploadedBy: "Sarah Chen",
          uploadedAt: "2024-01-15T14:45:00Z",
        },
        {
          id: "2",
          type: "Network Capture",
          name: "suspicious_traffic.pcap",
          size: "15.7 MB",
          uploadedBy: "Sarah Chen",
          uploadedAt: "2024-01-15T14:50:00Z",
        },
      ],
    },
    {
      id: "INC-002",
      title: "Malware Detection on Workstation",
      description:
        "Endpoint protection system detected and quarantined malware on employee workstation in accounting department.",
      severity: "High",
      status: "Mitigated",
      assignee: "Mike Johnson",
      reporter: "Endpoint Protection",
      createdAt: "2024-01-14T16:20:00Z",
      updatedAt: "2024-01-15T08:30:00Z",
      category: "Malware",
      affectedSystems: ["Workstation-ACC-015", "File Server"],
      timeline: [
        {
          id: "1",
          timestamp: "2024-01-14T16:20:00Z",
          action: "Incident Created",
          user: "Endpoint Protection",
          details: "Malware detected and automatically quarantined",
        },
        {
          id: "2",
          timestamp: "2024-01-14T17:00:00Z",
          action: "Investigation Started",
          user: "Mike Johnson",
          details: "Began forensic analysis of infected workstation",
        },
        {
          id: "3",
          timestamp: "2024-01-15T08:30:00Z",
          action: "Incident Mitigated",
          user: "Mike Johnson",
          details: "Malware removed, system cleaned and patched",
        },
      ],
      evidence: [
        {
          id: "1",
          type: "File Sample",
          name: "malware_sample.exe",
          size: "1.2 MB",
          uploadedBy: "Mike Johnson",
          uploadedAt: "2024-01-14T17:15:00Z",
        },
      ],
    },
    {
      id: "INC-003",
      title: "DDoS Attack on Web Services",
      description:
        "Distributed denial of service attack targeting company website and API endpoints causing service degradation.",
      severity: "Medium",
      status: "Closed",
      assignee: "Lisa Wang",
      reporter: "Network Monitoring",
      createdAt: "2024-01-13T11:45:00Z",
      updatedAt: "2024-01-13T18:20:00Z",
      category: "Network Attack",
      affectedSystems: ["Web Server Cluster", "API Gateway", "Load Balancer"],
      timeline: [
        {
          id: "1",
          timestamp: "2024-01-13T11:45:00Z",
          action: "Incident Created",
          user: "Network Monitoring",
          details: "Unusual traffic patterns detected",
        },
        {
          id: "2",
          timestamp: "2024-01-13T12:30:00Z",
          action: "Mitigation Applied",
          user: "Lisa Wang",
          details: "DDoS protection activated, traffic filtered",
        },
        {
          id: "3",
          timestamp: "2024-01-13T18:20:00Z",
          action: "Incident Closed",
          user: "Lisa Wang",
          details: "Attack subsided, services fully restored",
        },
      ],
      evidence: [
        {
          id: "1",
          type: "Network Capture",
          name: "ddos_traffic_analysis.pcap",
          size: "45.2 MB",
          uploadedBy: "Lisa Wang",
          uploadedAt: "2024-01-13T13:00:00Z",
        },
      ],
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "investigating":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "mitigated":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "closed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return <XCircle className="h-4 w-4" />
      case "investigating":
        return <AlertCircle className="h-4 w-4" />
      case "mitigated":
        return <Pause className="h-4 w-4" />
      case "closed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === "all" || incident.severity.toLowerCase() === severityFilter
    const matchesStatus = statusFilter === "all" || incident.status.toLowerCase() === statusFilter
    const matchesCategory =
      categoryFilter === "all" || incident.category.toLowerCase().includes(categoryFilter.toLowerCase())

    return matchesSearch && matchesSeverity && matchesStatus && matchesCategory
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const handleCreateIncident = () => {
    // In a real app, this would make an API call
    console.log("Creating incident:", newIncident)
    setIsCreateModalOpen(false)
    setNewIncident({
      title: "",
      description: "",
      severity: "Medium",
      category: "Security Breach",
      affectedSystems: "",
    })
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="h-8 w-8 text-orange-400" />
              <h1 className="text-3xl font-bold text-gray-100">Incident Reports</h1>
            </div>
            <p className="text-gray-400">Track and manage security incidents and response activities</p>
          </div>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                <Plus className="h-4 w-4 mr-2" />
                New Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-gray-100">Create New Incident</DialogTitle>
                <DialogDescription className="text-gray-400">
                  Report a new security incident for investigation
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-gray-300">
                    Incident Title
                  </Label>
                  <Input
                    id="title"
                    value={newIncident.title}
                    onChange={(e) => setNewIncident({ ...newIncident, title: e.target.value })}
                    className="bg-gray-800/50 border-gray-700 text-gray-100"
                    placeholder="Brief description of the incident"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-gray-300">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={newIncident.description}
                    onChange={(e) => setNewIncident({ ...newIncident, description: e.target.value })}
                    className="bg-gray-800/50 border-gray-700 text-gray-100"
                    placeholder="Detailed description of what happened"
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="severity" className="text-gray-300">
                      Severity
                    </Label>
                    <Select
                      value={newIncident.severity}
                      onValueChange={(value) => setNewIncident({ ...newIncident, severity: value })}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gray-700">
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-gray-300">
                      Category
                    </Label>
                    <Select
                      value={newIncident.category}
                      onValueChange={(value) => setNewIncident({ ...newIncident, category: value })}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gray-700">
                        <SelectItem value="Security Breach">Security Breach</SelectItem>
                        <SelectItem value="Data Breach">Data Breach</SelectItem>
                        <SelectItem value="Malware">Malware</SelectItem>
                        <SelectItem value="Network Attack">Network Attack</SelectItem>
                        <SelectItem value="Phishing">Phishing</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="systems" className="text-gray-300">
                    Affected Systems
                  </Label>
                  <Input
                    id="systems"
                    value={newIncident.affectedSystems}
                    onChange={(e) => setNewIncident({ ...newIncident, affectedSystems: e.target.value })}
                    className="bg-gray-800/50 border-gray-700 text-gray-100"
                    placeholder="Comma-separated list of affected systems"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="border-gray-700 text-gray-300"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleCreateIncident} className="bg-gradient-to-r from-blue-500 to-cyan-500">
                    Create Incident
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Filters */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search incidents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 focus:border-blue-500 text-gray-100 placeholder-gray-400"
                />
              </div>

              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="mitigated">Mitigated</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="security">Security Breach</SelectItem>
                  <SelectItem value="data">Data Breach</SelectItem>
                  <SelectItem value="malware">Malware</SelectItem>
                  <SelectItem value="network">Network Attack</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Incidents Table */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100">Active Incidents</CardTitle>
            <CardDescription className="text-gray-400">
              Security incidents requiring attention and response
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-300">Incident ID</TableHead>
                    <TableHead className="text-gray-300">Title</TableHead>
                    <TableHead className="text-gray-300">Severity</TableHead>
                    <TableHead className="text-gray-300">Status</TableHead>
                    <TableHead className="text-gray-300">Assignee</TableHead>
                    <TableHead className="text-gray-300">Created</TableHead>
                    <TableHead className="text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIncidents.map((incident, index) => (
                    <motion.tr
                      key={incident.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-gray-800 hover:bg-gray-800/30 transition-colors"
                    >
                      <TableCell className="font-mono text-blue-400">{incident.id}</TableCell>
                      <TableCell className="text-gray-300 max-w-xs truncate">{incident.title}</TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(incident.severity)}>{incident.severity}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(incident.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(incident.status)}
                            {incident.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-400">{incident.assignee}</TableCell>
                      <TableCell className="text-gray-400 text-sm">{formatDate(incident.createdAt)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedIncident(incident)}
                                className="text-gray-400 hover:text-gray-100"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-900 border-gray-800 max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle className="text-gray-100 flex items-center gap-2">
                                  <AlertTriangle className="h-5 w-5 text-orange-400" />
                                  {incident.title}
                                </DialogTitle>
                                <DialogDescription className="text-gray-400">
                                  Incident ID: {incident.id} • Category: {incident.category}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-6">
                                {/* Incident Overview */}
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <AlertTriangle className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Severity</span>
                                    </div>
                                    <Badge className={getSeverityColor(incident.severity)}>{incident.severity}</Badge>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Activity className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Status</span>
                                    </div>
                                    <Badge className={getStatusColor(incident.status)}>
                                      <div className="flex items-center gap-1">
                                        {getStatusIcon(incident.status)}
                                        {incident.status}
                                      </div>
                                    </Badge>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <User className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Assignee</span>
                                    </div>
                                    <span className="text-gray-300">{incident.assignee}</span>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Calendar className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Created</span>
                                    </div>
                                    <span className="text-gray-300">{formatDate(incident.createdAt)}</span>
                                  </div>
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Description</h4>
                                  <p className="text-gray-400 text-sm leading-relaxed">{incident.description}</p>
                                </div>

                                {/* Affected Systems */}
                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Affected Systems</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {incident.affectedSystems.map((system, idx) => (
                                      <Badge key={idx} variant="outline" className="text-gray-400 border-gray-600">
                                        <Shield className="h-3 w-3 mr-1" />
                                        {system}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {/* Timeline */}
                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Timeline</h4>
                                  <div className="space-y-3">
                                    {incident.timeline.map((event) => (
                                      <div key={event.id} className="flex gap-3 p-3 bg-gray-800/30 rounded-lg">
                                        <Clock className="h-4 w-4 text-gray-400 mt-1" />
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-medium text-gray-300">{event.action}</span>
                                            <span className="text-xs text-gray-500">{formatDate(event.timestamp)}</span>
                                          </div>
                                          <p className="text-sm text-gray-400">{event.details}</p>
                                          <p className="text-xs text-gray-500 mt-1">by {event.user}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Evidence */}
                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Evidence</h4>
                                  <div className="space-y-2">
                                    {incident.evidence.map((evidence) => (
                                      <div
                                        key={evidence.id}
                                        className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg"
                                      >
                                        <FileText className="h-4 w-4 text-blue-400" />
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2">
                                            <span className="text-sm text-gray-300">{evidence.name}</span>
                                            <Badge variant="outline" className="text-xs">
                                              {evidence.type}
                                            </Badge>
                                          </div>
                                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                                            <span>{evidence.size}</span>
                                            <span>Uploaded by {evidence.uploadedBy}</span>
                                            <span>{formatDate(evidence.uploadedAt)}</span>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-100">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
