import { authApi } from '@/api/modules/auth'
import type { LoginParams, RegisterParams, User } from '@/types/auth'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref<string>('')
  const refreshToken = ref<string>('')
  const userInfo = ref<User | null>(null)
  const permissions = ref<string[]>([])
  const roles = ref<string[]>([])
  const isLoading = ref(false)

  // Getters
  const isLoggedIn = computed(() => !!token.value && !!userInfo.value)

  const hasPermission = computed(() => {
    return (permission: string) => {
      if (!permissions.value.length) return false
      return permissions.value.includes(permission) || permissions.value.includes('*')
    }
  })

  const hasRole = computed(() => {
    return (role: string) => {
      if (!roles.value.length) return false
      return roles.value.includes(role) || roles.value.includes('admin')
    }
  })

  const hasAnyPermission = computed(() => {
    return (permissionList: string[]) => {
      return permissionList.some(permission => hasPermission.value(permission))
    }
  })

  const hasAllPermissions = computed(() => {
    return (permissionList: string[]) => {
      return permissionList.every(permission => hasPermission.value(permission))
    }
  })

  // Actions
  const login = async (params: LoginParams) => {
    isLoading.value = true

    try {
      const response = await authApi.login(params)
      const {
        token: accessToken,
        refreshToken: newRefreshToken,
        user,
        permissions: userPermissions,
        roles: userRoles,
      } = response.data

      // 保存登录信息到状态
      token.value = accessToken
      refreshToken.value = newRefreshToken
      userInfo.value = user
      permissions.value = userPermissions || []
      roles.value = userRoles || []

      // 保存到本地存储
      saveToStorage()

      return response
    } catch (error) {
      clearAuth()
      throw error
    } finally {
      isLoading.value = false
    }
  }

  const register = async (params: RegisterParams) => {
    isLoading.value = true

    try {
      return await authApi.register(params)
    } finally {
      isLoading.value = false
    }
  }

  const logout = async () => {
    isLoading.value = true

    try {
      if (token.value) {
        await authApi.logout()
      }
    } catch (error) {
      console.error('Logout API error:', error)
    } finally {
      clearAuth()
      isLoading.value = false
    }
  }

  const refreshTokens = async () => {
    if (!refreshToken.value) {
      throw new Error('No refresh token available')
    }

    try {
      const response = await authApi.refreshToken(refreshToken.value)
      const { token: newToken, refreshToken: newRefreshToken } = response.data

      token.value = newToken
      refreshToken.value = newRefreshToken

      saveToStorage()
      return response
    } catch (error) {
      clearAuth()
      throw error
    }
  }

  const getUserInfo = async () => {
    if (!token.value) {
      throw new Error('No token available')
    }

    try {
      const response = await authApi.getUserInfo()
      const { user, permissions: userPermissions, roles: userRoles } = response.data

      userInfo.value = user
      permissions.value = userPermissions || []
      roles.value = userRoles || []

      saveToStorage()
      return response
    } catch (error) {
      // 如果获取用户信息失败，清除登录状态
      clearAuth()
      throw error
    }
  }

  const updateUserInfo = async (data: Partial<User>) => {
    const response = await authApi.updateProfile(data)
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...response.data }
      saveToStorage()
    }
    return response
  }

  const changePassword = async (oldPassword: string, newPassword: string) => {
    return await authApi.changePassword({
      oldPassword,
      newPassword,
    })
  }

  const resetPassword = async (email: string) => {
    return await authApi.resetPassword(email)
  }

  // 初始化认证状态（从本地存储恢复）
  const initAuth = () => {
    const tokenKey = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
    const refreshTokenKey = import.meta.env.VITE_AUTH_REFRESH_TOKEN_KEY || 'refresh_token'

    const savedToken = localStorage.getItem(tokenKey)
    const savedRefreshToken = localStorage.getItem(refreshTokenKey)
    const savedUserInfo = localStorage.getItem('user_info')
    const savedPermissions = localStorage.getItem('user_permissions')
    const savedRoles = localStorage.getItem('user_roles')

    if (savedToken && savedUserInfo) {
      token.value = savedToken
      refreshToken.value = savedRefreshToken || ''

      try {
        userInfo.value = JSON.parse(savedUserInfo)
        permissions.value = savedPermissions ? JSON.parse(savedPermissions) : []
        roles.value = savedRoles ? JSON.parse(savedRoles) : []
      } catch (error) {
        console.error('Failed to parse stored user data:', error)
        clearAuth()
      }
    }
  }

  // 保存认证信息到本地存储
  const saveToStorage = () => {
    const tokenKey = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
    const refreshTokenKey = import.meta.env.VITE_AUTH_REFRESH_TOKEN_KEY || 'refresh_token'

    if (token.value) {
      localStorage.setItem(tokenKey, token.value)
    }

    if (refreshToken.value) {
      localStorage.setItem(refreshTokenKey, refreshToken.value)
    }

    if (userInfo.value) {
      localStorage.setItem('user_info', JSON.stringify(userInfo.value))
    }

    localStorage.setItem('user_permissions', JSON.stringify(permissions.value))
    localStorage.setItem('user_roles', JSON.stringify(roles.value))
  }

  // 清除认证信息
  const clearAuth = () => {
    const tokenKey = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
    const refreshTokenKey = import.meta.env.VITE_AUTH_REFRESH_TOKEN_KEY || 'refresh_token'

    // 清除状态
    token.value = ''
    refreshToken.value = ''
    userInfo.value = null
    permissions.value = []
    roles.value = []

    // 清除本地存储
    localStorage.removeItem(tokenKey)
    localStorage.removeItem(refreshTokenKey)
    localStorage.removeItem('user_info')
    localStorage.removeItem('user_permissions')
    localStorage.removeItem('user_roles')
  }

  // 检查 token 是否即将过期（在过期前 5 分钟刷新）
  const checkTokenExpiration = () => {
    if (!token.value) return false

    try {
      const payload = JSON.parse(atob(token.value.split('.')[1]))
      const exp = payload.exp * 1000 // 转换为毫秒
      const now = Date.now()
      const fiveMinutes = 5 * 60 * 1000

      return exp - now < fiveMinutes
    } catch (error) {
      console.error('Failed to parse token:', error)
      return true // 如果解析失败，认为需要刷新
    }
  }

  return {
    // State
    token,
    refreshToken,
    userInfo,
    permissions,
    roles,
    isLoading,

    // Getters
    isLoggedIn,
    hasPermission,
    hasRole,
    hasAnyPermission,
    hasAllPermissions,

    // Actions
    login,
    register,
    logout,
    refreshTokens,
    getUserInfo,
    updateUserInfo,
    changePassword,
    resetPassword,
    initAuth,
    clearAuth,
    checkTokenExpiration,
  }
})
