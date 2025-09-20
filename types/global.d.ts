// Global type definitions for the CTI App

export interface ThreatData {
  date: string
  malware: number
  phishing: number
  ddos: number
  apt: number
}

export interface AttackTypeData {
  name: string
  value: number
  color: string
}

export interface SeverityData {
  name: 'Critical' | 'High' | 'Medium' | 'Low'
  value: number
  color: string
}

export interface IncidentData {
  month: string
  resolved: number
  open: number
  investigating: number
}

export interface ThreatSource {
  source: string
  threats: number
  percentage: number
}

export interface MetricData {
  title: string
  value: string
  change: string
  icon: React.ComponentType<{ className?: string }>
  color: string
}

// IOC (Indicators of Compromise) Types
export interface IOC {
  id: string
  type: 'hash' | 'ip' | 'domain' | 'url' | 'email'
  value: string
  description?: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  confidence: number
  source: string
  createdAt: Date
  updatedAt: Date
  tags: string[]
  isActive: boolean
}

export interface IOCFilter {
  type?: IOC['type']
  severity?: IOC['severity']
  source?: string
  dateRange?: {
    start: Date
    end: Date
  }
  searchQuery?: string
}

// Incident Report Types
export interface IncidentReport {
  id: string
  title: string
  description: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  status: 'open' | 'investigating' | 'resolved' | 'closed'
  assignee?: string
  reporter: string
  createdAt: Date
  updatedAt: Date
  resolvedAt?: Date
  tags: string[]
  affectedSystems: string[]
  relatedIOCs: string[]
}

export interface IncidentFilter {
  status?: IncidentReport['status']
  severity?: IncidentReport['severity']
  assignee?: string
  dateRange?: {
    start: Date
    end: Date
  }
  searchQuery?: string
}

// Threat Feed Types
export interface ThreatFeed {
  id: string
  name: string
  description: string
  url: string
  isActive: boolean
  lastUpdated: Date
  updateFrequency: 'realtime' | 'hourly' | 'daily' | 'weekly'
  format: 'json' | 'xml' | 'csv' | 'stix'
  reliability: number
  threatTypes: string[]
  source: string
}

export interface ThreatFeedData {
  feedId: string
  threats: IOC[]
  metadata: {
    totalCount: number
    newThreats: number
    updatedThreats: number
    timestamp: Date
  }
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// Chart Types
export interface ChartDataPoint {
  [key: string]: string | number
}

export interface ChartConfig {
  [key: string]: {
    label?: string
    color?: string
    icon?: React.ComponentType
  }
}

// User Authentication Types
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'analyst' | 'viewer'
  permissions: string[]
  createdAt: Date
  lastLogin?: Date
  isActive: boolean
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  token?: string
}

// Navigation Types
export interface NavigationItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  current?: boolean
  badge?: string | number
}

// Error Types
export interface AppError {
  code: string
  message: string
  details?: any
  timestamp: Date
  userId?: string
  context?: Record<string, any>
}

// Search Types
export interface SearchParams {
  query: string
  filters: Record<string, any>
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

export interface SearchResult<T> {
  items: T[]
  total: number
  facets?: Record<string, Array<{ value: string; count: number }>>
  suggestions?: string[]
}

// Dashboard Types
export interface DashboardWidget {
  id: string
  type: 'chart' | 'metric' | 'table' | 'list'
  title: string
  configuration: Record<string, any>
  position: {
    x: number
    y: number
    width: number
    height: number
  }
  refreshInterval?: number
}

export interface DashboardLayout {
  id: string
  name: string
  widgets: DashboardWidget[]
  isDefault: boolean
  createdBy: string
  createdAt: Date
}

// Export all types
export type {
  ThreatData,
  AttackTypeData,
  SeverityData,
  IncidentData,
  ThreatSource,
  MetricData,
  IOC,
  IOCFilter,
  IncidentReport,
  IncidentFilter,
  ThreatFeed,
  ThreatFeedData,
  ApiResponse,
  PaginationParams,
  ChartDataPoint,
  ChartConfig,
  User,
  AuthState,
  NavigationItem,
  AppError,
  SearchParams,
  SearchResult,
  DashboardWidget,
  DashboardLayout,
}