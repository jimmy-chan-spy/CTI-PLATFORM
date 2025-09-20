import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Rss, Globe, Shield, Activity } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Rss className="h-8 w-8 text-orange-400" />
              <h1 className="text-3xl font-bold text-gray-100">Threat Feeds</h1>
            </div>
            <p className="text-gray-400">Monitor real-time threat intelligence feeds</p>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-32 bg-gray-700" />
            <Skeleton className="h-10 w-24 bg-gray-700" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Feed Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Active Feeds", icon: Activity, color: "text-green-400" },
            { title: "Total Sources", icon: Globe, color: "text-blue-400" },
            { title: "Threats Today", icon: Shield, color: "text-red-400" },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-4 w-20 bg-gray-700" />
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-12 bg-gray-700 mb-2" />
                  <Skeleton className="h-3 w-16 bg-gray-700" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Feed Sources Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-32 bg-gray-700" />
                    <Skeleton className="h-3 w-3 bg-green-400 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-48 bg-gray-700" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-16 bg-gray-700" />
                      <Skeleton className="h-4 w-8 bg-gray-700" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-20 bg-gray-700" />
                      <Skeleton className="h-4 w-12 bg-gray-700" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-18 bg-gray-700" />
                      <Skeleton className="h-4 w-16 bg-gray-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Recent Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <Skeleton className="h-6 w-40 bg-gray-700" />
              <Skeleton className="h-4 w-64 bg-gray-700" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 border border-gray-800 rounded-lg">
                    <Skeleton className="h-4 w-4 bg-gray-700 rounded-full" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-64 bg-gray-700" />
                      <Skeleton className="h-3 w-32 bg-gray-700" />
                    </div>
                    <Skeleton className="h-3 w-16 bg-gray-700" />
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
