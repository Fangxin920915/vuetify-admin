<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">系统设置</h1>
      <p class="text-gray-600">配置系统的基本参数和功能设置。</p>
    </div>

    <!-- 设置分类标签 -->
    <v-tabs v-model="activeTab" class="mb-6">
      <v-tab value="basic">基础设置</v-tab>
      <v-tab value="security">安全设置</v-tab>
      <v-tab value="notification">通知设置</v-tab>
      <v-tab value="backup">备份设置</v-tab>
    </v-tabs>

    <!-- 基础设置 -->
    <v-window v-model="activeTab">
      <v-window-item value="basic">
        <v-card class="!shadow-material">
          <v-card-title>基础配置</v-card-title>
          <v-card-text>
            <v-form>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="basicSettings.siteName"
                    label="网站名称"
                    variant="outlined"
                    prepend-inner-icon="mdi-web"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="basicSettings.siteUrl"
                    label="网站地址"
                    variant="outlined"
                    prepend-inner-icon="mdi-link"
                  />
                </v-col>
                <v-col cols="12">
                  <v-textarea
                    v-model="basicSettings.siteDescription"
                    label="网站描述"
                    variant="outlined"
                    rows="3"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="basicSettings.adminEmail"
                    label="管理员邮箱"
                    type="email"
                    variant="outlined"
                    prepend-inner-icon="mdi-email"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                    v-model="basicSettings.timezone"
                    label="时区"
                    :items="timezoneOptions"
                    variant="outlined"
                    prepend-inner-icon="mdi-clock"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                    v-model="basicSettings.language"
                    label="默认语言"
                    :items="languageOptions"
                    variant="outlined"
                    prepend-inner-icon="mdi-translate"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-switch
                    v-model="basicSettings.maintenanceMode"
                    label="维护模式"
                    color="warning"
                    inset
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions class="justify-end px-6 pb-6">
            <v-btn color="primary" variant="elevated" @click="saveBasicSettings"> 保存设置 </v-btn>
          </v-card-actions>
        </v-card>
      </v-window-item>

      <!-- 安全设置 -->
      <v-window-item value="security">
        <v-card class="!shadow-material">
          <v-card-title>安全配置</v-card-title>
          <v-card-text>
            <v-form>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="securitySettings.sessionTimeout"
                    label="会话超时时间 (分钟)"
                    type="number"
                    variant="outlined"
                    prepend-inner-icon="mdi-timer"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="securitySettings.maxLoginAttempts"
                    label="最大登录尝试次数"
                    type="number"
                    variant="outlined"
                    prepend-inner-icon="mdi-security"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-switch
                    v-model="securitySettings.enableTwoFactor"
                    label="启用双因素认证"
                    color="success"
                    inset
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-switch
                    v-model="securitySettings.enablePasswordPolicy"
                    label="启用密码策略"
                    color="success"
                    inset
                  />
                </v-col>
                <v-col cols="12">
                  <v-textarea
                    v-model="securitySettings.allowedIPs"
                    label="允许的IP地址 (每行一个)"
                    variant="outlined"
                    rows="4"
                    hint="留空表示允许所有IP访问"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions class="justify-end px-6 pb-6">
            <v-btn color="primary" variant="elevated" @click="saveSecuritySettings">
              保存设置
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-window-item>

      <!-- 通知设置 -->
      <v-window-item value="notification">
        <div class="space-y-4">
          <!-- 邮件通知设置 -->
          <v-card class="!shadow-material">
            <v-card-title>邮件通知设置</v-card-title>
            <v-card-text>
              <v-form>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="notificationSettings.email.smtpHost"
                      label="SMTP服务器"
                      variant="outlined"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="notificationSettings.email.smtpPort"
                      label="SMTP端口"
                      type="number"
                      variant="outlined"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="notificationSettings.email.username"
                      label="用户名"
                      variant="outlined"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="notificationSettings.email.password"
                      label="密码"
                      type="password"
                      variant="outlined"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-switch
                      v-model="notificationSettings.email.enableSSL"
                      label="启用SSL"
                      color="success"
                      inset
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-switch
                      v-model="notificationSettings.email.enabled"
                      label="启用邮件通知"
                      color="success"
                      inset
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>
          </v-card>

          <!-- 系统通知设置 -->
          <v-card class="!shadow-material">
            <v-card-title>系统通知设置</v-card-title>
            <v-card-text>
              <div class="space-y-4">
                <div
                  v-for="item in notificationTypes"
                  :key="item.key"
                  class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div>
                    <h4 class="font-medium text-gray-900">{{ item.name }}</h4>
                    <p class="text-sm text-gray-600">{{ item.description }}</p>
                  </div>
                  <v-switch
                    v-model="notificationSettings.system[item.key]"
                    color="primary"
                    inset
                    hide-details
                  />
                </div>
              </div>
            </v-card-text>
            <v-card-actions class="justify-end px-6 pb-6">
              <v-btn color="primary" variant="elevated" @click="saveNotificationSettings">
                保存设置
              </v-btn>
            </v-card-actions>
          </v-card>
        </div>
      </v-window-item>

      <!-- 备份设置 -->
      <v-window-item value="backup">
        <div class="space-y-4">
          <!-- 自动备份设置 -->
          <v-card class="!shadow-material">
            <v-card-title>自动备份设置</v-card-title>
            <v-card-text>
              <v-form>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-switch
                      v-model="backupSettings.autoBackup"
                      label="启用自动备份"
                      color="success"
                      inset
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-select
                      v-model="backupSettings.frequency"
                      label="备份频率"
                      :items="backupFrequencyOptions"
                      variant="outlined"
                      :disabled="!backupSettings.autoBackup"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="backupSettings.retentionDays"
                      label="保留天数"
                      type="number"
                      variant="outlined"
                      :disabled="!backupSettings.autoBackup"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="backupSettings.backupPath"
                      label="备份路径"
                      variant="outlined"
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>
            <v-card-actions class="justify-end px-6 pb-6">
              <v-btn
                color="success"
                variant="outlined"
                prepend-icon="mdi-backup-restore"
                @click="performBackup"
              >
                立即备份
              </v-btn>
              <v-btn color="primary" variant="elevated" @click="saveBackupSettings">
                保存设置
              </v-btn>
            </v-card-actions>
          </v-card>

          <!-- 备份历史 -->
          <v-card class="!shadow-material">
            <v-card-title>备份历史</v-card-title>
            <v-card-text class="p-0">
              <v-data-table
                :headers="backupHeaders"
                :items="backupHistory"
                :items-per-page="5"
                class="bg-white"
              >
                <template #item.size="{ item }">
                  <span class="text-sm">{{ formatFileSize(item.size) }}</span>
                </template>

                <template #item.status="{ item }">
                  <v-chip
                    :color="item.status === 'success' ? 'success' : 'error'"
                    size="small"
                    variant="elevated"
                  >
                    {{ item.status === 'success' ? '成功' : '失败' }}
                  </v-chip>
                </template>

                <template #item.actions="{ item }">
                  <div class="flex space-x-1">
                    <v-tooltip text="下载备份">
                      <template #activator="{ props }">
                        <v-btn
                          v-bind="props"
                          icon="mdi-download"
                          size="small"
                          variant="text"
                          color="primary"
                          @click="downloadBackup(item)"
                        />
                      </template>
                    </v-tooltip>
                    <v-tooltip text="删除备份">
                      <template #activator="{ props }">
                        <v-btn
                          v-bind="props"
                          icon="mdi-delete"
                          size="small"
                          variant="text"
                          color="error"
                          @click="deleteBackup(item)"
                        />
                      </template>
                    </v-tooltip>
                  </div>
                </template>
              </v-data-table>
            </v-card-text>
          </v-card>
        </div>
      </v-window-item>
    </v-window>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

// 当前激活的标签
const activeTab = ref('basic')

// 基础设置
const basicSettings = ref({
  siteName: 'Vuetify Admin',
  siteUrl: 'https://admin.example.com',
  siteDescription: '基于 Vue 3 + Vuetify 的后台管理系统',
  adminEmail: 'admin@example.com',
  timezone: 'Asia/Shanghai',
  language: 'zh-CN',
  maintenanceMode: false,
})

// 安全设置
const securitySettings = ref({
  sessionTimeout: 30,
  maxLoginAttempts: 5,
  enableTwoFactor: false,
  enablePasswordPolicy: true,
  allowedIPs: '',
})

// 通知设置
const notificationSettings = ref({
  email: {
    enabled: true,
    smtpHost: 'smtp.example.com',
    smtpPort: 587,
    username: '',
    password: '',
    enableSSL: true,
  },
  system: {
    userLogin: true,
    userRegister: true,
    systemError: true,
    dataBackup: true,
    securityAlert: true,
  },
})

// 备份设置
const backupSettings = ref({
  autoBackup: true,
  frequency: 'daily',
  retentionDays: 30,
  backupPath: '/backups',
})

// 选项数据
const timezoneOptions = [
  { title: '北京时间 (UTC+8)', value: 'Asia/Shanghai' },
  { title: '东京时间 (UTC+9)', value: 'Asia/Tokyo' },
  { title: '纽约时间 (UTC-5)', value: 'America/New_York' },
  { title: '伦敦时间 (UTC+0)', value: 'Europe/London' },
]

const languageOptions = [
  { title: '简体中文', value: 'zh-CN' },
  { title: 'English', value: 'en-US' },
  { title: '日本語', value: 'ja-JP' },
]

const backupFrequencyOptions = [
  { title: '每天', value: 'daily' },
  { title: '每周', value: 'weekly' },
  { title: '每月', value: 'monthly' },
]

// 通知类型
const notificationTypes = [
  { key: 'userLogin', name: '用户登录', description: '用户登录时发送通知' },
  { key: 'userRegister', name: '用户注册', description: '新用户注册时发送通知' },
  { key: 'systemError', name: '系统错误', description: '系统发生错误时发送通知' },
  { key: 'dataBackup', name: '数据备份', description: '数据备份完成时发送通知' },
  { key: 'securityAlert', name: '安全警报', description: '检测到安全问题时发送通知' },
]

// 备份历史
const backupHistory = ref([
  {
    id: 1,
    filename: 'backup_2024_10_21_14_30.sql',
    size: 1024000,
    status: 'success',
    createdAt: '2024-10-21 14:30:00',
  },
  {
    id: 2,
    filename: 'backup_2024_10_20_14_30.sql',
    size: 1056000,
    status: 'success',
    createdAt: '2024-10-20 14:30:00',
  },
  {
    id: 3,
    filename: 'backup_2024_10_19_14_30.sql',
    size: 982000,
    status: 'failed',
    createdAt: '2024-10-19 14:30:00',
  },
])

// 备份历史表格头部
const backupHeaders = [
  { title: '文件名', key: 'filename' },
  { title: '大小', key: 'size' },
  { title: '状态', key: 'status' },
  { title: '创建时间', key: 'createdAt' },
  { title: '操作', key: 'actions', sortable: false },
]

// 方法
const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const deleteBackup = (backup: any) => {
  if (confirm(`确定要删除备份文件 ${backup.filename} 吗？`)) {
    const index = backupHistory.value.findIndex((b: any) => b.id === backup.id)
    if (index > -1) {
      backupHistory.value.splice(index, 1)
    }
  }
}

const saveBasicSettings = () => {
  console.log('保存基础设置:', basicSettings.value)
  // 实现保存逻辑
}

const saveSecuritySettings = () => {
  console.log('保存安全设置:', securitySettings.value)
  // 实现保存逻辑
}

const saveNotificationSettings = () => {
  console.log('保存通知设置:', notificationSettings.value)
  // 实现保存逻辑
}

const saveBackupSettings = () => {
  console.log('保存备份设置:', backupSettings.value)
  // 实现保存逻辑
}

const performBackup = () => {
  console.log('执行备份')
  // 实现备份逻辑
}

const downloadBackup = (backup: any) => {
  console.log('下载备份:', backup.filename)
  // 实现下载逻辑
}

// 生命周期
onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
:deep(.v-tabs) {
  border-radius: 8px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

:deep(.v-tab) {
  text-transform: none;
}
</style>
