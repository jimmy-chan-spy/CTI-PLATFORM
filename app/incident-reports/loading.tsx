import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Shield, AlertTriangle, Clock, CheckCircle } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-red-400" />
              <h1 className="text-3xl font-bold text-gray-100">Incident Reports</h1>
            </div>
            <p className="text-gray-400">Monitor and manage security incidents</p>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-32 bg-gray-700" />
            <Skeleton className="h-10 w-24 bg-gray-700" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Total Incidents", icon: AlertTriangle, color: "text-red-400" },
            { title: "Active Cases", icon: Clock, color: "text-yellow-400" },
            { title: "Resolved Today", icon: CheckCircle, color: "text-green-400" },
            { title: "Avg Resolution", icon: Clock, color: "text-blue-400" },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-4 w-24 bg-gray-700" />
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 bg-gray-700 mb-2" />
                  <Skeleton className="h-3 w-20 bg-gray-700" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Table Skeleton */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <Skeleton className="h-6 w-48 bg-gray-700" />
              <Skeleton className="h-4 w-64 bg-gray-700" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-gray-800 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-3 w-3 bg-gray-700 rounded-full" />
                      <Skeleton className="h-4 w-32 bg-gray-700" />
                      <Skeleton className="h-4 w-24 bg-gray-700" />
                    </div>
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-6 w-16 bg-gray-700 rounded-full" />
                      <Skeleton className="h-4 w-20 bg-gray-700" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
