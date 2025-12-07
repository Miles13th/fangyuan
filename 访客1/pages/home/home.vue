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
      <image class="nav-back-icon" src="/static/icons/back.png" mode="aspectFit" @click="handleBack"></image>
      <text class="nav-title">访客</text>
      <view class="nav-lang-switch">
        <view class="lang-btn">
          <image class="lang-icon" src="/static/icons/more.png" mode="aspectFit"></image>
        </view>
        <view class="lang-divider"></view>
        <view class="lang-btn">
          <image class="lang-icon" src="/static/icons/language.png" mode="aspectFit"></image>
        </view>
      </view>
    </view>
    
    <!-- Banner图片 -->
    <view class="banner-wrapper">
      <image class="banner-img" :src="bannerImage" mode="aspectFill"></image>
    </view>
    
    <!-- 功能卡片区域 -->
    <view class="content-section">
      <!-- 凭证管理 -->
      <view class="card credential-card">
        <text class="card-title">凭证管理</text>
        <view class="card-items">
          <view class="card-item" @click="navigateToApply">
            <image class="card-icon" :src="appointmentIcon" mode="aspectFit"></image>
            <text class="card-label">访客预约</text>
          </view>
          <view class="card-item" @click="navigateToCredential">
            <image class="card-icon" :src="credentialIcon" mode="aspectFit"></image>
            <text class="card-label">访客凭证</text>
          </view>
          <view class="card-item" @click="navigateToNFCCredential">
            <image class="card-icon" :src="nfcCredentialIcon" mode="aspectFit"></image>
            <text class="card-label">NFC凭证</text>
          </view>
        </view>
      </view>
      
      <!-- 记录管理 -->
      <view class="card record-card">
        <text class="card-title">记录管理</text>
        <view class="card-items">
          <view class="card-item" @click="navigateToRecord">
            <image class="card-icon" :src="recordIcon" mode="aspectFit"></image>
            <text class="card-label">访客记录</text>
          </view>
          <view class="card-item" @click="navigateToNFCRecord">
            <image class="card-icon" :src="nfcRecordIcon" mode="aspectFit"></image>
            <text class="card-label">NFC记录</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 底部指示条 -->
    <view class="bottom-indicator">
      <view class="indicator-bar"></view>
    </view>
  </view>
</template>

<script setup>
const bannerImage = '/static/images/home-banner.jpg'
const appointmentIcon = '/static/icons/appointment.png'
const credentialIcon = '/static/icons/credential.png'
const nfcCredentialIcon = '/static/icons/nfc-credential.png'
const recordIcon = '/static/icons/record.png'
const nfcRecordIcon = '/static/icons/nfc-record.png'

const handleBack = () => {
  uni.navigateBack()
}

const navigateToApply = () => {
  uni.navigateTo({
    url: '/pages/apply/apply'
  })
}

const navigateToCredential = () => {
  uni.navigateTo({
    url: '/pages/credential/credential'
  })
}

const navigateToNFCCredential = () => {
  uni.navigateTo({
    url: '/pages/nfc-credential/nfc-credential'
  })
}

const navigateToRecord = () => {
  uni.navigateTo({
    url: '/pages/record/record'
  })
}

const navigateToNFCRecord = () => {
  uni.navigateTo({
    url: '/pages/nfc-record/nfc-record'
  })
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;
  position: relative;
  padding-bottom: 34px;
}

.status-bar {
  height: 44px;
  background-color: #eeeeee;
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

.nav-back-icon {
  width: 22px;
  height: 22px;
}

.nav-title {
  font-size: 16px;
  font-weight: 400;
  color: #000000;
  line-height: 24px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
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

.banner-wrapper {
  width: 100%;
  height: 370px;
  margin-top: 89px;
  overflow: hidden;
}

.banner-img {
  width: 100%;
  height: 100%;
}

.content-section {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: -60px;
  position: relative;
  z-index: 1;
}

.card {
  background-color: #ffffff;
  border-radius: 15px;
  padding: 14px;
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #000000;
  line-height: 24px;
  margin-bottom: 12px;
  display: block;
}

.card-items {
  display: flex;
  justify-content: flex-start;
  gap: 60px;
  padding-top: 16px;
}

.card-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.card-icon {
  width: 35px;
  height: 35px;
}

.card-label {
  font-size: 12px;
  color: #000000;
  line-height: 24px;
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


