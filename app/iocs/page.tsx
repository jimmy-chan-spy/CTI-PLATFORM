"use client"

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Target,
  Search,
  Filter,
  Plus,
  Eye,
  Download,
  Upload,
  MoreHorizontal,
  Globe,
  Hash,
  Server,
  FileText,
  Calendar,
  User,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface IOC {
  id: string
  value: string
  type: "IP Address" | "Domain" | "URL" | "File Hash" | "Email" | "Registry Key"
  status: "Active" | "Reviewed" | "False Positive" | "Expired"
  confidence: "High" | "Medium" | "Low"
  source: string
  detectionDate: string
  lastSeen: string
  description: string
  tags: string[]
  threatActor?: string
  malwareFamily?: string
  references: string[]
}

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function IOCsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [confidenceFilter, setConfidenceFilter] = useState("all")
  const [selectedIOCs, setSelectedIOCs] = useState<string[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedIOC, setSelectedIOC] = useState<IOC | null>(null)
  const [newIOC, setNewIOC] = useState({
    value: "",
    type: "IP Address",
    confidence: "Medium",
    source: "",
    description: "",
    tags: "",
  })

  const iocs: IOC[] = [
    {
      id: "IOC-001",
      value: "192.168.100.45",
      type: "IP Address",
      status: "Active",
      confidence: "High",
      source: "Internal Honeypot",
      detectionDate: "2024-01-15T10:30:00Z",
      lastSeen: "2024-01-15T14:20:00Z",
      description: "Suspicious IP address attempting brute force attacks on SSH services",
      tags: ["brute-force", "ssh", "malicious"],
      threatActor: "APT-29",
      references: ["https://threat-intel.example.com/report-001"],
    },
    {
      id: "IOC-002",
      value: "malicious-domain.com",
      type: "Domain",
      status: "Active",
      confidence: "High",
      source: "Threat Intel Feed",
      detectionDate: "2024-01-14T16:45:00Z",
      lastSeen: "2024-01-15T12:30:00Z",
      description: "Command and control domain for banking trojan",
      tags: ["c2", "banking-trojan", "malware"],
      malwareFamily: "Zeus",
      references: ["https://malware-tracker.example.com/zeus-c2"],
    },
    {
      id: "IOC-003",
      value: "a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456",
      type: "File Hash",
      status: "Reviewed",
      confidence: "Medium",
      source: "Malware Lab",
      detectionDate: "2024-01-13T09:15:00Z",
      lastSeen: "2024-01-14T08:45:00Z",
      description: "SHA256 hash of suspected ransomware payload",
      tags: ["ransomware", "payload", "encryption"],
      malwareFamily: "Ryuk",
      references: [],
    },
    {
      id: "IOC-004",
      value: "phishing-site.net/login",
      type: "URL",
      status: "Active",
      confidence: "High",
      source: "Email Security Gateway",
      detectionDate: "2024-01-15T11:20:00Z",
      lastSeen: "2024-01-15T13:45:00Z",
      description: "Phishing URL impersonating banking login page",
      tags: ["phishing", "banking", "credential-theft"],
      references: ["https://phishtank.example.com/report-456"],
    },
    {
      id: "IOC-005",
      value: "attacker@evil-domain.org",
      type: "Email",
      status: "False Positive",
      confidence: "Low",
      source: "Email Analysis",
      detectionDate: "2024-01-12T14:30:00Z",
      lastSeen: "2024-01-12T14:30:00Z",
      description: "Email address initially flagged but determined to be legitimate",
      tags: ["false-positive", "email"],
      references: [],
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "IP Address":
        return <Server className="h-4 w-4" />
      case "Domain":
      case "URL":
        return <Globe className="h-4 w-4" />
      case "File Hash":
        return <Hash className="h-4 w-4" />
      case "Email":
        return <FileText className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "reviewed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "false positive":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
      case "expired":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return <AlertTriangle className="h-3 w-3" />
      case "reviewed":
        return <CheckCircle className="h-3 w-3" />
      case "false positive":
        return <Shield className="h-3 w-3" />
      case "expired":
        return <Clock className="h-3 w-3" />
      default:
        return <Target className="h-3 w-3" />
    }
  }

  const getConfidenceColor = (confidence: string) => {
    switch (confidence.toLowerCase()) {
      case "high":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const filteredIOCs = iocs.filter((ioc) => {
    const matchesSearch =
      ioc.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ioc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ioc.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = typeFilter === "all" || ioc.type.toLowerCase().includes(typeFilter.toLowerCase())
    const matchesStatus = statusFilter === "all" || ioc.status.toLowerCase() === statusFilter
    const matchesConfidence = confidenceFilter === "all" || ioc.confidence.toLowerCase() === confidenceFilter

    return matchesSearch && matchesType && matchesStatus && matchesConfidence
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const handleSelectAll = () => {
    if (selectedIOCs.length === filteredIOCs.length) {
      setSelectedIOCs([])
    } else {
      setSelectedIOCs(filteredIOCs.map((ioc) => ioc.id))
    }
  }

  const handleSelectIOC = (iocId: string) => {
    setSelectedIOCs((prev) => (prev.includes(iocId) ? prev.filter((id) => id !== iocId) : [...prev, iocId]))
  }

  const handleBulkAction = (action: string) => {
    console.log(`Performing ${action} on IOCs:`, selectedIOCs)
    // In a real app, this would make API calls
    setSelectedIOCs([])
  }

  const handleCreateIOC = () => {
    console.log("Creating IOC:", newIOC)
    setIsCreateModalOpen(false)
    setNewIOC({
      value: "",
      type: "IP Address",
      confidence: "Medium",
      source: "",
      description: "",
      tags: "",
    })
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-8 w-8 text-cyan-400" />
              <h1 className="text-3xl font-bold text-gray-100">Indicators of Compromise</h1>
            </div>
            <p className="text-gray-400">Manage and track security indicators and threat intelligence</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add IOC
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-gray-100">Add New IOC</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Add a new indicator of compromise to the database
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="value" className="text-gray-300">
                      IOC Value
                    </Label>
                    <Input
                      id="value"
                      value={newIOC.value}
                      onChange={(e) => setNewIOC({ ...newIOC, value: e.target.value })}
                      className="bg-gray-800/50 border-gray-700 text-gray-100"
                      placeholder="Enter IP, domain, hash, etc."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="type" className="text-gray-300">
                        Type
                      </Label>
                      <Select value={newIOC.type} onValueChange={(value) => setNewIOC({ ...newIOC, type: value })}>
                        <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          <SelectItem value="IP Address">IP Address</SelectItem>
                          <SelectItem value="Domain">Domain</SelectItem>
                          <SelectItem value="URL">URL</SelectItem>
                          <SelectItem value="File Hash">File Hash</SelectItem>
                          <SelectItem value="Email">Email</SelectItem>
                          <SelectItem value="Registry Key">Registry Key</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confidence" className="text-gray-300">
                        Confidence
                      </Label>
                      <Select
                        value={newIOC.confidence}
                        onValueChange={(value) => setNewIOC({ ...newIOC, confidence: value })}
                      >
                        <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="source" className="text-gray-300">
                      Source
                    </Label>
                    <Input
                      id="source"
                      value={newIOC.source}
                      onChange={(e) => setNewIOC({ ...newIOC, source: e.target.value })}
                      className="bg-gray-800/50 border-gray-700 text-gray-100"
                      placeholder="Source of the IOC"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-gray-300">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={newIOC.description}
                      onChange={(e) => setNewIOC({ ...newIOC, description: e.target.value })}
                      className="bg-gray-800/50 border-gray-700 text-gray-100"
                      placeholder="Description of the threat"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tags" className="text-gray-300">
                      Tags
                    </Label>
                    <Input
                      id="tags"
                      value={newIOC.tags}
                      onChange={(e) => setNewIOC({ ...newIOC, tags: e.target.value })}
                      className="bg-gray-800/50 border-gray-700 text-gray-100"
                      placeholder="Comma-separated tags"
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
                    <Button onClick={handleCreateIOC} className="bg-gradient-to-r from-blue-500 to-cyan-500">
                      Add IOC
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Filters and Bulk Actions */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search IOCs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 focus:border-blue-500 text-gray-100 placeholder-gray-400"
                />
              </div>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="ip">IP Address</SelectItem>
                  <SelectItem value="domain">Domain</SelectItem>
                  <SelectItem value="url">URL</SelectItem>
                  <SelectItem value="hash">File Hash</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="false positive">False Positive</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>

              <Select value={confidenceFilter} onValueChange={setConfidenceFilter}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-100">
                  <SelectValue placeholder="Confidence" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Confidence</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedIOCs.length > 0 && (
              <div className="flex items-center gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <span className="text-sm text-blue-400">{selectedIOCs.length} IOCs selected</span>
                <div className="flex items-center gap-2 ml-auto">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("mark-reviewed")}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Mark Reviewed
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("export")}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("delete")}
                    className="border-red-700 text-red-400 hover:bg-red-900/20"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* IOCs Table */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100">Indicators of Compromise</CardTitle>
            <CardDescription className="text-gray-400">
              Showing {filteredIOCs.length} of {iocs.length} IOCs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedIOCs.length === filteredIOCs.length && filteredIOCs.length > 0}
                        onCheckedChange={handleSelectAll}
                        className="border-gray-600 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                      />
                    </TableHead>
                    <TableHead className="text-gray-300">IOC Value</TableHead>
                    <TableHead className="text-gray-300">Type</TableHead>
                    <TableHead className="text-gray-300">Status</TableHead>
                    <TableHead className="text-gray-300">Confidence</TableHead>
                    <TableHead className="text-gray-300">Source</TableHead>
                    <TableHead className="text-gray-300">Detection Date</TableHead>
                    <TableHead className="text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIOCs.map((ioc, index) => (
                    <motion.tr
                      key={ioc.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-gray-800 hover:bg-gray-800/30 transition-colors"
                    >
                      <TableCell>
                        <Checkbox
                          checked={selectedIOCs.includes(ioc.id)}
                          onCheckedChange={() => handleSelectIOC(ioc.id)}
                          className="border-gray-600 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                        />
                      </TableCell>
                      <TableCell className="font-mono text-blue-400 max-w-xs truncate">{ioc.value}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-gray-400 border-gray-600">
                          <div className="flex items-center gap-1">
                            {getTypeIcon(ioc.type)}
                            {ioc.type}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(ioc.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(ioc.status)}
                            {ioc.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getConfidenceColor(ioc.confidence)}>{ioc.confidence}</Badge>
                      </TableCell>
                      <TableCell className="text-gray-400">{ioc.source}</TableCell>
                      <TableCell className="text-gray-400 text-sm">{formatDate(ioc.detectionDate)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedIOC(ioc)}
                                className="text-gray-400 hover:text-gray-100"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="text-gray-100 flex items-center gap-2">
                                  <Target className="h-5 w-5 text-cyan-400" />
                                  IOC Details
                                </DialogTitle>
                                <DialogDescription className="text-gray-400">
                                  {ioc.id} • {ioc.type}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="p-4 bg-gray-800/30 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    {getTypeIcon(ioc.type)}
                                    <span className="text-sm text-gray-400">IOC Value</span>
                                  </div>
                                  <p className="font-mono text-blue-400 break-all">{ioc.value}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <AlertTriangle className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Status</span>
                                    </div>
                                    <Badge className={getStatusColor(ioc.status)}>
                                      <div className="flex items-center gap-1">
                                        {getStatusIcon(ioc.status)}
                                        {ioc.status}
                                      </div>
                                    </Badge>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Shield className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Confidence</span>
                                    </div>
                                    <Badge className={getConfidenceColor(ioc.confidence)}>{ioc.confidence}</Badge>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <User className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Source</span>
                                    </div>
                                    <span className="text-gray-300">{ioc.source}</span>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Calendar className="h-4 w-4 text-gray-400" />
                                      <span className="text-sm text-gray-400">Detection Date</span>
                                    </div>
                                    <span className="text-gray-300">{formatDate(ioc.detectionDate)}</span>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Description</h4>
                                  <p className="text-gray-400 text-sm leading-relaxed">{ioc.description}</p>
                                </div>

                                <div className="space-y-2">
                                  <h4 className="text-gray-300 font-medium">Tags</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {ioc.tags.map((tag, idx) => (
                                      <Badge key={idx} variant="outline" className="text-gray-400 border-gray-600">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {(ioc.threatActor || ioc.malwareFamily) && (
                                  <div className="grid grid-cols-2 gap-4">
                                    {ioc.threatActor && (
                                      <div className="space-y-2">
                                        <h4 className="text-gray-300 font-medium">Threat Actor</h4>
                                        <span className="text-gray-400">{ioc.threatActor}</span>
                                      </div>
                                    )}
                                    {ioc.malwareFamily && (
                                      <div className="space-y-2">
                                        <h4 className="text-gray-300 font-medium">Malware Family</h4>
                                        <span className="text-gray-400">{ioc.malwareFamily}</span>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {ioc.references.length > 0 && (
                                  <div className="space-y-2">
                                    <h4 className="text-gray-300 font-medium">References</h4>
                                    <div className="space-y-1">
                                      {ioc.references.map((ref, idx) => (
                                        <a
                                          key={idx}
                                          href={ref}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="block text-blue-400 hover:text-blue-300 text-sm underline"
                                        >
                                          {ref}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-100">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-gray-900 border-gray-700">
                              <DropdownMenuItem className="text-gray-300 hover:bg-gray-800">
                                Mark as Reviewed
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-gray-300 hover:bg-gray-800">
                                Mark as False Positive
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-gray-300 hover:bg-gray-800">
                                Export Details
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-400 hover:bg-red-900/20">
                                Delete IOC
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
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
