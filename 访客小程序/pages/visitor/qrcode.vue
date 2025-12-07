<template>
    <view class="container">
        <view class="qr-container">
            <view class="qr-title">访客二维码</view>
            <view class="qr-code-box">
                <canvas 
                    canvas-id="qrcode" 
                    class="qrcode-canvas"
                    v-if="showCanvas"
                ></canvas>
                <image 
                    v-else-if="qrCodeUrl"
                    :src="qrCodeUrl" 
                    mode="aspectFit"
                    class="qr-image"
                />
                <view v-else class="qr-placeholder">
                    <text>点击生成二维码</text>
                </view>
            </view>
            <view class="qr-info">
                <text class="info-text">有效期至: {{ expireTime }}</text>
            </view>
        </view>
        
        <view class="action-buttons">
            <button class="btn btn-generate" @click="generateQR" v-if="!qrCodeUrl">
                生成二维码
            </button>
            <button class="btn btn-save" @click="saveQR" v-else>
                保存二维码
            </button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            qrCodeUrl: '',
            showCanvas: false,
            expireTime: '2025/11/12 16:00'
        }
    },
    methods: {
        generateQR() {
            uni.showLoading({
                title: '生成中...'
            })
            // TODO: 调用API生成二维码
            setTimeout(() => {
                this.qrCodeUrl = '/static/qrcode-placeholder.png'
                uni.hideLoading()
                uni.showToast({
                    title: '生成成功',
                    icon: 'success'
                })
            }, 1000)
        },
        saveQR() {
            // TODO: 保存二维码到相册
            uni.showToast({
                title: '已保存到相册',
                icon: 'success'
            })
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 40rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.qr-container {
    background: #fff;
    border-radius: 20rpx;
    padding: 60rpx 40rpx;
    width: 100%;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.qr-title {
    text-align: center;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 40rpx;
}

.qr-code-box {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 40rpx 0;
}

.qrcode-canvas, .qr-image {
    width: 500rpx;
    height: 500rpx;
}

.qr-placeholder {
    width: 500rpx;
    height: 500rpx;
    background: #F5F5F5;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 28rpx;
}

.qr-info {
    text-align: center;
    margin-top: 40rpx;
}

.info-text {
    font-size: 28rpx;
    color: #666;
}

.action-buttons {
    width: 100%;
    margin-top: 60rpx;
}

.btn {
    width: 100%;
    padding: 28rpx;
    border-radius: 12rpx;
    font-size: 32rpx;
    border: none;
}

.btn-generate {
    background: #007AFF;
    color: #fff;
}

.btn-save {
    background: #F0F0F0;
    color: #333;
}
</style>




