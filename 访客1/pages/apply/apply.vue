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
          <image class="lang-icon" src="/static/icons/more.png" mode="aspectFit"></image>
        </view>
        <view class="lang-divider"></view>
        <view class="lang-btn">
          <image class="lang-icon" src="/static/icons/language.png" mode="aspectFit"></image>
        </view>
      </view>
    </view>
    
    <!-- 页面标题 -->
    <view class="header-section">
      <text class="page-title">访客申请</text>
      <view class="page-subtitle">
        <text class="subtitle-text">请您认真填写并提交以下信息，如有疑问请阅读</text>
        <text class="subtitle-link" @click="readNotice">《访客须知》</text>
      </view>
    </view>
    
    <!-- 表单区域 -->
    <scroll-view class="form-section" scroll-y>
      <!-- 拜访区域 -->
      <view class="form-item">
        <view class="form-label">
          <text class="required">*</text>
          <text>拜访区域/Tower</text>
        </view>
        <view class="form-select" @click="selectTower">
          <text class="select-text" :class="{ placeholder: !formData.tower }">
            {{ formData.tower || '选择 (必填Required)' }}
          </text>
          <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>
      
      <!-- 拜访公司 -->
      <view class="form-item">
        <view class="form-label">
          <text class="required">*</text>
          <text>拜访公司/Company</text>
        </view>
        <view class="form-select" @click="selectCompany">
          <text class="select-text" :class="{ placeholder: !formData.company }">
            {{ formData.company || '选择 (必填Required)' }}
          </text>
          <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>
      
      <!-- 访客姓名 -->
      <view class="form-item">
        <view class="form-label">
          <text class="required">*</text>
          <text>访客姓名/Name</text>
        </view>
        <input 
          class="form-input" 
          v-model="formData.name"
          placeholder="请输入您的姓名 (必填 Required)"
          placeholder-style="color: #999999"
        />
      </view>
      
      <!-- 手机号 -->
      <view class="form-item">
        <view class="form-label">
          <text class="required">*</text>
          <text>手机号/Mobile</text>
        </view>
        <view class="phone-input-wrapper">
          <input 
            class="phone-input" 
            v-model="formData.phone"
            type="number"
            placeholder="请输入您的手机号"
            placeholder-style="color: #999999"
          />
          <button class="get-phone-btn" @click="getPhoneNumber">获取手机号</button>
        </view>
      </view>
      
      <!-- 到访时间 -->
      <view class="form-item">
        <view class="form-label">
          <text class="required">*</text>
          <text>到访时间/Date</text>
        </view>
        <view class="form-select" @click="selectDate">
          <text class="select-text" :class="{ placeholder: !formData.visitDate }">
            {{ formData.visitDate || '选择日期' }}
          </text>
          <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>
      
      <!-- 上传面容 -->
      <view class="form-item photo-item">
        <view class="form-label">
          <text>上传面容/Face Photo</text>
          <text class="optional">(选填)</text>
        </view>
        <view class="photo-desc">
          <text>上传照片后可享受人脸识别快速通行服务，照片将严格保密</text>
        </view>
        <view class="photo-upload" @click="uploadPhoto">
          <view class="upload-icon-wrapper">
            <image class="upload-icon" src="/static/icons/camera.png" mode="aspectFit"></image>
          </view>
          <text class="upload-text">点击上传照片</text>
          <text class="upload-tip">建议上传正面免冠照片</text>
        </view>
      </view>
    </scroll-view>
    
    <!-- 底部按钮 -->
    <view class="footer-section">
      <button class="primary-button" @click="handleNext">下一步</button>
    </view>
    
    <!-- 底部指示条 -->
    <view class="bottom-indicator">
      <view class="indicator-bar"></view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  tower: '',
  company: '',
  name: '',
  phone: '',
  visitDate: '',
  photo: ''
})

const handleBack = () => {
  uni.navigateBack()
}

const readNotice = () => {
  uni.showToast({
    title: '打开访客须知',
    icon: 'none'
  })
}

const selectTower = () => {
  // 选择拜访区域
  uni.showActionSheet({
    itemList: ['Tower A', 'Tower B', 'Tower C'],
    success: (res) => {
      formData.value.tower = ['Tower A', 'Tower B', 'Tower C'][res.tapIndex]
    }
  })
}

const selectCompany = () => {
  // 选择拜访公司
  uni.showActionSheet({
    itemList: ['信息中心', '技术部', '市场部'],
    success: (res) => {
      formData.value.company = ['信息中心', '技术部', '市场部'][res.tapIndex]
    }
  })
}

const getPhoneNumber = () => {
  // 获取微信授权手机号
  uni.getPhoneNumber({
    success: (res) => {
      console.log('获取手机号成功', res)
      // 这里需要调用后端接口解密手机号
    },
    fail: (err) => {
      console.log('获取手机号失败', err)
    }
  })
}

const selectDate = () => {
  // 选择日期
  const currentDate = new Date().toISOString().split('T')[0]
  uni.showDatePicker({
    current: currentDate,
    success: (res) => {
      formData.value.visitDate = res.date
    }
  })
}

const uploadPhoto = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['camera', 'album'],
    success: (res) => {
      formData.value.photo = res.tempFilePaths[0]
      // 这里可以上传到服务器
    }
  })
}

const handleNext = () => {
  // 表单验证
  if (!formData.value.tower) {
    uni.showToast({ title: '请选择拜访区域', icon: 'none' })
    return
  }
  if (!formData.value.company) {
    uni.showToast({ title: '请选择拜访公司', icon: 'none' })
    return
  }
  if (!formData.value.name) {
    uni.showToast({ title: '请输入访客姓名', icon: 'none' })
    return
  }
  if (!formData.value.phone) {
    uni.showToast({ title: '请输入手机号', icon: 'none' })
    return
  }
  if (!formData.value.visitDate) {
    uni.showToast({ title: '请选择到访时间', icon: 'none' })
    return
  }
  
  // 保存表单数据并跳转
  uni.setStorageSync('applyFormData', formData.value)
  uni.navigateTo({
    url: '/pages/register/register'
  })
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  background-color: #ffffff;
  position: relative;
  padding-bottom: 120px;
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
  margin-top: 98px;
  padding: 0 24px;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 500;
  color: #000000;
  line-height: 32px;
  margin-bottom: 8px;
  display: block;
}

.page-subtitle {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  font-size: 14px;
  color: #666666;
  line-height: 20px;
}

.subtitle-link {
  color: #48b1eb;
  margin-left: 4px;
}

.form-section {
  padding: 0 24px;
  max-height: calc(100vh - 300px);
}

.form-item {
  margin-bottom: 24px;
}

.form-label {
  font-size: 14px;
  color: #000000;
  line-height: 20px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
}

.required {
  color: #ff0000;
  margin-right: 4px;
}

.optional {
  color: #999999;
  margin-left: 4px;
  font-size: 12px;
}

.form-select {
  height: 49px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background-color: #ffffff;
}

.select-text {
  font-size: 14px;
  color: #000000;
  flex: 1;
}

.select-text.placeholder {
  color: #999999;
}

.select-arrow {
  width: 20px;
  height: 20px;
}

.form-input {
  height: 49px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 0 16px;
  font-size: 14px;
  background-color: #ffffff;
}

.phone-input-wrapper {
  display: flex;
  gap: 8px;
}

.phone-input {
  flex: 1;
  height: 49px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 0 16px;
  font-size: 14px;
  background-color: #ffffff;
}

.get-phone-btn {
  width: 116px;
  height: 49px;
  background-color: #48b1eb;
  color: #ffffff;
  border-radius: 8px;
  font-size: 14px;
  border: none;
  line-height: 49px;
  padding: 0;
}

.photo-item {
  margin-top: 32px;
}

.photo-desc {
  font-size: 12px;
  color: #666666;
  line-height: 16px;
  margin-bottom: 12px;
}

.photo-upload {
  border: 1px dashed #cccccc;
  border-radius: 8px;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background-color: #fafafa;
}

.upload-icon-wrapper {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  width: 32px;
  height: 32px;
}

.upload-text {
  font-size: 14px;
  color: #666666;
}

.upload-tip {
  font-size: 12px;
  color: #999999;
}

.footer-section {
  position: fixed;
  bottom: 34px;
  left: 0;
  right: 0;
  padding: 17px 24px;
  background-color: #ffffff;
  border-top: 1px solid #eeeeee;
}

.primary-button {
  width: 100%;
  height: 56px;
  background: linear-gradient(135deg, #48b1eb 0%, #48b1eb 100%);
  border-radius: 9999px;
  border: none;
  color: #ffffff;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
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


