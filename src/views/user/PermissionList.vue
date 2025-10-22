<template>
  <div class="space-y-6">
    <!-- 页面标题和操作 -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">权限管理</h1>
        <p class="text-gray-600">管理系统权限点，用于控制用户的具体操作权限。</p>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        variant="elevated"
        @click="showCreateDialog = true"
      >
        新增权限
      </v-btn>
    </div>

    <!-- 权限分组展示 -->
    <div class="space-y-4">
      <v-card v-for="group in permissionGroups" :key="group.key" class="!shadow-material">
        <v-card-title class="bg-gray-50 text-gray-800 py-3">
          <div class="flex items-center justify-between w-full">
            <div class="flex items-center">
              <v-icon :icon="group.icon" class="mr-2" />
              <span>{{ group.name }}</span>
              <v-chip size="small" class="ml-2" variant="outlined">
                {{ group.permissions.length }} 个权限
              </v-chip>
            </div>
            <v-btn
              :icon="expandedGroups.includes(group.key) ? 'mdi-chevron-up' : 'mdi-chevron-down'"
              variant="text"
              size="small"
              @click="toggleGroup(group.key)"
            />
          </div>
        </v-card-title>

        <v-expand-transition>
          <div v-show="expandedGroups.includes(group.key)">
            <v-card-text class="p-0">
              <v-data-table
                :headers="permissionHeaders"
                :items="group.permissions"
                :items-per-page="-1"
                hide-default-footer
                class="bg-white"
              >
                <!-- 权限名称列 -->
                <template #item.name="{ item }">
                  <div class="py-2">
                    <div class="font-medium text-gray-900">{{ item.name }}</div>
                    <div class="text-sm text-gray-500">{{ item.key }}</div>
                  </div>
                </template>

                <!-- 状态列 -->
                <template #item.status="{ item }">
                  <v-chip
                    :color="item.status === 'active' ? 'success' : 'warning'"
                    variant="elevated"
                    size="small"
                  >
                    {{ item.status === 'active' ? '启用' : '禁用' }}
                  </v-chip>
                </template>

                <!-- 权限类型列 -->
                <template #item.type="{ item }">
                  <v-chip :color="getTypeColor(item.type)" variant="outlined" size="small">
                    {{ getTypeText(item.type) }}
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
                    <v-tooltip text="编辑权限">
                      <template #activator="{ props }">
                        <v-btn
                          v-bind="props"
                          icon="mdi-pencil"
                          size="small"
                          variant="text"
                          color="primary"
                          @click="editPermission(item)"
                        />
                      </template>
                    </v-tooltip>
                    <v-tooltip text="删除权限">
                      <template #activator="{ props }">
                        <v-btn
                          v-bind="props"
                          icon="mdi-delete"
                          size="small"
                          variant="text"
                          color="error"
                          :disabled="item.isSystem"
                          @click="deletePermission(item)"
                        />
                      </template>
                    </v-tooltip>
                  </div>
                </template>
              </v-data-table>
            </v-card-text>
          </div>
        </v-expand-transition>
      </v-card>
    </div>

    <!-- 创建/编辑权限对话框 -->
    <v-dialog v-model="showCreateDialog" max-width="600" persistent>
      <v-card>
        <v-card-title class="text-h6 bg-primary text-white">
          {{ editingPermission ? '编辑权限' : '新增权限' }}
        </v-card-title>
        <v-card-text class="pt-6">
          <v-form ref="permissionForm" v-model="formValid">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="permissionForm.name"
                  label="权限名称 *"
                  :rules="[v => !!v || '权限名称不能为空']"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="permissionForm.key"
                  label="权限标识 *"
                  :rules="keyRules"
                  variant="outlined"
                  required
                  placeholder="例: user.create"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="permissionForm.group"
                  label="权限分组 *"
                  :items="groupOptions"
                  :rules="[v => !!v || '请选择权限分组']"
                  variant="outlined"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="permissionForm.type"
                  label="权限类型"
                  :items="typeOptions"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="permissionForm.status"
                  label="状态"
                  :items="statusOptions"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="permissionForm.sort"
                  label="排序"
                  type="number"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="permissionForm.description"
                  label="权限描述"
                  variant="outlined"
                  rows="3"
                />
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
            @click="savePermission"
          >
            {{ editingPermission ? '更新' : '创建' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

// 接口定义
interface Permission {
  id: number
  name: string
  key: string
  description: string
  group: string
  type: string
  status: string
  sort: number
  isSystem: boolean
  createdAt: string
}

interface PermissionGroup {
  key: string
  name: string
  icon: string
  permissions: Permission[]
}

// 响应式数据
const submitting = ref(false)
const showCreateDialog = ref(false)
const editingPermission = ref<Permission | null>(null)
const formValid = ref(false)
const expandedGroups = ref(['user', 'role', 'system'])

// 表单数据
const permissionForm = ref({
  name: '',
  key: '',
  description: '',
  group: '',
  type: 'menu',
  status: 'active',
  sort: 0,
})

// 模拟数据
const permissions = ref<Permission[]>([
  // 用户管理权限
  {
    id: 1,
    name: '查看用户',
    key: 'user.view',
    description: '查看用户列表和详情',
    group: 'user',
    type: 'menu',
    status: 'active',
    sort: 1,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  {
    id: 2,
    name: '创建用户',
    key: 'user.create',
    description: '创建新用户',
    group: 'user',
    type: 'button',
    status: 'active',
    sort: 2,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  {
    id: 3,
    name: '编辑用户',
    key: 'user.edit',
    description: '编辑用户信息',
    group: 'user',
    type: 'button',
    status: 'active',
    sort: 3,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  {
    id: 4,
    name: '删除用户',
    key: 'user.delete',
    description: '删除用户',
    group: 'user',
    type: 'button',
    status: 'active',
    sort: 4,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  // 角色管理权限
  {
    id: 5,
    name: '角色管理',
    key: 'role.manage',
    description: '管理系统角色',
    group: 'role',
    type: 'menu',
    status: 'active',
    sort: 1,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  // 系统管理权限
  {
    id: 6,
    name: '系统设置',
    key: 'system.settings',
    description: '系统配置管理',
    group: 'system',
    type: 'menu',
    status: 'active',
    sort: 1,
    isSystem: true,
    createdAt: '2024-01-01',
  },
  {
    id: 7,
    name: '查看日志',
    key: 'system.logs',
    description: '查看系统日志',
    group: 'system',
    type: 'menu',
    status: 'active',
    sort: 2,
    isSystem: true,
    createdAt: '2024-01-01',
  },
])

// 计算属性
const permissionGroups = computed<PermissionGroup[]>(() => {
  const groups = [
    { key: 'user', name: '用户管理', icon: 'mdi-account-group' },
    { key: 'role', name: '角色管理', icon: 'mdi-account-key' },
    { key: 'system', name: '系统管理', icon: 'mdi-cog' },
    { key: 'content', name: '内容管理', icon: 'mdi-file-document' },
    { key: 'finance', name: '财务管理', icon: 'mdi-currency-cny' },
  ]

  return groups.map(group => ({
    ...group,
    permissions: permissions.value
      .filter(p => p.group === group.key)
      .sort((a, b) => a.sort - b.sort),
  }))
})

// 表格头部
const permissionHeaders = [
  { title: '权限名称', key: 'name', sortable: true },
  { title: '权限类型', key: 'type', sortable: true },
  { title: '状态', key: 'status', sortable: true },
  { title: '创建时间', key: 'createdAt', sortable: true },
  { title: '操作', key: 'actions', sortable: false, width: 100 },
]

// 选项数据
const statusOptions = [
  { title: '启用', value: 'active' },
  { title: '禁用', value: 'inactive' },
]

const typeOptions = [
  { title: '菜单权限', value: 'menu' },
  { title: '按钮权限', value: 'button' },
  { title: '数据权限', value: 'data' },
  { title: 'API权限', value: 'api' },
]

const groupOptions = [
  { title: '用户管理', value: 'user' },
  { title: '角色管理', value: 'role' },
  { title: '系统管理', value: 'system' },
  { title: '内容管理', value: 'content' },
  { title: '财务管理', value: 'finance' },
]

// 表单验证规则
const keyRules = [
  (v: string) => !!v || '权限标识不能为空',
  (v: string) =>
    /^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)*$/.test(v) || '权限标识格式不正确（如: user.create）',
]

// 方法
const getTypeColor = (type: string) => {
  const typeColors: Record<string, string> = {
    menu: 'primary',
    button: 'success',
    data: 'warning',
    api: 'info',
  }
  return typeColors[type] || 'grey'
}

const getTypeText = (type: string) => {
  const typeTexts: Record<string, string> = {
    menu: '菜单',
    button: '按钮',
    data: '数据',
    api: 'API',
  }
  return typeTexts[type] || type
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('zh-CN')
}

const toggleGroup = (groupKey: string) => {
  const index = expandedGroups.value.indexOf(groupKey)
  if (index > -1) {
    expandedGroups.value.splice(index, 1)
  } else {
    expandedGroups.value.push(groupKey)
  }
}

const editPermission = (permission: Permission) => {
  editingPermission.value = permission
  permissionForm.value = {
    name: permission.name,
    key: permission.key,
    description: permission.description,
    group: permission.group,
    type: permission.type,
    status: permission.status,
    sort: permission.sort,
  }
  showCreateDialog.value = true
}

const deletePermission = (permission: Permission) => {
  if (confirm(`确定要删除权限 ${permission.name} 吗？`)) {
    const index = permissions.value.findIndex(p => p.id === permission.id)
    if (index > -1) {
      permissions.value.splice(index, 1)
    }
  }
}

const savePermission = async () => {
  submitting.value = true

  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (editingPermission.value) {
      // 更新权限
      const index = permissions.value.findIndex(p => p.id === editingPermission.value!.id)
      if (index > -1) {
        permissions.value[index] = {
          ...permissions.value[index],
          ...permissionForm.value,
        }
      }
    } else {
      // 创建新权限
      const newPermission: Permission = {
        id: Date.now(),
        ...permissionForm.value,
        isSystem: false,
        createdAt: new Date().toISOString().split('T')[0],
      }
      permissions.value.push(newPermission)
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
  editingPermission.value = null
  permissionForm.value = {
    name: '',
    key: '',
    description: '',
    group: '',
    type: 'menu',
    status: 'active',
    sort: 0,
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

:deep(.v-data-table) {
  border-radius: 0 0 12px 12px;
}
</style>
