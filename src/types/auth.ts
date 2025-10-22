// 认证相关类型定义
export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: string
  status: string
  createdAt: string
}

export interface LoginParams {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterParams {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthResponse {
  token: string
  refreshToken: string
  user: User
  permissions: string[]
  roles: string[]
}

export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}
