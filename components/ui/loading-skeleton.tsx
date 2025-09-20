import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function MetricCardSkeleton() {
  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-20 bg-gray-700" />
        <Skeleton className="h-5 w-5 bg-gray-700 rounded" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-16 bg-gray-700 mb-2" />
        <Skeleton className="h-3 w-24 bg-gray-700" />
      </CardContent>
    </Card>
  )
}

export function ChartSkeleton({ height = "h-80" }: { height?: string }) {
  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-6 w-48 bg-gray-700" />
            <Skeleton className="h-4 w-32 bg-gray-700" />
          </div>
          <Skeleton className="h-10 w-32 bg-gray-700" />
        </div>
      </CardHeader>
      <CardContent>
        <div className={`${height} flex items-center justify-center`}>
          <motion.div
            className="w-full h-full bg-gray-800/50 rounded-lg flex items-center justify-center"
            animate={{
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="text-gray-500 text-sm">Loading chart...</div>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  )
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader>
        <Skeleton className="h-6 w-40 bg-gray-700" />
        <Skeleton className="h-4 w-64 bg-gray-700" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Skeleton className="h-3 w-3 bg-gray-700 rounded-full" />
                <Skeleton className="h-4 w-24 bg-gray-700" />
              </div>
              <Skeleton className="h-4 w-12 bg-gray-700" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function AnalyticsLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header Skeleton */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Skeleton className="h-8 w-8 bg-gray-700 rounded" />
              <Skeleton className="h-8 w-64 bg-gray-700" />
            </div>
            <Skeleton className="h-4 w-96 bg-gray-700" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-32 bg-gray-700" />
            <Skeleton className="h-10 w-24 bg-gray-700" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <MetricCardSkeleton />
            </motion.div>
          ))}
        </div>

        {/* Main Chart Skeleton */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ChartSkeleton />
        </motion.div>

        {/* Two Charts Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ChartSkeleton height="h-64" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <ChartSkeleton height="h-64" />
          </motion.div>
        </div>

        {/* Bottom Charts Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <ChartSkeleton height="h-64" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <TableSkeleton rows={6} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}