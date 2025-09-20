"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Shield,
  Activity,
  AlertTriangle,
  Target,
  TrendingUp,
  Settings,
  Search,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Zap,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { CyberBackground, MatrixRain, CyberGrid } from "@/components/cyber-background"

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const kpiData = [
    {
      title: "Total Threats",
      value: "1,247",
      change: "+12%",
      icon: Shield,
      color: "text-red-400",
      href: "/threat-feeds",
      glowClass: "threat-glow",
    },
    {
      title: "Active Incidents",
      value: "23",
      change: "-8%",
      icon: AlertTriangle,
      color: "text-orange-400",
      href: "/incident-reports",
      glowClass: "warning-glow",
    },
    {
      title: "High-Risk IOCs",
      value: "156",
      change: "+5%",
      icon: Target,
      color: "text-yellow-400",
      href: "/iocs",
      glowClass: "warning-glow",
    },
    {
      title: "Mitigations Applied",
      value: "89",
      change: "+15%",
      icon: Activity,
      color: "text-green-400",
      href: "/analytics",
      glowClass: "success-glow",
    },
  ]

  const threatFeed = [
    { id: "TH-001", type: "Malware", severity: "Critical", date: "2024-01-15", status: "Active" },
    { id: "TH-002", type: "Phishing", severity: "High", date: "2024-01-15", status: "Investigating" },
    { id: "TH-003", type: "DDoS", severity: "Medium", date: "2024-01-14", status: "Mitigated" },
    { id: "TH-004", type: "Ransomware", severity: "Critical", date: "2024-01-14", status: "Active" },
  ]

  const recentIncidents = [
    { title: "Suspicious Network Activity Detected", time: "2 hours ago", severity: "high" },
    { title: "Malware Signature Updated", time: "4 hours ago", severity: "medium" },
    { title: "Failed Login Attempts Blocked", time: "6 hours ago", severity: "low" },
  ]

  const navigationItems = [
    { name: "Dashboard", icon: Activity, active: true, href: "/" },
    { name: "Threat Feeds", icon: Shield, href: "/threat-feeds" },
    { name: "Attack Maps", icon: Target, href: "#" },
    { name: "Incident Reports", icon: AlertTriangle, href: "/incident-reports" },
    { name: "IOCs", icon: Search, href: "/iocs" },
    { name: "Analytics", icon: TrendingUp, href: "/analytics" },
    { name: "Settings", icon: Settings, href: "#" },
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

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 relative overflow-hidden">
      <CyberBackground />
      <MatrixRain />
      <CyberGrid />

      {/* Top Navigation */}
      <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50 glass-morphism">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-gray-400 hover:text-gray-100 hover:bg-blue-500/20 transition-all duration-300"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link href="/" className="flex items-center gap-2">
              <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.5 }} className="relative">
                <Shield className="h-8 w-8 text-blue-400 pulse-glow" />
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                  <div className="w-full h-full border border-blue-400/30 rounded-full" />
                </motion.div>
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent neon-pulse">
                CTI Platform
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
              <Input
                placeholder="Search threats, IOCs, incidents..."
                className="pl-10 bg-gray-800/50 border-gray-700 focus:border-blue-500 text-gray-100 placeholder-gray-400 cyber-border transition-all duration-300 focus:cyber-shadow"
              />
              <motion.div
                className="absolute inset-0 rounded-md"
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent cyber-scan" />
              </motion.div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-gray-100 hover:bg-blue-500/20 relative"
              >
                <Bell className="h-5 w-5" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </Button>
            </motion.div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-100 hover:bg-blue-500/20">
                    <User className="h-5 w-5" />
                  </Button>
                </motion.div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-gray-900/90 border-gray-700 backdrop-blur-sm">
                <DropdownMenuItem className="text-gray-300 hover:bg-gray-800/50">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:bg-gray-800/50">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <Link href="/auth/login">
                  <DropdownMenuItem className="text-gray-300 hover:bg-gray-800/50">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{
            width: sidebarOpen ? 256 : 0,
            opacity: sidebarOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`fixed lg:relative lg:w-64 lg:opacity-100 h-screen bg-gray-900/30 backdrop-blur-sm border-r border-gray-800 z-40 overflow-hidden glass-morphism`}
        >
          <nav className="p-4 space-y-2">
            {navigationItems.map((item, index) => (
              <Link key={item.name} href={item.href}>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.02,
                    x: 8,
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-300 relative overflow-hidden ${
                    item.active
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/30 cyber-shadow"
                      : "text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"
                  }`}
                >
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                    <item.icon className="h-5 w-5" />
                  </motion.div>
                  <span className="font-medium">{item.name}</span>
                  {item.active && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    />
                  )}
                </motion.button>
              </Link>
            ))}
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6 lg:ml-0 relative z-10">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiData.map((kpi, index) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  z: 50,
                }}
                className="transform-gpu perspective-1000"
              >
                <Link href={kpi.href}>
                  <Card
                    className={`bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-500 cursor-pointer relative overflow-hidden group ${kpi.glowClass} holographic`}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
                        {kpi.title}
                      </CardTitle>
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                      >
                        <kpi.icon className={`h-5 w-5 ${kpi.color} floating`} />
                        <motion.div
                          className="absolute inset-0"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <div
                            className={`w-full h-full border ${kpi.color.replace("text-", "border-")}/30 rounded-full`}
                          />
                        </motion.div>
                      </motion.div>
                    </CardHeader>
                    <CardContent>
                      <motion.div
                        className="text-2xl font-bold text-gray-100 hologram-flicker"
                        whileHover={{ scale: 1.1 }}
                      >
                        {kpi.value}
                      </motion.div>
                      <p
                        className={`text-xs ${kpi.change.startsWith("+") ? "text-green-400" : "text-red-400"} flex items-center gap-1`}
                      >
                        <motion.span
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        >
                          {kpi.change.startsWith("+") ? "↗" : "↘"}
                        </motion.span>
                        {kpi.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Threat Feed Table */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2"
            >
              <Card className="bg-gray-900/50 border-gray-800 glass-morphism cyber-border relative overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-gray-100 flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Zap className="h-5 w-5 text-yellow-400" />
                        </motion.div>
                        Recent Threat Feed
                      </CardTitle>
                      <CardDescription className="text-gray-400">Latest security threats detected</CardDescription>
                    </div>
                    <Link href="/threat-feeds">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent hover:border-blue-500 transition-all duration-300"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View All
                        </Button>
                      </motion.div>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {threatFeed.map((threat, index) => (
                      <motion.div
                        key={threat.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{
                          scale: 1.02,
                          x: 8,
                          boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)",
                        }}
                        className="flex items-center justify-between p-3 rounded-lg bg-gray-800/30 hover:bg-gray-800/50 transition-all duration-300 cursor-pointer relative overflow-hidden group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/5 to-transparent"
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        />
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="text-xs cyber-border">
                            {threat.id}
                          </Badge>
                          <span className="text-gray-300 font-medium group-hover:text-gray-100 transition-colors">
                            {threat.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div whileHover={{ scale: 1.1 }} className="relative">
                            <Badge className={`${getSeverityColor(threat.severity)} relative overflow-hidden`}>
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                              />
                              {threat.severity}
                            </Badge>
                          </motion.div>
                          <span className="text-xs text-gray-500">{threat.date}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Incidents & Attack Map */}
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                <Card className="bg-gray-900/50 border-gray-800 glass-morphism cyber-border relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-400/5 via-transparent to-green-400/5"
                    animate={{
                      background: [
                        "linear-gradient(45deg, rgba(59, 130, 246, 0.05) 0%, transparent 50%, rgba(16, 185, 129, 0.05) 100%)",
                        "linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, transparent 50%, rgba(59, 130, 246, 0.05) 100%)",
                        "linear-gradient(225deg, rgba(59, 130, 246, 0.05) 0%, transparent 50%, rgba(16, 185, 129, 0.05) 100%)",
                        "linear-gradient(315deg, rgba(16, 185, 129, 0.05) 0%, transparent 50%, rgba(59, 130, 246, 0.05) 100%)",
                      ],
                    }}
                    transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  />
                  <CardHeader>
                    <CardTitle className="text-gray-100 flex items-center gap-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Target className="h-5 w-5 text-blue-400" />
                      </motion.div>
                      Attack Map
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48 bg-gray-800/30 rounded-lg flex items-center justify-center border border-gray-700 relative overflow-hidden cyber-grid">
                      <motion.div
                        className="absolute inset-0"
                        animate={{
                          background: [
                            "radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)",
                            "radial-gradient(circle at 80% 20%, rgba(239, 68, 68, 0.3) 0%, transparent 50%)",
                            "radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)",
                            "radial-gradient(circle at 20% 80%, rgba(251, 191, 36, 0.3) 0%, transparent 50%)",
                          ],
                        }}
                        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      />
                      <div className="text-center relative z-10">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="relative"
                        >
                          <Target className="h-12 w-12 text-blue-400 mx-auto mb-2 pulse-glow" />
                          <motion.div
                            className="absolute inset-0"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                          >
                            <div className="w-full h-full border border-blue-400/30 rounded-full" />
                          </motion.div>
                        </motion.div>
                        <p className="text-gray-400 text-sm hologram-flicker">Real-time Attack Visualization</p>
                        <p className="text-gray-500 text-xs">Coming Soon</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
                <Card className="bg-gray-900/50 border-gray-800 glass-morphism cyber-border relative overflow-hidden">
                  <CardHeader>
                    <CardTitle className="text-gray-100">Recent Incidents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentIncidents.map((incident, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.01, x: 4 }}
                          className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-800/30 transition-all duration-200 cursor-pointer"
                        >
                          <div
                            className={`w-2 h-2 rounded-full mt-2 ${
                              incident.severity === "high"
                                ? "bg-red-400"
                                : incident.severity === "medium"
                                  ? "bg-yellow-400"
                                  : "bg-green-400"
                            }`}
                          />
                          <div className="flex-1">
                            <p className="text-sm text-gray-300">{incident.title}</p>
                            <p className="text-xs text-gray-500">{incident.time}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
