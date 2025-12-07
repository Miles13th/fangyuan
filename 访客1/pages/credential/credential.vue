<template>
  <view class="container">
    <!-- 状态栏和导航栏 -->
    <view class="status-bar"></view>
    <view class="nav-bar">
      <image class="back-icon" src="/static/icons/back.png" mode="aspectFit" @click="handleBack"></image>
      <text class="nav-title">访客凭证</text>
      <view class="nav-lang-switch"></view>
    </view>
    
    <!-- 头部标题区 -->
    <view class="header-section">
      <text class="page-title">我的访客凭证</text>
      <text class="page-subtitle">Visitor Information Registration</text>
    </view>
    
    <!-- 凭证列表 -->
    <scroll-view class="content-section" scroll-y>
      <view 
        class="credential-card" 
        v-for="(item, index) in credentialList" 
        :key="index"
      >
        <view class="card-header">
          <view class="date-wrapper">
            <image class="calendar-icon" src="/static/icons/calendar.png" mode="aspectFit"></image>
            <text class="date-text">{{ item.date }}</text>
          </view>
          <view class="status-badge" :class="item.status === 'valid' ? 'valid' : 'invalid'">
            <text class="status-text">{{ item.status === 'valid' ? '可通行 Passable' : '已失效 Invalid' }}</text>
          </view>
        </view>
        
        <view class="card-body">
          <view class="info-row">
            <text class="info-label">Visitor / 到访人</text>
            <text class="info-value">{{ item.visitorName }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">Phone / 到访人电话</text>
            <text class="info-value">{{ item.phone }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">Company / 访问企业</text>
            <text class="info-value">{{ item.company }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">Valid Time / 访问时效</text>
            <text class="info-value">{{ item.validTime }}</text>
          </view>
          
          <view class="avatar-wrapper">
            <image class="avatar" :src="item.avatar || '/static/images/default-avatar.png'" mode="aspectFill"></image>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <!-- 底部操作栏 -->
    <view class="footer-actions">
      <view class="action-btn" @click="handleSort">
        <image class="action-icon" src="/static/icons/sort.png" mode="aspectFit"></image>
        <text class="action-text">排序</text>
      </view>
      <view class="action-btn" @click="handleEdit">
        <image class="action-icon" src="/static/icons/edit.png" mode="aspectFit"></image>
        <text class="action-text">编辑</text>
      </view>
      <button class="primary-action-btn" @click="handleAdd">
        <image class="action-icon" src="/static/icons/add.png" mode="aspectFit"></image>
        <text class="action-text">添加志愿</text>
      </button>
      <button class="primary-action-btn" @click="handleExport">
        <image class="action-icon" src="/static/icons/export.png" mode="aspectFit"></image>
        <text class="action-text">导出</text>
      </button>
    </view>
    
    <!-- 底部指示条 -->
    <view class="bottom-indicator">
      <view class="indicator-bar"></view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const credentialList = ref([
  {
    date: '2025-06-08',
    status: 'valid',
    visitorName: '张华',
    phone: '18888888888',
    company: '信息中心',
    validTime: '2025/05/03 19:00-14:00',
    avatar: '/static/images/avatar1.png'
  },
  {
    date: '2025-06-08',
    status: 'valid',
    visitorName: '张华',
    phone: '18888888888',
    company: '信息中心',
    validTime: '2025/05/03 19:00-14:00',
    avatar: '/static/images/avatar1.png'
  }
])

const handleBack = () => {
  uni.navigateBack()
}

const handleSort = () => {
  uni.showToast({ title: '排序功能', icon: 'none' })
}

const handleEdit = () => {
  uni.showToast({ title: '编辑功能', icon: 'none' })
}

const handleAdd = () => {
  uni.navigateTo({
    url: '/pages/apply/apply'
  })
}

const handleExport = () => {
  uni.showToast({ title: '导出功能', icon: 'none' })
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(to bottom, #44ace6 0%, #69cbe1 100%);
  position: relative;
  padding-bottom: 120px;
}

.status-bar {
  height: 44px;
}

.nav-bar {
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  margin-bottom: 24px;
}

.back-icon {
  width: 22px;
  height: 22px;
}

.nav-title {
  font-size: 16px;
  color: #ffffff;
  font-weight: 400;
}

.nav-lang-switch {
  width: 88px;
}

.header-section {
  padding: 0 20px;
  margin-bottom: 40px;
}

.page-title {
  font-size: 24px;
  font-weight: 500;
  color: #ffffff;
  line-height: 33px;
  display: block;
  margin-bottom: 6px;
}

.page-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 20px;
  display: block;
}

.content-section {
  padding: 0 20px;
  max-height: calc(100vh - 400px);
}

.credential-card {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 0.67px solid #f3f4f6;
  margin-bottom: 15px;
}

.date-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.calendar-icon {
  width: 16px;
  height: 16px;
}

.date-text {
  font-size: 16px;
  color: #101828;
}

.status-badge {
  height: 24px;
  border-radius: 7px;
  padding: 0 10px;
  display: flex;
  align-items: center;
}

.status-badge.valid {
  background-color: #48b1eb;
}

.status-badge.invalid {
  background-color: #cccccc;
}

.status-text {
  font-size: 12px;
  color: #ffffff;
  line-height: 16px;
}

.card-body {
  position: relative;
  opacity: 0.8;
}

.info-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 8px;
}

.info-label {
  font-size: 12px;
  color: #99a1af;
  line-height: 16px;
}

.info-value {
  font-size: 14px;
  color: #000000;
  line-height: 22.5px;
}

.avatar-wrapper {
  position: absolute;
  right: 0;
  top: 0;
  width: 96px;
  height: 96px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 76px;
  height: 76px;
  border-radius: 8px;
}

.footer-actions {
  position: fixed;
  bottom: 34px;
  left: 0;
  right: 0;
  background-color: #ffffff;
  border-top-left-radius: 32px;
  border-top-right-radius: 32px;
  padding: 16px 20px;
  display: flex;
  gap: 12px;
  align-items: center;
  box-shadow: 0px 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.action-btn {
  width: 48px;
  height: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.action-icon {
  width: 20px;
  height: 20px;
}

.action-text {
  font-size: 12px;
  color: #364153;
}

.primary-action-btn {
  flex: 1;
  height: 50.5px;
  background-color: #6b9eff;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.primary-action-btn .action-text {
  font-size: 15px;
  color: #ffffff;
}

.bottom-indicator {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 34px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.indicator-bar {
  width: 128px;
  height: 4px;
  background-color: #101828;
  border-radius: 2px;
  margin-top: 13px;
}
</style>


