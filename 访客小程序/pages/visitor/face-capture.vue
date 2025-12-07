<template>
    <view class="container">
        <!-- 指引页面 -->
        <view class="guide-section" v-if="step === 'guide'">
            <view class="guide-title">人脸采集指引</view>
            <view class="guide-content">
                <view class="guide-item">
                    <text class="guide-icon">📷</text>
                    <text class="guide-text">正面拍摄，确保面部清晰</text>
                </view>
                <view class="guide-item">
                    <text class="guide-icon">👓</text>
                    <text class="guide-text">无遮挡，请摘下口罩、墨镜</text>
                </view>
                <view class="guide-item">
                    <text class="guide-icon">💡</text>
                    <text class="guide-text">光线充足，避免逆光</text>
                </view>
            </view>
            <view class="countdown" v-if="countdown > 0">
                <text class="countdown-text">{{ countdown }}秒后进入采集</text>
            </view>
            <button class="guide-btn" @click="startCapture" :disabled="countdown > 0">
                {{ countdown > 0 ? `阅读中(${countdown}s)` : '开始采集' }}
            </button>
        </view>
        
        <!-- 采集页面 -->
        <view class="capture-section" v-if="step === 'capture'">
            <view class="capture-preview" v-if="capturedImage">
                <image :src="capturedImage" mode="aspectFill" class="preview-image" />
                <view class="preview-actions">
                    <button class="action-btn retake" @click="retake">重拍</button>
                    <button class="action-btn confirm" @click="confirmCapture">确认</button>
                </view>
            </view>
            <view class="capture-camera" v-else>
                <camera 
                    device-position="front"
                    flash="off"
                    class="camera-view"
                    @error="cameraError"
                >
                </camera>
                <view class="capture-overlay">
                    <view class="face-frame"></view>
                    <text class="capture-tip">请将面部对准框内</text>
                </view>
                <view class="capture-actions">
                    <button class="capture-btn album" @click="chooseFromAlbum">从相册选择</button>
                    <button class="capture-btn capture" @click="takePhoto">拍照</button>
                </view>
            </view>
        </view>
        
        <!-- 校验页面 -->
        <view class="validate-section" v-if="step === 'validate'">
            <view class="validate-loading" v-if="validating">
                <text class="loading-text">正在校验人脸质量...</text>
            </view>
            <view class="validate-result" v-else>
                <view class="result-icon" :class="validateResult.pass ? 'success' : 'failed'">
                    {{ validateResult.pass ? '✓' : '✗' }}
                </view>
                <text class="result-title">{{ validateResult.pass ? '采集成功' : '采集失败' }}</text>
                <text class="result-desc">{{ validateResult.message }}</text>
                <button class="result-btn" @click="handleResult">
                    {{ validateResult.pass ? '完成' : '重新采集' }}
                </button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            step: 'guide', // guide, capture, validate
            countdown: 5,
            capturedImage: '',
            validating: false,
            validateResult: {
                pass: false,
                message: '',
                score: 0
            }
        }
    },
    onLoad() {
        this.startCountdown()
    },
    methods: {
        startCountdown() {
            const timer = setInterval(() => {
                this.countdown--
                if (this.countdown <= 0) {
                    clearInterval(timer)
                }
            }, 1000)
        },
        startCapture() {
            if (this.countdown > 0) return
            this.step = 'capture'
        },
        takePhoto() {
            const ctx = uni.createCameraContext()
            ctx.takePhoto({
                quality: 'high',
                success: (res) => {
                    this.capturedImage = res.tempImagePath
                }
            })
        },
        chooseFromAlbum() {
            uni.chooseImage({
                count: 1,
                sizeType: ['compressed'],
                sourceType: ['album'],
                success: (res) => {
                    this.capturedImage = res.tempFilePaths[0]
                }
            })
        },
        retake() {
            this.capturedImage = ''
        },
        confirmCapture() {
            this.step = 'validate'
            this.validating = true
            
            // TODO: 调用海康人脸评分接口
            setTimeout(() => {
                this.validating = false
                // 模拟校验结果
                const score = Math.floor(Math.random() * 100)
                if (score >= 60) {
                    this.validateResult = {
                        pass: true,
                        message: `人脸质量评分：${score}分，符合要求`,
                        score: score
                    }
                } else {
                    this.validateResult = {
                        pass: false,
                        message: `人脸质量评分：${score}分，低于60分，请重新采集`,
                        score: score
                    }
                }
            }, 2000)
        },
        handleResult() {
            if (this.validateResult.pass) {
                // 返回上一页并传递图片
                const pages = getCurrentPages()
                const prevPage = pages[pages.length - 2]
                if (prevPage && prevPage.setFaceImage) {
                    prevPage.setFaceImage(this.capturedImage)
                }
                uni.navigateBack()
            } else {
                this.step = 'capture'
                this.capturedImage = ''
                this.validateResult = {
                    pass: false,
                    message: '',
                    score: 0
                }
            }
        },
        cameraError(e) {
            console.error('相机错误:', e)
            uni.showToast({
                title: '相机启动失败',
                icon: 'none'
            })
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
}

.guide-section {
    padding: 60rpx 40rpx;
    background: #fff;
    min-height: 100vh;
}

.guide-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 60rpx;
}

.guide-content {
    margin-bottom: 60rpx;
}

.guide-item {
    display: flex;
    align-items: center;
    padding: 30rpx;
    background: #F8F8F8;
    border-radius: 16rpx;
    margin-bottom: 20rpx;
}

.guide-icon {
    font-size: 48rpx;
    margin-right: 24rpx;
}

.guide-text {
    font-size: 28rpx;
    color: #333;
}

.countdown {
    text-align: center;
    margin-bottom: 40rpx;
}

.countdown-text {
    font-size: 28rpx;
    color: #999;
}

.guide-btn {
    width: 100%;
    background: #007AFF;
    color: #fff;
    border-radius: 50rpx;
    padding: 28rpx;
    font-size: 32rpx;
    border: none;
}

.guide-btn:disabled {
    background: #CCCCCC;
}

.capture-section {
    min-height: 100vh;
    background: #000;
}

.camera-view {
    width: 100%;
    height: 100vh;
}

.capture-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.face-frame {
    width: 400rpx;
    height: 500rpx;
    border: 4rpx solid #007AFF;
    border-radius: 12rpx;
    background: transparent;
}

.capture-tip {
    margin-top: 40rpx;
    color: #fff;
    font-size: 28rpx;
    background: rgba(0, 0, 0, 0.6);
    padding: 16rpx 32rpx;
    border-radius: 8rpx;
}

.capture-actions {
    position: absolute;
    bottom: 60rpx;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-around;
    padding: 0 40rpx;
}

.capture-btn {
    padding: 24rpx 60rpx;
    border-radius: 50rpx;
    font-size: 28rpx;
    border: none;
}

.capture-btn.album {
    background: rgba(255, 255, 255, 0.3);
    color: #fff;
}

.capture-btn.capture {
    background: #007AFF;
    color: #fff;
}

.capture-preview {
    min-height: 100vh;
    background: #000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40rpx;
}

.preview-image {
    width: 500rpx;
    height: 600rpx;
    border-radius: 12rpx;
    margin-bottom: 60rpx;
}

.preview-actions {
    display: flex;
    gap: 40rpx;
}

.action-btn {
    padding: 24rpx 60rpx;
    border-radius: 50rpx;
    font-size: 28rpx;
    border: none;
}

.action-btn.retake {
    background: rgba(255, 255, 255, 0.3);
    color: #fff;
}

.action-btn.confirm {
    background: #007AFF;
    color: #fff;
}

.validate-section {
    min-height: 100vh;
    background: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60rpx 40rpx;
}

.validate-loading {
    text-align: center;
}

.loading-text {
    font-size: 28rpx;
    color: #666;
}

.validate-result {
    text-align: center;
}

.result-icon {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 72rpx;
    margin: 0 auto 40rpx;
}

.result-icon.success {
    background: #D4EDDA;
    color: #34C759;
}

.result-icon.failed {
    background: #F8D7DA;
    color: #FF3B30;
}

.result-title {
    display: block;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.result-desc {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 60rpx;
    line-height: 1.6;
}

.result-btn {
    width: 100%;
    max-width: 400rpx;
    background: #007AFF;
    color: #fff;
    border-radius: 50rpx;
    padding: 28rpx;
    font-size: 32rpx;
    border: none;
}
</style>




