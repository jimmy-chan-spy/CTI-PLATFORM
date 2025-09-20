"use client"

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Shield,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Download,
  AlertTriangle,
  Calendar,
  Clock,
  Globe,
  User,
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

interface ThreatFeed {
  id: string
  title: string
  type: string
  severity: "Critical" | "High" | "Medium" | "Low"
  source: string
  date: string
  status: "Active" | "Investigating" | "Mitigated" | "Closed"
  description: string
  indicators: string[]
  affectedSystems: number
}

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function ThreatFeedsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [sourceFilter, setSourceFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedThreat, setSelectedThreat] = useState<ThreatFeed | null>(null)
  const itemsPerPage = 10

  const threatFeeds: ThreatFeed[] = [
    {
      id: "TH-001",
      title: "Advanced Persistent Threat Campaign Detected",
      type: "APT",
      severity: "Critical",
      source: "Internal SOC",
      date: "2024-01-15T14:30:00Z",
      status: "Active",
      description: "Sophisticated multi-stage attack targeting financial institutions using zero-day exploits.",
      indicators: ["192.168.1.100", "malicious-domain.com", "SHA256:abc123..."],
      affectedSystems: 15,
    },
    {
      id: "TH-002",
      title: "Phishing Campaign Targeting Healthcare Sector",
      type: "Phishing",
      severity: "High",
      source: "Threat Intel Feed",
      date: "2024-01-15T12:15:00Z",
      status: "Investigating",
      description: "Large-scale phishing campaign impersonating healthcare providers to steal credentials.",
      indicators: ["phishing-site.net", "fake-hospital.org"],
      affectedSystems: 8,
    },
    {
      id: "TH-003",
      title: "DDoS Attack on Critical Infrastructure",
      type: "DDoS",
      severity: "Medium",
      source: "External Feed",
      date: "2024-01-14T18:45:00Z",
      status: "Mitigated",
      description: "Distributed denial of service attack targeting power grid management systems.",
      indicators: ["botnet-c2.com", "203.0.113.0/24"],
      affectedSystems: 3,
    },
    {
      id: "TH-004",
      title: "Ransomware Variant Analysis",
      type: "Ransomware",
      severity: "Critical",
      source: "Malware Lab",
      date: "2024-01-14T16:20:00Z",
      status: "Active",
      description: "New ransomware variant with advanced evasion techniques discovered in the wild.",
      indicators: ["SHA256:def456...", "ransom-payment.onion"],
      affectedSystems: 25,
    },
    {
      id: "TH-005",
      title: "Supply Chain Compromise Alert",
      type: "Supply Chain",
      severity: "High",
      source: "Vendor Alert",
      date: "2024-01-14T10:30:00Z",
      status: "Investigating",
      description: "Potential compromise of third-party software vendor affecting multiple organizations.",
      indicators: ["compromised-vendor.com", "update-server.net"],
      affectedSystems: 12,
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
      case "active":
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

  const filteredThreats = threatFeeds.filter((threat) => {
    const matchesSearch =
      threat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      threat.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      threat.source.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === "all" || threat.severity.toLowerCase() === severityFilter
    const matchesSource = sourceFilter === "all" || threat.source.toLowerCase().includes(sourceFilter.toLowerCase())
    const matchesStatus = statusFilter === "all" || threat.status.toLowerCase() === statusFilter

    return matchesSearch && matchesSeverity && matchesSource && matchesStatus
  })

  const sortedThreats = [...filteredThreats].sort((a, b) => {
    let aValue: any = a[sortBy as keyof ThreatFeed]
    let bValue: any = b[sortBy as keyof ThreatFeed]

    if (sortBy === "date") {
      aValue = new Date(aValue).getTime()
      bValue = new Date(bValue).getTime()
    }

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const totalPages = Math.ceil(sortedThreats.length / itemsPerPage)
  const paginatedThreats = sortedThreats.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-8 w-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-gray-100">Threat Feeds</h1>
        </div>
        <p className="text-gray-400">Monitor and analyze security threats from multiple intelligence sources</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Filters and Search */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search threats..."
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

              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="internal">Internal SOC</SelectItem>
                  <SelectItem value="external">External Feed</SelectItem>
                  <SelectItem value="threat">Threat Intel Feed</SelectItem>
                  <SelectItem value="malware">Malware Lab</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="mitigated">Mitigated</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="severity">Severity</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="source">Source</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  {sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  {sortOrder === "asc" ? "Ascending" : "Descending"}
                </Button>
              </div>
              <div className="text-sm text-gray-400">
                Showing {paginatedThreats.length} of {filteredThreats.length} threats
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Threat Feeds Table */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100">Active Threat Feeds</CardTitle>
            <CardDescription className="text-gray-400">
              Latest security threats and intelligence reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-300">Threat ID</TableHead>
                    <TableHead className="text-gray-300">Title</TableHead>
                    <TableHead className="text-gray-300">Type</TableHead>
                    <TableHead className="text-gray-300">Severity</TableHead>
                    <TableHead className="text-gray-300">Source</TableHead>
                    <TableHead className="text-gray-300">Date</TableHead>
                    <TableHead className="text-gray-300">Status</TableHead>
                    <TableHead className="text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedThreats.map((threat, index) => (
                    <motion.tr
                      key={threat.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-gray-800 hover:bg-gray-800/30 transition-colors"
                    >
                      <TableCell className="font-mono text-blue-400">{threat.id}</TableCell>
                      <TableCell className="text-gray-300 max-w-xs truncate">{threat.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-gray-400 border-gray-600">
                          {threat.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(threat.severity)}>{threat.severity}</Badge>
                      </TableCell>
                      <TableCell className="text-gray-400">{threat.source}</TableCell>
                      <TableCell className="text-gray-400 text-sm">{formatDate(threat.date)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(threat.status)}>{threat.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedThreat(threat)}
                                className="text-gray-400 hover:text-gray-100"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="text-gray-100 flex items-center gap-2">
                                  <AlertTriangle className="h-5 w-5 text-orange-400" />
                                  {threat.title}
                                </DialogTitle>
                                <DialogDescription className="text-gray-400">Threat ID: {threat.id}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <AlertTriangle className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Severity</span>
                                    </div>
                                    <Badge className={getSeverityColor(threat.severity)}>{threat.severity}</Badge>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Globe className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Source</span>
                                    </div>
                                    <span className="text-gray-300">{threat.source}</span>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Calendar className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Date</span>
                                    </div>
                                    <span className="text-gray-300">{formatDate(threat.date)}</span>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Clock className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Status</span>
                                    </div>
                                    <Badge className={getStatusColor(threat.status)}>{threat.status}</Badge>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Description</h4>
                                  <p className="text-gray-400 text-sm leading-relaxed">{threat.description}</p>
                                </div>

                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Indicators of Compromise</h4>
                                  <div className="space-y-1">
                                    {threat.indicators.map((indicator, idx) => (
                                      <div
                                        key={idx}
                                        className="bg-gray-800/50 p-2 rounded font-mono text-sm text-blue-400"
                                      >
                                        {indicator}
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-gray-400" />
                                    <span className="text-sm text-gray-400">Affected Systems:</span>
                                    <span className="text-sm text-gray-300">{threat.affectedSystems}</span>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-100">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-400">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800 disabled:opacity-50"
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800 disabled:opacity-50"
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
