<template>
  <div class="space-y-6">
    <!-- 页面标题和操作 -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">角色管理</h1>
        <p class="text-gray-600">管理系统角色和权限配置，控制用户的访问权限。</p>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        variant="elevated"
        @click="showCreateDialog = true"
      >
        新增角色
      </v-btn>
    </div>

    <!-- 角色列表 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <v-card
        v-for="role in roles"
        :key="role.id"
        class="!shadow-material hover:!shadow-material-md transition-all duration-200"
        hover
      >
        <v-card-text class="pb-0">
          <div class="flex items-start justify-between mb-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-1">
                {{ role.name }}
              </h3>
              <p class="text-sm text-gray-600">
                {{ role.description }}
              </p>
            </div>
            <v-chip
              :color="role.status === 'active' ? 'success' : 'warning'"
              size="small"
              variant="elevated"
            >
              {{ role.status === 'active' ? '启用' : '禁用' }}
            </v-chip>
          </div>

          <div class="mb-4">
            <p class="text-sm text-gray-700 mb-2">权限范围：</p>
            <div class="flex flex-wrap gap-1">
              <v-chip
                v-for="permission in role.permissions.slice(0, 3)"
                :key="permission"
                size="x-small"
                variant="outlined"
                color="primary"
              >
                {{ getPermissionName(permission) }}
              </v-chip>
              <v-chip
                v-if="role.permissions.length > 3"
                size="x-small"
                variant="outlined"
                color="grey"
              >
                +{{ role.permissions.length - 3 }}
              </v-chip>
            </div>
          </div>

          <div class="flex items-center justify-between text-sm text-gray-500">
            <span>用户数: {{ role.userCount }}</span>
            <span>{{ formatDate(role.createdAt) }}</span>
          </div>
        </v-card-text>

        <v-card-actions class="px-4 pb-4">
          <v-btn color="primary" variant="text" size="small" @click="editRole(role)"> 编辑 </v-btn>
          <v-btn color="info" variant="text" size="small" @click="viewPermissions(role)">
            权限详情
          </v-btn>
          <v-spacer />
          <v-btn
            color="error"
            variant="text"
            size="small"
            :disabled="role.isSystem"
            @click="deleteRole(role)"
          >
            删除
          </v-btn>
        </v-card-actions>
      </v-card>
    </div>

    <!-- 创建/编辑角色对话框 -->
    <v-dialog v-model="showCreateDialog" max-width="800" persistent>
      <v-card>
        <v-card-title class="text-h6 bg-primary text-white">
          {{ editingRole ? '编辑角色' : '新增角色' }}
        </v-card-title>
        <v-card-text class="pt-6">
          <v-form ref="roleForm" v-model="formValid">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="roleForm.name"
                  label="角色名称 *"
                  :rules="[v => !!v || '角色名称不能为空']"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="roleForm.status"
                  label="状态"
                  :items="statusOptions"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="roleForm.description"
                  label="角色描述"
                  variant="outlined"
                  rows="3"
                />
              </v-col>
            </v-row>

            <!-- 权限配置 -->
            <div class="mt-6">
              <h4 class="text-lg font-medium text-gray-900 mb-4">权限配置</h4>
              <div class="space-y-4">
                <div
                  v-for="group in permissionGroups"
                  :key="group.key"
                  class="border border-gray-200 rounded-lg p-4"
                >
                  <div class="flex items-center justify-between mb-3">
                    <h5 class="font-medium text-gray-800">{{ group.name }}</h5>
                    <v-btn variant="text" size="small" @click="toggleGroupPermissions(group.key)">
                      {{ isGroupSelected(group.key) ? '全不选' : '全选' }}
                    </v-btn>
                  </div>
                  <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <v-checkbox
                      v-for="permission in group.permissions"
                      :key="permission.key"
                      v-model="roleForm.permissions"
                      :value="permission.key"
                      :label="permission.name"
                      density="compact"
                      hide-details
                    />
                  </div>
                </div>
              </div>
            </div>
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
            @click="saveRole"
          >
            {{ editingRole ? '更新' : '创建' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 权限详情对话框 -->
    <v-dialog v-model="showPermissionDialog" max-width="600">
      <v-card v-if="selectedRole">
        <v-card-title class="text-h6 bg-info text-white">
          {{ selectedRole.name }} - 权限详情
        </v-card-title>
        <v-card-text class="pt-4">
          <div class="space-y-4">
            <div v-for="group in permissionGroups" :key="group.key">
              <h5 class="font-medium text-gray-800 mb-2">{{ group.name }}</h5>
              <div class="pl-4 space-y-1">
                <div
                  v-for="permission in group.permissions"
                  :key="permission.key"
                  class="flex items-center"
                >
                  <v-icon
                    :color="selectedRole.permissions.includes(permission.key) ? 'success' : 'grey'"
                    size="small"
                    class="mr-2"
                  >
                    {{
                      selectedRole.permissions.includes(permission.key) ? 'mdi-check' : 'mdi-close'
                    }}
                  </v-icon>
                  <span
                    :class="
                      selectedRole.permissions.includes(permission.key)
                        ? 'text-gray-900'
                        : 'text-gray-400'
                    "
                  >
                    {{ permission.name }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" variant="text" @click="showPermissionDialog = false"> 关闭 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

// 接口定义
interface Role {
  id: number
  name: string
  description: string
  status: string
  permissions: string[]
  userCount: number
  isSystem: boolean
  createdAt: string
}

interface PermissionGroup {
  key: string
  name: string
  permissions: Permission[]
}

interface Permission {
  key: string
  name: string
}

// 响应式数据
const submitting = ref(false)
const showCreateDialog = ref(false)
const showPermissionDialog = ref(false)
const editingRole = ref<Role | null>(null)
const selectedRole = ref<Role | null>(null)
const formValid = ref(false)

// 表单数据
const roleForm = ref({
  name: '',
  description: '',
  status: 'active',
  permissions: [] as string[],
})

// 模拟数据
const roles = ref<Role[]>([
  {
    id: 1,
    name: '超级管理员',
    description: '拥有系统所有权限的管理员角色',
    status: 'active',
    permissions: ['user.create', 'user.edit', 'user.delete', 'role.manage', 'system.settings'],
    userCount: 2,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  {
    id: 2,
    name: '编辑者',
    description: '可以编辑内容但权限有限的角色',
    status: 'active',
    permissions: ['user.view', 'user.edit'],
    userCount: 5,
    isSystem: false,
    createdAt: '2024-01-15',
  },
  {
    id: 3,
    name: '普通用户',
    description: '基础用户角色，权限最少',
    status: 'active',
    permissions: ['user.view'],
    userCount: 20,
    isSystem: false,
    createdAt: '2024-02-01',
  },
])

// 权限分组
const permissionGroups: PermissionGroup[] = [
  {
    key: 'user',
    name: '用户管理',
    permissions: [
      { key: 'user.view', name: '查看用户' },
      { key: 'user.create', name: '创建用户' },
      { key: 'user.edit', name: '编辑用户' },
      { key: 'user.delete', name: '删除用户' },
    ],
  },
  {
    key: 'role',
    name: '角色管理',
    permissions: [
      { key: 'role.view', name: '查看角色' },
      { key: 'role.manage', name: '管理角色' },
    ],
  },
  {
    key: 'system',
    name: '系统管理',
    permissions: [
      { key: 'system.settings', name: '系统设置' },
      { key: 'system.logs', name: '查看日志' },
      { key: 'system.monitor', name: '系统监控' },
    ],
  },
]

// 选项数据
const statusOptions = [
  { title: '启用', value: 'active' },
  { title: '禁用', value: 'inactive' },
]

// 方法
const getPermissionName = (key: string) => {
  for (const group of permissionGroups) {
    const permission = group.permissions.find(p => p.key === key)
    if (permission) return permission.name
  }
  return key
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('zh-CN')
}

const isGroupSelected = (groupKey: string) => {
  const group = permissionGroups.find(g => g.key === groupKey)
  if (!group) return false

  return group.permissions.every(p => roleForm.value.permissions.includes(p.key))
}

const toggleGroupPermissions = (groupKey: string) => {
  const group = permissionGroups.find(g => g.key === groupKey)
  if (!group) return

  const isSelected = isGroupSelected(groupKey)

  if (isSelected) {
    // 取消选择该组的所有权限
    group.permissions.forEach(p => {
      const index = roleForm.value.permissions.indexOf(p.key)
      if (index > -1) {
        roleForm.value.permissions.splice(index, 1)
      }
    })
  } else {
    // 选择该组的所有权限
    group.permissions.forEach(p => {
      if (!roleForm.value.permissions.includes(p.key)) {
        roleForm.value.permissions.push(p.key)
      }
    })
  }
}

const editRole = (role: Role) => {
  editingRole.value = role
  roleForm.value = {
    name: role.name,
    description: role.description,
    status: role.status,
    permissions: [...role.permissions],
  }
  showCreateDialog.value = true
}

const deleteRole = (role: Role) => {
  if (confirm(`确定要删除角色 ${role.name} 吗？`)) {
    const index = roles.value.findIndex(r => r.id === role.id)
    if (index > -1) {
      roles.value.splice(index, 1)
    }
  }
}

const viewPermissions = (role: Role) => {
  selectedRole.value = role
  showPermissionDialog.value = true
}

const saveRole = async () => {
  submitting.value = true

  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (editingRole.value) {
      // 更新角色
      const index = roles.value.findIndex(r => r.id === editingRole.value!.id)
      if (index > -1) {
        roles.value[index] = {
          ...roles.value[index],
          ...roleForm.value,
        }
      }
    } else {
      // 创建新角色
      const newRole: Role = {
        id: Date.now(),
        ...roleForm.value,
        userCount: 0,
        isSystem: false,
        createdAt: new Date().toISOString().split('T')[0],
      }
      roles.value.push(newRole)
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
  editingRole.value = null
  roleForm.value = {
    name: '',
    description: '',
    status: 'active',
    permissions: [],
  }
}

// 生命周期
onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
:deep(.v-card) {
  border-radius: 12px;
}

:deep(.v-checkbox .v-selection-control__input) {
  border-radius: 4px;
}
</style>
