import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Search, Filter, Download, Eye } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Search className="h-8 w-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-gray-100">Indicators of Compromise</h1>
            </div>
            <p className="text-gray-400">Track and analyze threat indicators</p>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-32 bg-gray-700" />
            <Skeleton className="h-10 w-24 bg-gray-700" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="flex-1 h-10 bg-gray-700" />
                <Skeleton className="h-10 w-24 bg-gray-700" />
                <Skeleton className="h-10 w-24 bg-gray-700" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* IOC Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <Skeleton className="h-6 w-40 bg-gray-700 mb-2" />
                  <Skeleton className="h-4 w-64 bg-gray-700" />
                </div>
                <Skeleton className="h-8 w-20 bg-gray-700" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-gray-800 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-6 w-16 bg-gray-700 rounded-full" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-48 bg-gray-700" />
                        <Skeleton className="h-3 w-32 bg-gray-700" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-6 w-20 bg-gray-700 rounded-full" />
                      <Skeleton className="h-4 w-16 bg-gray-700" />
                      <Skeleton className="h-8 w-8 bg-gray-700 rounded" />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Skeleton */}
              <div className="flex items-center justify-between mt-6">
                <Skeleton className="h-4 w-32 bg-gray-700" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 bg-gray-700" />
                  <Skeleton className="h-8 w-8 bg-gray-700" />
                  <Skeleton className="h-8 w-8 bg-gray-700" />
                  <Skeleton className="h-8 w-8 bg-gray-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
