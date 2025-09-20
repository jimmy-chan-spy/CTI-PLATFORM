"use client"

import { useState, useMemo, useCallback } from "react"
import { motion } from "framer-motion"
import { TrendingUp, Calendar, Filter, Download, BarChart3, PiIcon as PieIcon, LineChart, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Pie,
} from "recharts"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")
  const [chartType, setChartType] = useState("line")

  // Memoize expensive chart data calculations
  const threatTrendsData = useMemo(() => [
    { date: "2024-01-01", malware: 45, phishing: 32, ddos: 12, apt: 8 },
    { date: "2024-01-02", malware: 52, phishing: 28, ddos: 15, apt: 6 },
    { date: "2024-01-03", malware: 38, phishing: 41, ddos: 9, apt: 12 },
    { date: "2024-01-04", malware: 61, phishing: 35, ddos: 18, apt: 9 },
    { date: "2024-01-05", malware: 49, phishing: 29, ddos: 14, apt: 11 },
    { date: "2024-01-06", malware: 55, phishing: 38, ddos: 16, apt: 7 },
    { date: "2024-01-07", malware: 43, phishing: 33, ddos: 11, apt: 13 },
    { date: "2024-01-08", malware: 58, phishing: 42, ddos: 19, apt: 8 },
    { date: "2024-01-09", malware: 47, phishing: 31, ddos: 13, apt: 10 },
    { date: "2024-01-10", malware: 62, phishing: 39, ddos: 17, apt: 9 },
    { date: "2024-01-11", malware: 51, phishing: 36, ddos: 15, apt: 12 },
    { date: "2024-01-12", malware: 44, phishing: 34, ddos: 12, apt: 8 },
    { date: "2024-01-13", malware: 59, phishing: 40, ddos: 18, apt: 11 },
    { date: "2024-01-14", malware: 46, phishing: 32, ddos: 14, apt: 9 },
    { date: "2024-01-15", malware: 53, phishing: 37, ddos: 16, apt: 10 },
  ], [])

  const attackTypeDistribution = useMemo(() => [
    { name: "Malware", value: 785, color: "#ef4444" },
    { name: "Phishing", value: 532, color: "#f97316" },
    { name: "DDoS", value: 218, color: "#eab308" },
    { name: "APT", value: 145, color: "#22c55e" },
    { name: "Ransomware", value: 89, color: "#3b82f6" },
    { name: "Data Breach", value: 67, color: "#8b5cf6" },
  ], [])

  const severityDistribution = useMemo(() => [
    { name: "Critical", value: 234, color: "#dc2626" },
    { name: "High", value: 456, color: "#ea580c" },
    { name: "Medium", value: 789, color: "#ca8a04" },
    { name: "Low", value: 321, color: "#16a34a" },
  ], [])

  const incidentResolutionData = useMemo(() => [
    { month: "Jul", resolved: 45, open: 12, investigating: 8 },
    { month: "Aug", resolved: 52, open: 15, investigating: 11 },
    { month: "Sep", resolved: 48, open: 9, investigating: 6 },
    { month: "Oct", resolved: 61, open: 18, investigating: 13 },
    { month: "Nov", resolved: 55, open: 14, investigating: 9 },
    { month: "Dec", resolved: 58, open: 11, investigating: 7 },
    { month: "Jan", resolved: 63, open: 16, investigating: 12 },
  ], [])

  const topThreatSources = useMemo(() => [
    { source: "External Threat Intel", threats: 342, percentage: 28.5 },
    { source: "Internal SOC", threats: 298, percentage: 24.8 },
    { source: "Honeypot Network", threats: 187, percentage: 15.6 },
    { source: "Email Security", threats: 156, percentage: 13.0 },
    { source: "Network Monitoring", threats: 134, percentage: 11.2 },
    { source: "Endpoint Detection", threats: 83, percentage: 6.9 },
  ], [])

  const CustomTooltip = useCallback(({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-gray-300 text-sm mb-2">{`Date: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }, [])

  const formatDate = useCallback((dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="h-8 w-8 text-green-400" />
              <h1 className="text-3xl font-bold text-gray-100">Analytics Dashboard</h1>
            </div>
            <p className="text-gray-400">Comprehensive threat intelligence analytics and insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32 bg-gray-800/50 border-gray-700 text-gray-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700">
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Total Threats", value: "1,836", change: "+12.5%", icon: Activity, color: "text-red-400" },
            { title: "Incidents Resolved", value: "342", change: "+8.3%", icon: TrendingUp, color: "text-green-400" },
            { title: "Active IOCs", value: "1,247", change: "+15.2%", icon: Filter, color: "text-blue-400" },
            { title: "Avg Resolution Time", value: "4.2h", change: "-23.1%", icon: Calendar, color: "text-purple-400" },
          ].map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-400">{metric.title}</CardTitle>
                  <metric.icon className={`h-5 w-5 ${metric.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-100">{metric.value}</div>
                  <p className={`text-xs ${metric.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                    {metric.change} from last period
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Threat Trends Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-gray-100">Threat Trends Over Time</CardTitle>
                  <CardDescription className="text-gray-400">Daily threat detection patterns</CardDescription>
                </div>
                <Select value={chartType} onValueChange={setChartType}>
                  <SelectTrigger className="w-32 bg-gray-800/50 border-gray-700 text-gray-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700">
                    <SelectItem value="line">Line Chart</SelectItem>
                    <SelectItem value="area">Area Chart</SelectItem>
                    <SelectItem value="bar">Bar Chart</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === "line" ? (
                    <RechartsLineChart data={threatTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Line type="monotone" dataKey="malware" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="phishing" stroke="#f97316" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="ddos" stroke="#eab308" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="apt" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
                    </RechartsLineChart>
                  ) : chartType === "area" ? (
                    <AreaChart data={threatTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="malware"
                        stackId="1"
                        stroke="#ef4444"
                        fill="#ef4444"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="phishing"
                        stackId="1"
                        stroke="#f97316"
                        fill="#f97316"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="ddos"
                        stackId="1"
                        stroke="#eab308"
                        fill="#eab308"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="apt"
                        stackId="1"
                        stroke="#22c55e"
                        fill="#22c55e"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  ) : (
                    <BarChart data={threatTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Bar dataKey="malware" fill="#ef4444" />
                      <Bar dataKey="phishing" fill="#f97316" />
                      <Bar dataKey="ddos" fill="#eab308" />
                      <Bar dataKey="apt" fill="#22c55e" />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attack Type Distribution */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-gray-100 flex items-center gap-2">
                  <PieIcon className="h-5 w-5" />
                  Attack Type Distribution
                </CardTitle>
                <CardDescription className="text-gray-400">Breakdown of threat types detected</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={attackTypeDistribution}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }: { name?: string; percent?: number }) => 
                          `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                        labelLine={false}
                      >
                        {attackTypeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                          color: "#f3f4f6",
                        }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {attackTypeDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-gray-300">{item.name}</span>
                      </div>
                      <span className="text-gray-400">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Severity Distribution */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-gray-100 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Severity Distribution
                </CardTitle>
                <CardDescription className="text-gray-400">Threat severity breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={severityDistribution} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis type="number" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                          color: "#f3f4f6",
                        }}
                      />
                      <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                        {severityDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Incident Resolution Trends */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-gray-100 flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Incident Resolution Trends
                </CardTitle>
                <CardDescription className="text-gray-400">Monthly incident handling performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={incidentResolutionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                          color: "#f3f4f6",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="resolved" fill="#22c55e" name="Resolved" />
                      <Bar dataKey="investigating" fill="#eab308" name="Investigating" />
                      <Bar dataKey="open" fill="#ef4444" name="Open" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Threat Sources */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-gray-100">Top Threat Sources</CardTitle>
                <CardDescription className="text-gray-400">Leading sources of threat intelligence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topThreatSources.map((source, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">{source.source}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">{source.threats}</span>
                          <span className="text-gray-500">({source.percentage}%)</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${source.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
