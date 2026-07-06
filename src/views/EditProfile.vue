<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/userStore'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const form = ref({
  avatar: '',
  nickname: '',
  gender: '',
  birthday: '',
  phone: '',
  email: '',
  bio: '',
  interests: [],
})

const interestOptions = [
  '数码科技', '运动健身', '美食旅游', '时尚穿搭', '美妆护肤',
  '读书音乐', '游戏电竞', '家居生活', '理财投资', '母婴育儿',
]

const isEditing = ref(false)
const saveLoading = ref(false)

const genderOptions = [
  { value: '男', label: '男' },
  { value: '女', label: '女' },
  { value: '保密', label: '保密' },
]

onMounted(() => {
  const userInfo = userStore.userInfo || {}
  form.value = {
    avatar: userInfo.avatar || '',
    nickname: userInfo.nickname || userInfo.username || '',
    gender: userInfo.gender || '',
    birthday: userInfo.birthday || '',
    phone: userInfo.phone || '',
    email: userInfo.email || '',
    bio: userInfo.bio || '',
    interests: userInfo.interests || [],
  }
  isEditing.value = true
})

function toggleInterest(interest) {
  const index = form.value.interests.indexOf(interest)
  if (index > -1) {
    form.value.interests.splice(index, 1)
  } else {
    form.value.interests.push(interest)
  }
}

function isInterestSelected(interest) {
  return form.value.interests.includes(interest)
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function validatePhone(phone) {
  const re = /^1[3-9]\d{9}$/
  return !phone || re.test(phone)
}

function goBack() {
  router.back()
}

async function handleSubmit() {
  // 验证必填项
  if (!form.value.nickname.trim()) {
    ElMessage.warning({
      message: '请输入昵称',
      showClose: true,
    })
    return
  }

  if (!form.value.email.trim()) {
    ElMessage.warning({
      message: '请输入邮箱',
      showClose: true,
    })
    return
  }

  if (!validateEmail(form.value.email)) {
    ElMessage.warning({
      message: '请输入有效的邮箱地址',
      showClose: true,
    })
    return
  }

  if (form.value.phone && !validatePhone(form.value.phone)) {
    ElMessage.warning({
      message: '请输入有效的手机号码',
      showClose: true,
    })
    return
  }

  saveLoading.value = true

  try {
    // 向后端发送修改请求
    // await 
    
    userStore.updateUserInfo({
      ...form.value,
      nickname: form.value.nickname.trim(),
      email: form.value.email.trim(),
      phone: form.value.phone?.trim() || '',
      bio: form.value.bio?.trim() || '',
    })
    
    ElMessage.success({
      message: '保存成功',
      showClose: true,
    })

    router.push('/profile')
  } catch (error) {
    ElMessage.error({
      message: '保存失败，请重试',
      showClose: true,
    })
  } finally {
    saveLoading.value = false
  }
}
</script>

<template>
  <div class="edit-profile">
    <!-- 顶部导航 -->
    <header class="edit-header">
      <div class="header-inner">
        <button class="back-btn" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>返回</span>
        </button>
        <h1 class="header-title">编辑资料</h1>
        <button
          class="save-btn"
          :class="{ loading: saveLoading }"
          :disabled="saveLoading"
          @click="handleSubmit"
        >
          <span v-if="!saveLoading" @click="handleSubmit">保存</span>
          <span v-else class="save-loading">
            <span class="spinner"></span>
            保存中
          </span>
        </button>
      </div>
    </header>

    <div class="page-container">
      <!-- 头像设置 -->
      <section class="section avatar-section-card">
        <div class="avatar-wrapper">
          <div class="avatar-ring">
            <div class="avatar-circle">
              {{ form.nickname.charAt(0).toUpperCase() || 'U' }}
            </div>
          </div>
          <div class="avatar-info">
            <h3 class="avatar-name">{{ form.nickname || '未设置昵称' }}</h3>
            <p class="avatar-desc">头像由昵称首字母自动生成</p>
            <button class="avatar-upload-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              更换头像
            </button>
          </div>
        </div>
      </section>

      <!-- 基本信息 -->
      <section class="section">
        <div class="section-header">
          <span class="section-title">📋 基本信息</span>
          <span class="section-badge">必填 *</span>
        </div>
        <div class="form-list">
          <div class="form-item">
            <label class="form-label">
              <span class="label-text">昵称</span>
              <span class="required">*</span>
            </label>
            <div class="form-control">
              <input
                v-model="form.nickname"
                type="text"
                class="form-input"
                placeholder="请输入昵称"
                maxlength="20"
              />
              <span class="input-suffix">{{ form.nickname.length }}/20</span>
            </div>
          </div>

          <div class="form-item">
            <label class="form-label">
              <span class="label-text">性别</span>
            </label>
            <div class="form-control">
              <div class="gender-options">
                <button
                  v-for="option in genderOptions"
                  :key="option.value"
                  class="gender-btn"
                  :class="{ active: form.gender === option.value }"
                  @click="form.gender = option.value"
                >
                  <span class="gender-dot"></span>
                  {{ option.label }}
                </button>
              </div>
            </div>
          </div>

          <div class="form-item">
            <label class="form-label">
              <span class="label-text">生日</span>
            </label>
            <div class="form-control">
              <div class="date-wrapper">
                <svg class="date-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <input
                  v-model="form.birthday"
                  type="date"
                  class="form-input date-input"
                />
              </div>
            </div>
          </div>

          <div class="form-item">
            <label class="form-label">
              <span class="label-text">手机号</span>
            </label>
            <div class="form-control">
              <div class="phone-wrapper">
                <span class="phone-prefix">+86</span>
                <input
                  v-model="form.phone"
                  type="tel"
                  class="form-input phone-input"
                  placeholder="请输入手机号"
                  maxlength="11"
                />
              </div>
            </div>
          </div>

          <div class="form-item">
            <label class="form-label">
              <span class="label-text">邮箱</span>
              <span class="required">*</span>
            </label>
            <div class="form-control">
              <input
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="请输入邮箱"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- 个人简介 -->
      <section class="section">
        <div class="section-header">
          <span class="section-title">✍️ 个人简介</span>
          <span class="section-tip">让更多人了解你</span>
        </div>
        <div class="form-list">
          <div class="form-item bio-item">
            <div class="form-control">
              <textarea
                v-model="form.bio"
                class="form-textarea"
                placeholder="介绍一下自己吧~ 比如你的职业、爱好、座右铭..."
                maxlength="200"
                rows="4"
              />
              <span class="textarea-suffix">{{ form.bio.length }}/200</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 兴趣爱好 -->
      <section class="section">
        <div class="section-header">
          <span class="section-title">🎯 兴趣爱好</span>
          <span class="section-tip">选择你感兴趣的话题</span>
        </div>
        <div class="interests-wrapper">
          <div class="interests-grid">
            <button
              v-for="interest in interestOptions"
              :key="interest"
              class="interest-tag"
              :class="{ selected: isInterestSelected(interest) }"
              @click="toggleInterest(interest)"
            >
              <span class="tag-check" v-if="isInterestSelected(interest)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {{ interest }}
            </button>
          </div>
          <div v-if="form.interests.length > 0" class="selected-count">
            <span class="count-badge">{{ form.interests.length }}</span>
            已选择 {{ form.interests.length }} 个兴趣标签
          </div>
          <div v-else class="selected-count empty">
            <span>💡 还没有选择兴趣，点击上面的标签添加吧</span>
          </div>
        </div>
      </section>

      <!-- 安全设置 -->
      <section class="section security-section">
        <div class="section-header">
          <span class="section-title">🔐 安全设置</span>
        </div>
        <div class="security-list">
          <div class="security-item">
            <div class="security-icon">🔑</div>
            <div class="security-info">
              <span class="security-label">修改密码</span>
              <span class="security-desc">定期更换密码保障账户安全</span>
            </div>
            <span class="security-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
          <div class="security-item">
            <div class="security-icon">📱</div>
            <div class="security-info">
              <span class="security-label">绑定手机</span>
              <span class="security-desc">{{ form.phone || '未绑定' }}</span>
            </div>
            <span class="security-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
        </div>
      </section>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-cancel" @click="goBack">取消</button>
        <button
          class="btn-submit"
          :class="{ loading: saveLoading }"
          :disabled="saveLoading"
          @click="handleSubmit"
        >
          <svg v-if="!saveLoading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
          <span v-else class="btn-spinner"></span>
          {{ saveLoading ? '保存中...' : '保存资料' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== 全局 ===== */
.edit-profile {
  min-height: 100vh;
  background: #f5f6fa;
  padding-bottom: 40px;
}

/* ===== 顶部导航 ===== */
.edit-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  padding: 0 20px;
}

.header-inner {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px 8px 8px;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: #0f172a;
  cursor: pointer;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.back-btn svg {
  width: 20px;
  height: 20px;
  stroke: #0f172a;
}

.back-btn:hover {
  background: #f1f5f9;
}

.header-title {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.3px;
}

.save-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 80px;
  padding: 8px 24px;
  border: none;
  border-radius: 24px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(225, 37, 27, 0.25);
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(225, 37, 27, 0.35);
}

.save-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.save-loading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ===== 容器 ===== */
.page-container {
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 16px 0;
}

/* ===== 卡片区块 ===== */
.section {
  background: #fff;
  border-radius: 20px;
  margin-bottom: 16px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease;
}

.section:hover {
  box-shadow: 0 4px 28px rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px 14px;
  border-bottom: 1px solid #f1f5f9;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}

.section-badge {
  font-size: 12px;
  font-weight: 500;
  color: #e1251b;
  background: #fef3f2;
  padding: 2px 12px;
  border-radius: 10px;
}

.section-tip {
  font-size: 12px;
  font-weight: 400;
  color: #94a3b8;
}

/* ===== 头像卡片 ===== */
.avatar-section-card {
  padding: 0;
}

.avatar-wrapper {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 28px 24px;
  background: linear-gradient(135deg, #faf5ff 0%, #fef3f2 100%);
}

.avatar-ring {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  padding: 3px;
  background: conic-gradient(from 0deg, #e1251b, #ff6b35, #fbbf24, #e1251b);
  animation: spin-ring 6s linear infinite;
  flex-shrink: 0;
}

@keyframes spin-ring {
  to {
    transform: rotate(360deg);
  }
}

.avatar-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 40px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #fff;
}

.avatar-info {
  flex: 1;
}

.avatar-name {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px;
}

.avatar-desc {
  font-size: 14px;
  color: #94a3b8;
  margin: 0 0 12px;
}

.avatar-upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  background: #fff;
  font-size: 13px;
  font-weight: 500;
  color: #0f172a;
  cursor: pointer;
  transition: all 0.2s ease;
}

.avatar-upload-btn svg {
  width: 16px;
  height: 16px;
  stroke: #0f172a;
}

.avatar-upload-btn:hover {
  border-color: #e1251b;
  color: #e1251b;
  background: #fef3f2;
}

.avatar-upload-btn:hover svg {
  stroke: #e1251b;
}

/* ===== 表单 ===== */
.form-list {
  padding: 4px 0;
}

.form-item {
  display: flex;
  align-items: flex-start;
  padding: 16px 24px;
  border-bottom: 1px solid #f1f5f9;
  gap: 20px;
}

.form-item:last-child {
  border-bottom: none;
}

.form-label {
  display: flex;
  align-items: center;
  min-width: 80px;
  padding-top: 10px;
  flex-shrink: 0;
}

.label-text {
  font-size: 14px;
  font-weight: 500;
  color: #334155;
}

.required {
  color: #e1251b;
  margin-left: 2px;
  font-weight: 700;
}

.form-control {
  flex: 1;
  position: relative;
}

.form-input {
  width: 100%;
  padding: 10px 16px;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 15px;
  color: #0f172a;
  background: #fafbfc;
  transition: all 0.25s ease;
}

.form-input:focus {
  outline: none;
  border-color: #e1251b;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(225, 37, 27, 0.08);
}

.form-input::placeholder {
  color: #cbd5e1;
}

.input-suffix {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #94a3b8;
}

/* ===== 日期 ===== */
.date-wrapper {
  position: relative;
}

.date-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  stroke: #94a3b8;
  pointer-events: none;
}

.date-input {
  padding-left: 42px;
  color-scheme: light;
}

/* ===== 手机号 ===== */
.phone-wrapper {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  background: #fafbfc;
  transition: all 0.25s ease;
  overflow: hidden;
}

.phone-wrapper:focus-within {
  border-color: #e1251b;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(225, 37, 27, 0.08);
}

.phone-prefix {
  padding: 10px 0 10px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  background: #f1f5f9;
  border-right: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.phone-input {
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 10px 14px !important;
  box-shadow: none !important;
}

.phone-input:focus {
  box-shadow: none !important;
}

/* ===== 性别 ===== */
.gender-options {
  display: flex;
  gap: 10px;
}

.gender-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: #fafbfc;
  cursor: pointer;
  transition: all 0.25s ease;
}

.gender-btn:hover {
  border-color: #cbd5e1;
  background: #f1f5f9;
}

.gender-btn.active {
  border-color: #e1251b;
  background: #fef3f2;
  color: #e1251b;
}

.gender-btn.active .gender-dot {
  background: #e1251b;
}

.gender-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background 0.2s;
}

/* ===== 文本域 ===== */
.bio-item {
  padding-bottom: 8px;
}

.form-textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 15px;
  color: #0f172a;
  background: #fafbfc;
  resize: none;
  line-height: 1.7;
  transition: all 0.25s ease;
  min-height: 120px;
}

.form-textarea:focus {
  outline: none;
  border-color: #e1251b;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(225, 37, 27, 0.08);
}

.form-textarea::placeholder {
  color: #cbd5e1;
}

.textarea-suffix {
  position: absolute;
  right: 14px;
  bottom: 14px;
  font-size: 12px;
  color: #94a3b8;
}

/* ===== 兴趣爱好 ===== */
.interests-wrapper {
  padding: 16px 24px 20px;
}

.interests-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.interest-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 18px;
  border: 1.5px solid #e2e8f0;
  border-radius: 24px;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  background: #fafbfc;
  cursor: pointer;
  transition: all 0.25s ease;
}

.interest-tag:hover {
  border-color: #cbd5e1;
  background: #f1f5f9;
  transform: translateY(-2px);
}

.interest-tag.selected {
  border-color: #e1251b;
  background: #e1251b;
  color: #fff;
  box-shadow: 0 4px 16px rgba(225, 37, 27, 0.25);
}

.interest-tag.selected:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(225, 37, 27, 0.35);
}

.tag-check {
  display: inline-flex;
  align-items: center;
}

.tag-check svg {
  width: 14px;
  height: 14px;
  stroke: #fff;
}

.selected-count {
  margin-top: 16px;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 13px;
  color: #64748b;
  background: #f8fafc;
  display: flex;
  align-items: center;
  gap: 8px;
}

.selected-count.empty {
  color: #94a3b8;
  background: #fafbfc;
}

.count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  border-radius: 12px;
  background: #e1251b;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

/* ===== 安全设置 ===== */
.security-section .section-header {
  border-bottom: none;
}

.security-list {
  display: flex;
  flex-direction: column;
  padding: 0 0 8px;
}

.security-item {
  display: flex;
  align-items: center;
  padding: 14px 24px;
  gap: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
  margin: 0 8px;
}

.security-item:hover {
  background: #f8fafc;
}

.security-icon {
  font-size: 20px;
  width: 36px;
  text-align: center;
  flex-shrink: 0;
}

.security-info {
  flex: 1;
}

.security-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #0f172a;
}

.security-desc {
  display: block;
  font-size: 12px;
  color: #94a3b8;
}

.security-arrow {
  color: #cbd5e1;
  display: flex;
  align-items: center;
}

.security-arrow svg {
  width: 18px;
  height: 18px;
}

/* ===== 底部操作栏 ===== */
.bottom-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
  padding: 0 4px;
}

.btn-cancel {
  flex: 1;
  padding: 14px;
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  font-size: 15px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-cancel:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
}

.btn-submit {
  flex: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.3);
}

.btn-submit svg {
  width: 20px;
  height: 20px;
  stroke: #fff;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.4);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.btn-submit.loading {
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.2);
}

.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .header-title {
    font-size: 16px;
  }

  .save-btn {
    min-width: 64px;
    padding: 6px 16px;
    font-size: 13px;
  }

  .form-item {
    flex-direction: column;
    padding: 14px 16px;
    gap: 8px;
  }

  .form-label {
    min-width: auto;
    padding-top: 0;
  }

  .section-header {
    padding: 14px 16px 10px;
  }

  .section-title {
    font-size: 14px;
  }

  .avatar-wrapper {
    flex-direction: column;
    text-align: center;
    padding: 24px 16px;
  }

  .avatar-ring {
    width: 80px;
    height: 80px;
  }

  .avatar-circle {
    font-size: 32px;
  }

  .avatar-info {
    text-align: center;
  }

  .gender-options {
    flex-direction: row;
  }

  .interests-wrapper {
    padding: 12px 16px 16px;
  }

  .bottom-actions {
    flex-direction: column;
    gap: 10px;
  }

  .btn-cancel,
  .btn-submit {
    flex: 1;
    padding: 12px;
  }
}

@media (max-width: 480px) {
  .edit-header {
    padding: 0 12px;
  }

  .header-inner {
    height: 56px;
  }

  .back-btn span {
    display: none;
  }

  .back-btn {
    padding: 8px;
  }

  .gender-options {
    flex-direction: column;
  }

  .gender-btn {
    justify-content: center;
  }

  .phone-wrapper {
    flex-wrap: wrap;
  }

  .phone-prefix {
    padding: 10px 12px;
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
    width: 100%;
  }

  .phone-input {
    padding: 10px 14px !important;
  }
}
</style>