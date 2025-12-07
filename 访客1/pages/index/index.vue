<template>
  <view class="container">
    <!-- 状态栏占位 -->
    <view class="status-bar"></view>
    
    <!-- 状态栏内容 -->
    <view class="status-content">
      <text class="time">14:39</text>
      <view class="status-right">
        <image class="status-icon" src="/static/icons/signal.png" mode="aspectFit"></image>
        <text class="status-text">5G</text>
        <image class="status-icon battery" src="/static/icons/battery.png" mode="aspectFit"></image>
      </view>
    </view>
    
    <!-- 导航栏 -->
    <view class="nav-bar">
      <view class="nav-back-btn" @click="handleBack">
        <image class="back-icon" src="/static/icons/back.png" mode="aspectFit"></image>
      </view>
      <view class="nav-lang-switch">
        <view class="lang-btn">
          <image class="lang-icon" src="/static/icons/language.png" mode="aspectFit"></image>
        </view>
        <view class="lang-divider"></view>
        <view class="lang-btn">
          <image class="lang-icon" src="/static/icons/more.png" mode="aspectFit"></image>
        </view>
      </view>
    </view>
    
    <!-- 标题区域 -->
    <view class="header-section">
      <view class="welcome-text">
        <text class="welcome-emoji">👋</text>
        <text class="welcome-label">欢迎来到</text>
      </view>
      <text class="system-title">海汇港访客系统</text>
    </view>
    
    <!-- Banner图片 -->
    <view class="banner-wrapper">
      <image class="banner-img" :src="bannerImage" mode="aspectFill"></image>
    </view>
    
    <!-- 访客须知 -->
    <view class="notice-section">
      <text class="notice-title">访客须知</text>
      <view class="notice-content">
        <text class="notice-text">
          1. 访客小程序申请需提供您本人照片，收集的照片仅供生成电子门禁卡、人脸识别等功能使用。
          <text class="notice-highlight">您若选择不提供照片，请直接到前台登记办理人工登记。</text>
          【照片存储于办公楼宿舍系统中并严格保密，在您访问期结束后，系统将会自动删除照片文件】
        </text>
        <text class="notice-text-en">
          Please upload a photo to access the Visitor System. This photo can only be used for creating your E-pass, which allows you to apply for visits and pass facial recognition turnstiles. You can always take other entry options by checking-in at the reception desk. We are committed to protect visitors' privacy. Your photo will be confidentially stored in our servers. 【The system will automatically delete the photo metadata when you finish your visit.】
        </text>
      </view>
    </view>
    
    <!-- 协议复选框 -->
    <view class="agreement-section">
      <view class="checkbox-wrapper" @click="toggleAgreement">
        <view class="checkbox" :class="{ checked: agreed }">
          <text v-if="agreed" class="check-icon">✓</text>
        </view>
      </view>
      <view class="agreement-text">
        <text class="agreement-label">我已阅读并同意</text>
        <text class="agreement-link" @click="openPrivacy">《访客隐私协议》</text>
      </view>
    </view>
    
    <!-- 确认按钮 -->
    <view class="button-section">
      <button 
        class="primary-button" 
        :disabled="!agreed"
        :class="{ disabled: !agreed }"
        @click="handleConfirm"
      >
        <view class="button-content">
          <text class="button-text-cn">我已充分知情，同意上传照片</text>
          <text class="button-text-en">Apply for a visit</text>
        </view>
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

const agreed = ref(false)
const bannerImage = '/static/images/banner.jpg'

const toggleAgreement = () => {
  agreed.value = !agreed.value
}

const handleBack = () => {
  // 返回上一页或关闭小程序
  uni.navigateBack()
}

const openPrivacy = () => {
  // 打开隐私协议页面
  uni.showToast({
    title: '打开隐私协议',
    icon: 'none'
  })
}

const handleConfirm = () => {
  if (!agreed.value) {
    uni.showToast({
      title: '请先同意隐私协议',
      icon: 'none'
    })
    return
  }
  
  // 跳转到主页
  uni.redirectTo({
    url: '/pages/home/home'
  })
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  background-color: #ffffff;
  position: relative;
  padding-bottom: 34px;
}

.status-bar {
  height: 44px;
  background-color: #ffffff;
}

.status-content {
  position: absolute;
  top: 1px;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  z-index: 10;
}

.time {
  font-size: 15px;
  font-family: Arial, sans-serif;
  color: #000000;
  line-height: 22.5px;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-icon {
  width: 16px;
  height: 16px;
}

.status-text {
  font-size: 12px;
  color: #000000;
  line-height: 16px;
}

.nav-bar {
  position: absolute;
  top: 45px;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  z-index: 10;
}

.nav-back-btn {
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background-color: rgba(153, 153, 153, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  width: 22px;
  height: 22px;
}

.nav-lang-switch {
  width: 88px;
  height: 28px;
  border: 0.5px solid #cccccc;
  border-radius: 20px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0.5px;
}

.lang-btn {
  width: 32px;
  height: 27px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lang-icon {
  width: 21px;
  height: 21px;
}

.lang-divider {
  width: 1px;
  height: 20px;
  background-color: #d9d9d9;
  border-left: 0.5px solid #cccccc;
}

.header-section {
  margin-top: 108px;
  padding: 0 16px;
  margin-bottom: 20px;
}

.welcome-text {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}

.welcome-emoji {
  font-size: 24px;
  line-height: 32px;
}

.welcome-label {
  font-size: 14px;
  color: #2a2a2a;
  line-height: 24px;
}

.system-title {
  font-size: 24px;
  font-weight: 500;
  color: #000000;
  line-height: 36px;
  margin-left: 40px;
}

.banner-wrapper {
  width: 343px;
  height: 178px;
  margin: 0 auto 20px;
  border-radius: 8px;
  overflow: hidden;
}

.banner-img {
  width: 100%;
  height: 100%;
}

.notice-section {
  padding: 0 16px;
  margin-bottom: 30px;
}

.notice-title {
  font-size: 16px;
  font-weight: bold;
  color: #000000;
  line-height: 22px;
  margin-bottom: 12px;
  display: block;
}

.notice-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notice-text {
  font-size: 12px;
  line-height: 20px;
  color: #000000;
  text-align: justify;
  display: block;
}

.notice-highlight {
  color: #48b1eb;
}

.notice-text-en {
  font-size: 12px;
  line-height: 20px;
  color: #000000;
  text-align: justify;
  display: block;
}

.agreement-section {
  display: flex;
  align-items: center;
  padding: 0 16px;
  margin-bottom: 20px;
  gap: 8px;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox {
  width: 14px;
  height: 14px;
  border: 2px solid #48b1eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
}

.checkbox.checked {
  background-color: #48b1eb;
}

.check-icon {
  color: #ffffff;
  font-size: 10px;
  font-weight: bold;
}

.agreement-text {
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 14px;
  line-height: 20px;
  color: #364153;
}

.agreement-label {
  color: #364153;
}

.agreement-link {
  color: #48b1eb;
  text-decoration: underline;
}

.button-section {
  padding: 0 24px;
  margin-bottom: 22px;
}

.primary-button {
  width: 100%;
  height: 56px;
  background: linear-gradient(135deg, #48b1eb 0%, #48b1eb 100%);
  border-radius: 9999px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.primary-button.disabled {
  opacity: 0.5;
}

.button-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.button-text-cn {
  font-size: 14px;
  color: #ffffff;
  line-height: 24px;
  font-weight: 400;
}

.button-text-en {
  font-size: 12px;
  color: #ffffff;
  line-height: 20px;
  opacity: 0.9;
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


