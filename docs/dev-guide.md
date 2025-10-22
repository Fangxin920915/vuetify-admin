# 开发指南

## 📋 目录

- [开发环境配置](#开发环境配置)
- [项目架构说明](#项目架构说明)
- [开发规范](#开发规范)
- [组件开发](#组件开发)
- [状态管理](#状态管理)
- [API 接口](#api接口)
- [调试技巧](#调试技巧)

## 🔧 开发环境配置

### 推荐 IDE 配置

- **VSCode** + 以下插件：
  - Vue Language Features (Volar)
  - TypeScript Vue Plugin (Volar)
  - ESLint
  - Prettier
  - Vue VSCode Snippets

### 浏览器插件

- Vue.js devtools
- Redux DevTools (for Pinia)

## 🏗️ 项目架构说明

### 目录结构详解

```
src/
├── api/                    # API接口层
│   ├── modules/           # 模块化API
│   │   ├── auth.ts       # 认证相关API
│   │   ├── user.ts       # 用户管理API
│   │   └── system.ts     # 系统设置API
│   ├── request.ts        # axios封装
│   └── types.ts          # API类型定义
├── assets/               # 静态资源
│   ├── images/          # 图片资源
│   ├── icons/           # 图标资源
│   └── styles/          # 全局样式
├── components/          # 通用组件
│   ├── common/         # 基础组件
│   ├── business/       # 业务组件
│   └── layout/         # 布局组件
├── composables/        # 组合式函数
│   ├── useAuth.ts     # 认证逻辑
│   ├── useTheme.ts    # 主题逻辑
│   └── usePermission.ts # 权限逻辑
├── layouts/            # 页面布局
│   ├── DefaultLayout.vue
│   └── AuthLayout.vue
├── router/             # 路由配置
│   ├── index.ts       # 路由主文件
│   ├── guards.ts      # 路由守卫
│   └── routes.ts      # 路由配置
├── stores/             # 状态管理
│   ├── modules/       # 模块化store
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   └── app.ts
│   └── index.ts
├── types/              # 类型定义
│   ├── api.ts         # API相关类型
│   ├── store.ts       # Store相关类型
│   └── common.ts      # 通用类型
├── utils/              # 工具函数
│   ├── common.ts      # 通用工具
│   ├── format.ts      # 格式化工具
│   ├── validate.ts    # 验证工具
│   └── storage.ts     # 存储工具
└── views/              # 页面组件
    ├── auth/          # 认证页面
    ├── dashboard/     # 仪表盘
    ├── user/          # 用户管理
    ├── system/        # 系统管理
    └── error/         # 错误页面
```

## 📝 开发规范

### 命名规范

#### 文件命名

- **组件文件**: PascalCase (如: `UserList.vue`)
- **页面文件**: PascalCase (如: `UserManagement.vue`)
- **工具文件**: camelCase (如: `formatUtils.ts`)
- **常量文件**: CONSTANT_CASE (如: `API_CONSTANTS.ts`)

#### 变量命名

```typescript
// 变量和函数: camelCase
const userName = 'admin'
const getUserInfo = () => {}

// 常量: CONSTANT_CASE
const API_BASE_URL = 'https://api.example.com'

// 类: PascalCase
class UserService {}

// 接口: PascalCase，以I开头
interface IUserInfo {}

// 类型: PascalCase，以T开头
type TUserRole = 'admin' | 'user'
```

### 组件规范

#### Vue 组件结构

```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup lang="ts">
// 1. 导入依赖
import { ref, computed, onMounted } from 'vue'

// 2. 定义props
interface Props {
  title: string
  disabled?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

// 3. 定义emits
interface Emits {
  (e: 'click', value: string): void
}
const emit = defineEmits<Emits>()

// 4. 响应式数据
const loading = ref(false)

// 5. 计算属性
const isDisabled = computed(() => props.disabled || loading.value)

// 6. 方法
const handleClick = () => {
  emit('click', 'value')
}

// 7. 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style scoped>
/* 组件样式 */
</style>
```

### TypeScript 规范

#### 类型定义

```typescript
// 基础接口定义
interface IUser {
  id: number
  name: string
  email: string
  role: TUserRole
  createdAt: Date
}

// 联合类型
type TUserRole = 'admin' | 'editor' | 'viewer'

// 泛型接口
interface IResponse<T> {
  code: number
  message: string
  data: T
}

// API响应类型
type TUserListResponse = IResponse<{
  list: IUser[]
  total: number
}>
```

## 🎨 组件开发

### 通用组件开发

#### 组件开发原则

1. **单一职责**: 每个组件只负责一个功能
2. **可复用性**: 通过 props 和 slots 提供灵活性
3. **类型安全**: 严格的 TypeScript 类型定义
4. **性能优化**: 合理使用响应式 API

#### 示例：数据表格组件

```vue
<template>
  <v-data-table
    :headers="headers"
    :items="items"
    :loading="loading"
    :items-per-page="itemsPerPage"
    @update:options="handleOptionsUpdate"
  >
    <template #top>
      <slot name="toolbar" />
    </template>

    <template #[`item.actions`]="{ item }">
      <slot name="actions" :item="item">
        <v-btn icon="mdi-pencil" size="small" variant="text" @click="emit('edit', item)" />
        <v-btn
          icon="mdi-delete"
          size="small"
          variant="text"
          color="error"
          @click="emit('delete', item)"
        />
      </slot>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { VDataTable } from 'vuetify/components'

interface Props {
  headers: VDataTable['headers']
  items: any[]
  loading?: boolean
  itemsPerPage?: number
}

interface Emits {
  (e: 'edit', item: any): void
  (e: 'delete', item: any): void
  (e: 'options-update', options: any): void
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  itemsPerPage: 10,
})

const emit = defineEmits<Emits>()

const handleOptionsUpdate = (options: any) => {
  emit('options-update', options)
}
</script>
```

## 🗄️ 状态管理

### Pinia Store 结构

#### 用户认证 Store 示例

```typescript
// stores/modules/auth.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { IUser, ILoginParams } from '@/types/auth'
import { authApi } from '@/api/modules/auth'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref<string>('')
  const userInfo = ref<IUser | null>(null)
  const permissions = ref<string[]>([])

  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const hasPermission = computed(() => {
    return (permission: string) => permissions.value.includes(permission)
  })

  // Actions
  const login = async (params: ILoginParams) => {
    try {
      const response = await authApi.login(params)
      token.value = response.data.token
      userInfo.value = response.data.userInfo
      permissions.value = response.data.permissions

      // 存储到localStorage
      localStorage.setItem('token', token.value)

      return response
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      token.value = ''
      userInfo.value = null
      permissions.value = []
      localStorage.removeItem('token')
    }
  }

  const getUserInfo = async () => {
    try {
      const response = await authApi.getUserInfo()
      userInfo.value = response.data.userInfo
      permissions.value = response.data.permissions
      return response
    } catch (error) {
      // 获取用户信息失败，清除登录状态
      await logout()
      throw error
    }
  }

  return {
    // State
    token,
    userInfo,
    permissions,
    // Getters
    isLoggedIn,
    hasPermission,
    // Actions
    login,
    logout,
    getUserInfo,
  }
})
```

## 🌐 API 接口

### 接口封装规范

#### axios 配置

```typescript
// api/request.ts
import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { useAuthStore } from '@/stores/modules/auth'

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { code, message } = response.data

    if (code === 200) {
      return response.data
    } else if (code === 401) {
      // 未授权，跳转登录页
      const authStore = useAuthStore()
      authStore.logout()
      window.location.href = '/login'
      return Promise.reject(new Error(message))
    } else {
      return Promise.reject(new Error(message))
    }
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default request
```

#### API 模块化

```typescript
// api/modules/user.ts
import request from '../request'
import type { IUser, IUserQuery, ICreateUser } from '@/types/user'

export const userApi = {
  // 获取用户列表
  getUserList: (params: IUserQuery) => {
    return request.get<{
      list: IUser[]
      total: number
    }>('/users', { params })
  },

  // 获取用户详情
  getUserDetail: (id: number) => {
    return request.get<IUser>(`/users/${id}`)
  },

  // 创建用户
  createUser: (data: ICreateUser) => {
    return request.post<IUser>('/users', data)
  },

  // 更新用户
  updateUser: (id: number, data: Partial<ICreateUser>) => {
    return request.put<IUser>(`/users/${id}`, data)
  },

  // 删除用户
  deleteUser: (id: number) => {
    return request.delete(`/users/${id}`)
  },
}
```

## 🐛 调试技巧

### Vue DevTools

1. 安装浏览器扩展
2. 查看组件树结构
3. 监控状态变化
4. 性能分析

### 开发工具配置

```json
// .vscode/settings.json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

### 调试命令

```bash
# 启动开发服务器（调试模式）
pnpm dev --debug

# 构建分析
pnpm build --report

# 类型检查
pnpm type-check
```

## ✅ 最佳实践

1. **组件设计**: 保持组件的纯净性和可复用性
2. **状态管理**: 合理划分 Store 模块，避免过度集中
3. **类型安全**: 严格使用 TypeScript，避免 any 类型
4. **性能优化**: 合理使用 computed 和 watch，避免不必要的重渲染
5. **错误处理**: 完善的错误边界和用户反馈
6. **代码质量**: 保持代码的可读性和可维护性

---

更多详细信息请参考 [Vue 3 官方文档](https://vuejs.org/) 和 [Vuetify 3 文档](https://vuetifyjs.com/)。
