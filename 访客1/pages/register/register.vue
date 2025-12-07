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
      <text class="page-title">访客信息登记</text>
      <text class="page-subtitle">Visitor Information Registration</text>
    </view>
    
    <!-- 表单区域 -->
    <scroll-view class="form-section" scroll-y>
      <!-- 基本信息 -->
      <view class="form-group">
        <text class="group-title">基本信息</text>
        
        <!-- 姓名 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>姓名</text>
            <text class="label-en">Name</text>
          </view>
          <input 
            class="form-input" 
            v-model="formData.name"
            placeholder="请输入姓名"
            placeholder-style="color: #999999"
          />
        </view>
        
        <!-- 联系方式 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>联系方式</text>
            <text class="label-en">Mobile Number</text>
          </view>
          <input 
            class="form-input" 
            v-model="formData.phone"
            type="number"
            placeholder="请输入联系方式"
            placeholder-style="color: #999999"
          />
        </view>
        
        <!-- 随行人员 -->
        <view class="form-item">
          <view class="form-label">
            <text>随行人员</text>
            <text class="label-en">Entourage Name</text>
          </view>
          <view class="entourage-wrapper">
            <input 
              class="form-input entourage-input" 
              v-model="entourageName"
              placeholder="请输入姓名"
              placeholder-style="color: #999999"
            />
            <image class="plus-icon" src="/static/icons/plus.png" mode="aspectFit" @click="addEntourage"></image>
            <image class="minus-icon" src="/static/icons/minus.png" mode="aspectFit" @click="removeEntourage"></image>
          </view>
        </view>
      </view>
      
      <!-- 拜访信息 -->
      <view class="form-group">
        <text class="group-title">拜访信息</text>
        
        <!-- 到访开始时间 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>到访开始时间</text>
            <text class="label-en">Visit Date</text>
          </view>
          <view class="form-select" @click="selectStartDate">
            <text class="select-text" :class="{ placeholder: !formData.startDate }">
              {{ formData.startDate || '请选择开始时间' }}
            </text>
            <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
          </view>
        </view>
        
        <!-- 到访结束时间 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>到访结束时间</text>
            <text class="label-en">End Date</text>
          </view>
          <view class="form-select" @click="selectEndDate">
            <text class="select-text" :class="{ placeholder: !formData.endDate }">
              {{ formData.endDate || '请选择结束时间' }}
            </text>
            <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
          </view>
        </view>
        
        <!-- 拜访企业 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>拜访企业</text>
            <text class="label-en">Company</text>
          </view>
          <view class="form-select" @click="selectCompany">
            <text class="select-text" :class="{ placeholder: !formData.company }">
              {{ formData.company || '请选择拜访企业' }}
            </text>
            <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
          </view>
        </view>
        
        <!-- 访问姓名 -->
        <view class="form-item">
          <view class="form-label">
            <text>访问姓名</text>
            <text class="label-en">Visitor Name</text>
          </view>
          <input 
            class="form-input" 
            v-model="formData.visitorName"
            placeholder="请输入被访问人姓名"
            placeholder-style="color: #999999"
          />
        </view>
        
        <!-- 访问事由 -->
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>访问事由</text>
            <text class="label-en">Reason for visitor</text>
          </view>
          <view class="form-select" @click="selectReason">
            <text class="select-text" :class="{ placeholder: !formData.reason }">
              {{ formData.reason || '请选择访问是由' }}
            </text>
            <image class="select-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
          </view>
        </view>
      </view>
      
      <!-- 面容识别 -->
      <view class="form-group">
        <view class="face-recognition-header">
          <view class="face-title-wrapper">
            <text class="group-title">面容识别</text>
            <text class="face-subtitle">Face Recognition (选填)</text>
          </view>
          <image class="face-info-icon" src="/static/icons/info.png" mode="aspectFit"></image>
        </view>
        <text class="face-desc">
          上传面容照片后，可享受人脸识别快速通行服务。我们承诺严格保护您的隐私信息。
        </text>
        <view class="photo-upload" @click="uploadFacePhoto">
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
      <button class="primary-button" @click="handleSubmit">
        <text class="button-text-cn">下一步</text>
        <text class="button-text-en">Next</text>
      </button>
    </view>
    
    <!-- 底部指示条 -->
    <view class="bottom-indicator">
      <view class="indicator-bar"></view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const formData = ref({
  name: '',
  phone: '',
  startDate: '',
  endDate: '',
  company: '',
  visitorName: '',
  reason: '',
  facePhoto: ''
})

const entourageName = ref('')
const entourageList = ref([])

onMounted(() => {
  // 从上一页获取表单数据
  const applyData = uni.getStorageSync('applyFormData')
  if (applyData) {
    formData.value = { ...formData.value, ...applyData }
  }
})

const handleBack = () => {
  uni.navigateBack()
}

const addEntourage = () => {
  if (entourageName.value.trim()) {
    entourageList.value.push(entourageName.value)
    entourageName.value = ''
  }
}

const removeEntourage = () => {
  if (entourageList.value.length > 0) {
    entourageList.value.pop()
  }
}

const selectStartDate = () => {
  const currentDate = new Date().toISOString().split('T')[0]
  // 这里使用日期选择器
  uni.showToast({ title: '选择开始时间', icon: 'none' })
}

const selectEndDate = () => {
  uni.showToast({ title: '选择结束时间', icon: 'none' })
}

const selectCompany = () => {
  uni.showActionSheet({
    itemList: ['信息中心', '技术部', '市场部'],
    success: (res) => {
      formData.value.company = ['信息中心', '技术部', '市场部'][res.tapIndex]
    }
  })
}

const selectReason = () => {
  uni.showActionSheet({
    itemList: ['商务洽谈', '技术交流', '参观访问', '其他'],
    success: (res) => {
      formData.value.reason = ['商务洽谈', '技术交流', '参观访问', '其他'][res.tapIndex]
    }
  })
}

const uploadFacePhoto = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['camera', 'album'],
    success: (res) => {
      formData.value.facePhoto = res.tempFilePaths[0]
    }
  })
}

const handleSubmit = () => {
  // 表单验证
  if (!formData.value.name) {
    uni.showToast({ title: '请输入姓名', icon: 'none' })
    return
  }
  if (!formData.value.phone) {
    uni.showToast({ title: '请输入联系方式', icon: 'none' })
    return
  }
  if (!formData.value.startDate) {
    uni.showToast({ title: '请选择开始时间', icon: 'none' })
    return
  }
  if (!formData.value.endDate) {
    uni.showToast({ title: '请选择结束时间', icon: 'none' })
    return
  }
  if (!formData.value.company) {
    uni.showToast({ title: '请选择拜访企业', icon: 'none' })
    return
  }
  if (!formData.value.reason) {
    uni.showToast({ title: '请选择访问事由', icon: 'none' })
    return
  }
  
  // 提交数据
  uni.showLoading({ title: '提交中...' })
  
  // 模拟提交
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '提交成功',
      icon: 'success'
    })
    
    // 跳转到凭证页面
    setTimeout(() => {
      uni.redirectTo({
        url: '/pages/credential/credential'
      })
    }, 1500)
  }, 1000)
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;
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
  margin-top: 89px;
  padding: 24px;
  margin-bottom: 0;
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
  font-size: 14px;
  color: #666666;
  line-height: 20px;
  display: block;
}

.form-section {
  padding: 0 24px;
  max-height: calc(100vh - 300px);
}

.form-group {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
}

.group-title {
  font-size: 16px;
  font-weight: 500;
  color: #000000;
  line-height: 24px;
  margin-bottom: 24px;
  display: block;
}

.form-item {
  margin-bottom: 24px;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-label {
  font-size: 14px;
  color: #000000;
  line-height: 20px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.required {
  color: #ff0000;
}

.label-en {
  font-size: 12px;
  color: #666666;
  margin-left: 4px;
}

.form-input {
  width: 100%;
  height: 48px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 0 16px;
  font-size: 14px;
  background-color: #ffffff;
}

.form-select {
  height: 48px;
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

.entourage-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.entourage-input {
  flex: 1;
}

.plus-icon,
.minus-icon {
  width: 20px;
  height: 20px;
}

.face-recognition-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.face-title-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.face-subtitle {
  font-size: 12px;
  color: #999999;
}

.face-info-icon {
  width: 24px;
  height: 24px;
}

.face-desc {
  font-size: 12px;
  color: #666666;
  line-height: 20px;
  margin-bottom: 12px;
  display: block;
}

.photo-upload {
  border: 2px dashed #d1d5dc;
  border-radius: 8px;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background-color: #fafafa;
}

.upload-icon-wrapper {
  width: 56px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  width: 28px;
  height: 28px;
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.button-text-cn {
  font-size: 14px;
  color: #ffffff;
  line-height: 24px;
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


