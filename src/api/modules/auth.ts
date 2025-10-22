// 认证相关 API
import type { AuthResponse, LoginParams, RegisterParams } from '@/types/auth'
import request from '../request'

export const authApi = {
  // 登录
  login: (data: LoginParams) => {
    return request.post<AuthResponse>('/auth/login', data)
  },

  // 注册
  register: (data: RegisterParams) => {
    return request.post('/auth/register', data)
  },

  // 退出登录
  logout: () => {
    return request.post('/auth/logout')
  },

  // 获取用户信息
  getUserInfo: () => {
    return request.get('/auth/user')
  },

  // 刷新 token
  refreshToken: (refreshToken: string) => {
    return request.post('/auth/refresh', { refreshToken })
  },

  // 修改密码
  changePassword: (data: { oldPassword: string; newPassword: string }) => {
    return request.post('/auth/change-password', data)
  },

  // 重置密码
  resetPassword: (email: string) => {
    return request.post('/auth/reset-password', { email })
  },

  // 更新个人资料
  updateProfile: (data: Record<string, unknown>) => {
    return request.put('/auth/profile', data)
  },
}
