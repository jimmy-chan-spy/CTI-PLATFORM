// Application constants for the CTI Platform

export const APP_CONFIG = {
  name: 'CTI Platform',
  description: 'Advanced Cyber Threat Intelligence Platform for Security Operations',
  version: '1.0.0',
  author: 'Security Team',
} as const

export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    register: '/api/auth/register',
    forgotPassword: '/api/auth/forgot-password',
    resetPassword: '/api/auth/reset-password',
  },
  iocs: {
    list: '/api/iocs',
    create: '/api/iocs',
    update: (id: string) => `/api/iocs/${id}`,
    delete: (id: string) => `/api/iocs/${id}`,
    search: '/api/iocs/search',
    bulk: '/api/iocs/bulk',
  },
  incidents: {
    list: '/api/incidents',
    create: '/api/incidents',
    update: (id: string) => `/api/incidents/${id}`,
    delete: (id: string) => `/api/incidents/${id}`,
    search: '/api/incidents/search',
    assign: (id: string) => `/api/incidents/${id}/assign`,
    resolve: (id: string) => `/api/incidents/${id}/resolve`,
  },
  threatFeeds: {
    list: '/api/threat-feeds',
    create: '/api/threat-feeds',
    update: (id: string) => `/api/threat-feeds/${id}`,
    delete: (id: string) => `/api/threat-feeds/${id}`,
    sync: (id: string) => `/api/threat-feeds/${id}/sync`,
    status: '/api/threat-feeds/status',
  },
  analytics: {
    dashboard: '/api/analytics/dashboard',
    threats: '/api/analytics/threats',
    incidents: '/api/analytics/incidents',
    performance: '/api/analytics/performance',
    export: '/api/analytics/export',
  },
} as const

export const SEVERITY_LEVELS = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
} as const

export const INCIDENT_STATUS = {
  OPEN: 'open',
  INVESTIGATING: 'investigating',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
} as const

export const IOC_TYPES = {
  HASH: 'hash',
  IP: 'ip',
  DOMAIN: 'domain',
  URL: 'url',
  EMAIL: 'email',
} as const

export const USER_ROLES = {
  ADMIN: 'admin',
  ANALYST: 'analyst',
  VIEWER: 'viewer',
} as const

export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#ef4444',
  accent: '#f97316',
  success: '#22c55e',
  warning: '#eab308',
  danger: '#dc2626',
  info: '#06b6d4',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1',
} as const

export const PAGINATION_DEFAULTS = {
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  DEFAULT_PAGE: 1,
} as const

export const CACHE_KEYS = {
  USER_PROFILE: 'user_profile',
  DASHBOARD_DATA: 'dashboard_data',
  IOC_LIST: 'ioc_list',
  INCIDENT_LIST: 'incident_list',
  THREAT_FEEDS: 'threat_feeds',
} as const

export const TIME_RANGES = {
  LAST_24H: '24h',
  LAST_7D: '7d',
  LAST_30D: '30d',
  LAST_90D: '90d',
  LAST_YEAR: '1y',
  CUSTOM: 'custom',
} as const

export const REFRESH_INTERVALS = {
  REALTIME: 5000,    // 5 seconds
  FAST: 30000,       // 30 seconds
  NORMAL: 60000,     // 1 minute
  SLOW: 300000,      // 5 minutes
  DISABLED: 0,
} as const

export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  IOC_HASH_REGEX: {
    MD5: /^[a-fA-F0-9]{32}$/,
    SHA1: /^[a-fA-F0-9]{40}$/,
    SHA256: /^[a-fA-F0-9]{64}$/,
  },
  IP_REGEX: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  DOMAIN_REGEX: /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/,
} as const

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please check your internet connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied. Insufficient permissions.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An internal server error occurred. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  RATE_LIMIT: 'Too many requests. Please try again later.',
  TIMEOUT: 'Request timed out. Please try again.',
} as const

export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in.',
  LOGOUT: 'Successfully logged out.',
  SAVE: 'Changes saved successfully.',
  DELETE: 'Item deleted successfully.',
  CREATE: 'Item created successfully.',
  UPDATE: 'Item updated successfully.',
  EXPORT: 'Data exported successfully.',
  IMPORT: 'Data imported successfully.',
} as const