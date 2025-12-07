<template>
    <view class="container">
        <view class="form-card">
            <view class="form-title">访客预约</view>
            
            <!-- 访客主体信息 -->
            <view class="section-title">访客信息</view>
            
            <view class="form-item" :class="{ error: errors.name }">
                <text class="label required">访客姓名</text>
                <input 
                    class="input" 
                    v-model="form.name" 
                    placeholder="请输入中英文姓名，与身份证件一致"
                    @input="validateName"
                    maxlength="50"
                />
                <text class="error-text" v-if="errors.name">{{ errors.name }}</text>
            </view>
            
            <view class="form-item" :class="{ error: errors.phone }">
                <text class="label required">联系方式</text>
                <input 
                    class="input" 
                    v-model="form.phone" 
                    type="number"
                    placeholder="请输入11位手机号"
                    @input="validatePhone"
                    maxlength="11"
                />
                <text class="error-text" v-if="errors.phone">{{ errors.phone }}</text>
            </view>
            
            <view class="form-item" :class="{ error: errors.company }">
                <text class="label required">拜访对象</text>
                <view class="search-box">
                    <input 
                        class="input search-input" 
                        v-model="form.company" 
                        placeholder="搜索企业/部门关键词"
                        @input="searchCompany"
                    />
                    <view class="search-results" v-if="companyList.length > 0">
                        <view 
                            class="search-item" 
                            v-for="(item, index) in companyList" 
                            :key="index"
                            @click="selectCompany(item)"
                        >
                            {{ item.name }}
                        </view>
                    </view>
                </view>
                <text class="error-text" v-if="errors.company">{{ errors.company }}</text>
            </view>
            
            <view class="form-item" :class="{ error: errors.reason }">
                <text class="label required">来访事由</text>
                <picker 
                    mode="selector" 
                    :range="reasonOptions" 
                    :value="reasonIndex"
                    @change="onReasonChange"
                >
                    <view class="picker">{{ form.reason || '请选择来访事由' }}</view>
                </picker>
                <text class="error-text" v-if="errors.reason">{{ errors.reason }}</text>
            </view>
            
            <!-- 随行人员 -->
            <view class="section-title">随行人员（最多3名）</view>
            
            <view 
                class="companion-item" 
                v-for="(companion, index) in companions" 
                :key="index"
                v-show="index === 0 || (index > 0 && companions[index - 1].name && companions[index - 1].phone)"
            >
                <view class="companion-header">
                    <text class="companion-label">随行人员{{ index + 1 }}</text>
                </view>
                <view class="form-item" :class="{ error: errors[`companion${index}Name`] }">
                    <text class="label">姓名</text>
                    <input 
                        class="input" 
                        v-model="companion.name" 
                        placeholder="请输入姓名"
                        maxlength="50"
                    />
                </view>
                <view class="form-item" :class="{ error: errors[`companion${index}Phone`] }">
                    <text class="label">联系方式</text>
                    <input 
                        class="input" 
                        v-model="companion.phone" 
                        type="number"
                        placeholder="请输入11位手机号"
                        @input="validateCompanionPhone(index)"
                        maxlength="11"
                    />
                    <text class="error-text" v-if="errors[`companion${index}Phone`]">
                        {{ errors[`companion${index}Phone`] }}
                    </text>
                </view>
            </view>
            
            <!-- 来访时间 -->
            <view class="section-title">来访时间</view>
            
            <view class="form-item" :class="{ error: errors.startTime }">
                <text class="label required">预计进入时间</text>
                <picker 
                    mode="datetime" 
                    :value="form.startTime" 
                    :start="minDateTime"
                    @change="onStartTimeChange"
                >
                    <view class="picker">{{ form.startTime || '请选择预计进入时间' }}</view>
                </picker>
                <text class="error-text" v-if="errors.startTime">{{ errors.startTime }}</text>
            </view>
            
            <view class="form-item" :class="{ error: errors.endTime }">
                <text class="label required">预计离开时间</text>
                <picker 
                    mode="datetime" 
                    :value="form.endTime" 
                    :start="form.startTime || minDateTime"
                    @change="onEndTimeChange"
                >
                    <view class="picker">{{ form.endTime || '请选择预计离开时间' }}</view>
                </picker>
                <text class="error-text" v-if="errors.endTime">{{ errors.endTime }}</text>
            </view>
            
            <!-- 人脸采集（可选） -->
            <view class="section-title">身份凭证（可选）</view>
            <view class="face-upload">
                <view class="face-preview" v-if="form.faceImage">
                    <image :src="form.faceImage" mode="aspectFill" class="face-image" />
                    <view class="face-remove" @click="removeFace">×</view>
                </view>
                <view class="face-upload-btn" v-else @click="uploadFace">
                    <text class="upload-icon">📷</text>
                    <text class="upload-text">上传人脸照片</text>
                </view>
            </view>
            
            <button class="submit-btn" @click="submit">提交申请</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        const now = new Date()
        const minDateTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        
        return {
            minDateTime: minDateTime,
            form: {
                name: '',
                phone: '',
                company: '',
                companyId: '',
                reason: '',
                startTime: '',
                endTime: '',
                faceImage: ''
            },
            reasonOptions: ['商务洽谈', '项目对接', '技术交流', '会议拜访', '其他'],
            reasonIndex: -1,
            companions: [
                { name: '', phone: '' },
                { name: '', phone: '' },
                { name: '', phone: '' }
            ],
            companyList: [],
            errors: {},
            applicationNo: ''
        }
    },
    methods: {
        validateName() {
            if (!this.form.name.trim()) {
                this.errors.name = '请输入访客姓名'
                return false
            }
            // 检查特殊字符
            const specialChars = /[<>\"'&]/
            if (specialChars.test(this.form.name)) {
                this.errors.name = '姓名不能包含特殊字符'
                return false
            }
            delete this.errors.name
            return true
        },
        validatePhone() {
            if (!this.form.phone) {
                this.errors.phone = '请输入手机号'
                return false
            }
            if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
                this.errors.phone = '请输入正确的11位手机号'
                return false
            }
            delete this.errors.phone
            return true
        },
        validateCompanionPhone(index) {
            const companion = this.companions[index]
            if (companion.name && !companion.phone) {
                this.errors[`companion${index}Phone`] = '请输入手机号'
                return false
            }
            if (companion.phone && !/^1[3-9]\d{9}$/.test(companion.phone)) {
                this.errors[`companion${index}Phone`] = '请输入正确的11位手机号'
                return false
            }
            delete this.errors[`companion${index}Phone`]
            return true
        },
        searchCompany() {
            if (!this.form.company.trim()) {
                this.companyList = []
                return
            }
            // TODO: 调用API搜索企业/部门
            this.companyList = [
                { id: '1', name: '小花料技' },
                { id: '2', name: '测试公司' }
            ]
        },
        selectCompany(item) {
            this.form.company = item.name
            this.form.companyId = item.id
            this.companyList = []
            delete this.errors.company
        },
        onReasonChange(e) {
            this.reasonIndex = e.detail.value
            this.form.reason = this.reasonOptions[e.detail.value]
            delete this.errors.reason
        },
        onStartTimeChange(e) {
            this.form.startTime = e.detail.value
            // 如果结束时间早于开始时间，清空结束时间
            if (this.form.endTime && this.form.endTime < this.form.startTime) {
                this.form.endTime = ''
            }
            delete this.errors.startTime
        },
        onEndTimeChange(e) {
            this.form.endTime = e.detail.value
            delete this.errors.endTime
        },
        uploadFace() {
            uni.chooseImage({
                count: 1,
                sizeType: ['compressed'],
                sourceType: ['camera', 'album'],
                success: (res) => {
                    const tempFilePath = res.tempFilePaths[0]
                    // TODO: 上传到服务器并校验质量
                    this.form.faceImage = tempFilePath
                }
            })
        },
        removeFace() {
            this.form.faceImage = ''
        },
        validateForm() {
            this.errors = {}
            let isValid = true
            
            if (!this.validateName()) isValid = false
            if (!this.validatePhone()) isValid = false
            if (!this.form.company) {
                this.errors.company = '请选择拜访对象'
                isValid = false
            }
            if (!this.form.reason) {
                this.errors.reason = '请选择来访事由'
                isValid = false
            }
            if (!this.form.startTime) {
                this.errors.startTime = '请选择预计进入时间'
                isValid = false
            }
            if (!this.form.endTime) {
                this.errors.endTime = '请选择预计离开时间'
                isValid = false
            }
            if (this.form.endTime <= this.form.startTime) {
                this.errors.endTime = '离开时间必须晚于进入时间'
                isValid = false
            }
            
            // 校验随行人员
            this.companions.forEach((companion, index) => {
                if (companion.name && !companion.phone) {
                    this.errors[`companion${index}Phone`] = '请输入手机号'
                    isValid = false
                }
                if (companion.phone && !this.validateCompanionPhone(index)) {
                    isValid = false
                }
            })
            
            return isValid
        },
        generateApplicationNo() {
            const now = new Date()
            const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
            const random = String(Math.floor(Math.random() * 10000000)).padStart(7, '0')
            return `FK${dateStr}${random}`
        },
        submit() {
            if (!this.validateForm()) {
                uni.showToast({
                    title: '请完善必填信息',
                    icon: 'none'
                })
                return
            }
            
            // 生成申请单号
            this.applicationNo = this.generateApplicationNo()
            
            // 确认弹窗
            uni.showModal({
                title: '确认提交',
                content: `申请单号：${this.applicationNo}\n访客姓名：${this.form.name}\n拜访对象：${this.form.company}\n预计时间：${this.form.startTime} - ${this.form.endTime}`,
                success: (res) => {
                    if (res.confirm) {
                        this.doSubmit()
                    }
                }
            })
        },
        doSubmit() {
            uni.showLoading({
                title: '提交中...'
            })
            
            // TODO: 调用API提交申请
            setTimeout(() => {
                uni.hideLoading()
                uni.showModal({
                    title: '提交成功',
                    content: `申请单号：${this.applicationNo}\n已复制到剪贴板`,
                    showCancel: false,
                    success: () => {
                        // 复制单号
                        uni.setClipboardData({
                            data: this.applicationNo
                        })
                        // 跳转到审核进度页面
                        uni.redirectTo({
                            url: `/pages/visitor/progress?no=${this.applicationNo}`
                        })
                    }
                })
            }, 1000)
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 30rpx;
}

.form-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.form-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 40rpx;
    text-align: center;
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin: 40rpx 0 30rpx;
    padding-bottom: 20rpx;
    border-bottom: 2rpx solid #F0F0F0;
}

.form-item {
    margin-bottom: 30rpx;
}

.form-item.error .input,
.form-item.error .picker {
    border: 1rpx solid #FF3B30;
}

.label {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 16rpx;
}

.label.required::before {
    content: '*';
    color: #FF3B30;
    margin-right: 4rpx;
}

.input, .picker {
    width: 100%;
    padding: 24rpx;
    background: #f8f8f8;
    border-radius: 12rpx;
    font-size: 28rpx;
    box-sizing: border-box;
    border: 1rpx solid transparent;
}

.picker {
    color: #333;
}

.error-text {
    display: block;
    font-size: 24rpx;
    color: #FF3B30;
    margin-top: 8rpx;
}

.search-box {
    position: relative;
}

.search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    border: 1rpx solid #E0E0E0;
    border-radius: 12rpx;
    margin-top: 8rpx;
    max-height: 400rpx;
    overflow-y: auto;
    z-index: 10;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.search-item {
    padding: 24rpx;
    font-size: 28rpx;
    color: #333;
    border-bottom: 1rpx solid #F0F0F0;
}

.search-item:last-child {
    border-bottom: none;
}

.search-item:active {
    background: #F5F5F5;
}

.companion-item {
    background: #F8F8F8;
    border-radius: 12rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
}

.companion-header {
    margin-bottom: 20rpx;
}

.companion-label {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
}

.face-upload {
    margin: 30rpx 0;
}

.face-preview {
    position: relative;
    width: 200rpx;
    height: 200rpx;
    border-radius: 12rpx;
    overflow: hidden;
}

.face-image {
    width: 100%;
    height: 100%;
}

.face-remove {
    position: absolute;
    top: 0;
    right: 0;
    width: 40rpx;
    height: 40rpx;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    border-radius: 0 0 0 12rpx;
}

.face-upload-btn {
    width: 200rpx;
    height: 200rpx;
    border: 2rpx dashed #D0D0D0;
    border-radius: 12rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.upload-icon {
    font-size: 60rpx;
    margin-bottom: 10rpx;
}

.upload-text {
    font-size: 24rpx;
    color: #999;
}

.submit-btn {
    width: 100%;
    background: #007AFF;
    color: #fff;
    border-radius: 50rpx;
    padding: 28rpx;
    font-size: 32rpx;
    margin-top: 40rpx;
    border: none;
}

.submit-btn:active {
    opacity: 0.8;
}
</style>
