<template>
  <div class="space-y-6">
    <!-- 页面标题和操作 -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">用户管理</h1>
        <p class="text-gray-600">管理系统用户信息，包括用户的创建、编辑和删除操作。</p>
      </div>
      <div class="flex space-x-3">
        <v-btn color="success" prepend-icon="mdi-export" variant="outlined" @click="exportUsers">
          导出数据
        </v-btn>
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          variant="elevated"
          @click="showCreateDialog = true"
        >
          新增用户
        </v-btn>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <v-card
      class="!rounded-2xl !shadow-lg hover:!shadow-xl transition-all duration-300 border border-slate-100"
    >
      <v-card-text class="pb-0">
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              label="搜索用户"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              density="compact"
              clearable
              @input="handleSearch"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="statusFilter"
              label="状态筛选"
              :items="statusOptions"
              variant="outlined"
              density="compact"
              clearable
              @update:model-value="handleFilter"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="roleFilter"
              label="角色筛选"
              :items="roleOptions"
              variant="outlined"
              density="compact"
              clearable
              @update:model-value="handleFilter"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn color="primary" variant="outlined" block @click="resetFilters"> 重置筛选 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- 用户列表 -->
    <v-card
      class="!rounded-2xl !shadow-lg hover:!shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <v-data-table
        v-model:items-per-page="itemsPerPage"
        v-model:page="currentPage"
        :headers="headers"
        :items="filteredUsers"
        :loading="loading"
        :items-length="totalItems"
        class="bg-white"
        hover
      >
        <!-- 头像列 -->
        <template #item.avatar="{ item }">
          <v-avatar size="40" class="ma-2">
            <v-img v-if="item.avatar" :src="item.avatar" :alt="item.name" />
            <v-icon v-else>mdi-account</v-icon>
          </v-avatar>
        </template>

        <!-- 状态列 -->
        <template #item.status="{ item }">
          <v-chip :color="getStatusColor(item.status)" variant="elevated" size="small">
            {{ getStatusText(item.status) }}
          </v-chip>
        </template>

        <!-- 角色列 -->
        <template #item.role="{ item }">
          <v-chip color="primary" variant="outlined" size="small">
            {{ getRoleText(item.role) }}
          </v-chip>
        </template>

        <!-- 创建时间列 -->
        <template #item.createdAt="{ item }">
          <span class="text-sm text-gray-600">
            {{ formatDate(item.createdAt) }}
          </span>
        </template>

        <!-- 操作列 -->
        <template #item.actions="{ item }">
          <div class="flex space-x-1">
            <v-tooltip text="查看详情">
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon="mdi-eye"
                  size="small"
                  variant="text"
                  @click="viewUser(item)"
                />
              </template>
            </v-tooltip>
            <v-tooltip text="编辑用户">
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon="mdi-pencil"
                  size="small"
                  variant="text"
                  color="primary"
                  @click="editUser(item)"
                />
              </template>
            </v-tooltip>
            <v-tooltip text="删除用户">
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon="mdi-delete"
                  size="small"
                  variant="text"
                  color="error"
                  @click="deleteUser(item)"
                />
              </template>
            </v-tooltip>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- 创建/编辑用户对话框 -->
    <v-dialog v-model="showCreateDialog" max-width="600" persistent>
      <v-card>
        <v-card-title class="text-h6 bg-primary text-white">
          {{ editingUser ? '编辑用户' : '新增用户' }}
        </v-card-title>
        <v-card-text class="pt-6">
          <v-form ref="userForm" v-model="formValid">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="userForm.name"
                  label="姓名 *"
                  :rules="[v => !!v || '姓名不能为空']"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="userForm.email"
                  label="邮箱 *"
                  type="email"
                  :rules="emailRules"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field v-model="userForm.phone" label="手机号" variant="outlined" />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="userForm.role"
                  label="角色 *"
                  :items="roleOptions"
                  :rules="[v => !!v || '请选择角色']"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="userForm.status"
                  label="状态"
                  :items="statusOptions"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field v-model="userForm.department" label="部门" variant="outlined" />
              </v-col>
              <v-col cols="12">
                <v-textarea v-model="userForm.remark" label="备注" variant="outlined" rows="3" />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions class="px-6 pb-6">
          <v-spacer />
          <v-btn color="grey-darken-1" variant="text" @click="closeDialog"> 取消 </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            :loading="submitting"
            :disabled="!formValid"
            @click="saveUser"
          >
            {{ editingUser ? '更新' : '创建' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

// 接口定义
interface User {
  id: number
  name: string
  email: string
  phone: string
  role: string
  status: string
  department: string
  avatar?: string
  createdAt: string
  remark?: string
}

// 响应式数据
const loading = ref(false)
const submitting = ref(false)
const showCreateDialog = ref(false)
const editingUser = ref<User | null>(null)
const formValid = ref(false)
const searchQuery = ref('')
const statusFilter = ref('')
const roleFilter = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)

// 表单数据
const userForm = ref({
  name: '',
  email: '',
  phone: '',
  role: '',
  status: 'active',
  department: '',
  remark: '',
})

// 模拟数据
const users = ref<User[]>([
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    role: 'admin',
    status: 'active',
    department: '技术部',
    createdAt: '2024-01-15',
    remark: '系统管理员',
  },
  {
    id: 2,
    name: '李四',
    email: 'lisi@example.com',
    phone: '13800138002',
    role: 'editor',
    status: 'active',
    department: '运营部',
    createdAt: '2024-02-20',
    remark: '内容编辑',
  },
  {
    id: 3,
    name: '王五',
    email: 'wangwu@example.com',
    phone: '13800138003',
    role: 'user',
    status: 'inactive',
    department: '市场部',
    createdAt: '2024-03-10',
    remark: '普通用户',
  },
])

// 表格头部
const headers = [
  { title: '头像', key: 'avatar', sortable: false, width: 80 },
  { title: '姓名', key: 'name', sortable: true },
  { title: '邮箱', key: 'email', sortable: true },
  { title: '手机号', key: 'phone', sortable: false },
  { title: '角色', key: 'role', sortable: true },
  { title: '状态', key: 'status', sortable: true },
  { title: '部门', key: 'department', sortable: true },
  { title: '创建时间', key: 'createdAt', sortable: true },
  { title: '操作', key: 'actions', sortable: false, width: 120 },
]

// 选项数据
const statusOptions = [
  { title: '启用', value: 'active' },
  { title: '禁用', value: 'inactive' },
]

const roleOptions = [
  { title: '管理员', value: 'admin' },
  { title: '编辑者', value: 'editor' },
  { title: '普通用户', value: 'user' },
]

// 表单验证规则
const emailRules = [
  (v: string) => !!v || '邮箱不能为空',
  (v: string) => /.+@.+\..+/.test(v) || '邮箱格式不正确',
]

// 计算属性
const filteredUsers = computed(() => {
  let result = users.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      user =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.includes(query)
    )
  }

  if (statusFilter.value) {
    result = result.filter(user => user.status === statusFilter.value)
  }

  if (roleFilter.value) {
    result = result.filter(user => user.role === roleFilter.value)
  }

  return result
})

const totalItems = computed(() => filteredUsers.value.length)

// 方法
const getStatusColor = (status: string) => {
  return status === 'active' ? 'success' : 'warning'
}

const getStatusText = (status: string) => {
  return status === 'active' ? '启用' : '禁用'
}

const getRoleText = (role: string) => {
  const roleMap: Record<string, string> = {
    admin: '管理员',
    editor: '编辑者',
    user: '普通用户',
  }
  return roleMap[role] || role
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('zh-CN')
}

const handleSearch = () => {
  // 搜索逻辑已在计算属性中实现
}

const handleFilter = () => {
  // 筛选逻辑已在计算属性中实现
}

const resetFilters = () => {
  searchQuery.value = ''
  statusFilter.value = ''
  roleFilter.value = ''
}

const viewUser = (user: User) => {
  console.log('查看用户:', user)
}

const editUser = (user: User) => {
  editingUser.value = user
  userForm.value = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    department: user.department,
    remark: user.remark || '',
  }
  showCreateDialog.value = true
}

const deleteUser = (user: User) => {
  if (confirm(`确定要删除用户 ${user.name} 吗？`)) {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
  }
}

const saveUser = async () => {
  submitting.value = true

  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (editingUser.value) {
      // 更新用户
      const index = users.value.findIndex(u => u.id === editingUser.value!.id)
      if (index > -1) {
        users.value[index] = {
          ...users.value[index],
          ...userForm.value,
        }
      }
    } else {
      // 创建新用户
      const newUser: User = {
        id: Date.now(),
        ...userForm.value,
        createdAt: new Date().toISOString().split('T')[0],
      }
      users.value.push(newUser)
    }

    closeDialog()
  } catch (error) {
    console.error('保存失败:', error)
  } finally {
    submitting.value = false
  }
}

const closeDialog = () => {
  showCreateDialog.value = false
  editingUser.value = null
  userForm.value = {
    name: '',
    email: '',
    phone: '',
    role: '',
    status: 'active',
    department: '',
    remark: '',
  }
}

const exportUsers = () => {
  console.log('导出用户数据')
  // 实现导出逻辑
}

// 生命周期
onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
:deep(.v-data-table) {
  border-radius: 8px;
}

:deep(.v-data-table-header) {
  background-color: #f8fafc;
}
</style>
