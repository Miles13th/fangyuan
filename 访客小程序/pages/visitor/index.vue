<template>
    <view class="container">
        <view class="header-banner">
            <text class="welcome-text">欢迎使用访客管理系统</text>
        </view>
        
        <view class="function-grid">
            <view class="function-item" @click="navigateTo('/pages/visitor/certificate')">
                <view class="function-icon">📋</view>
                <text class="function-text">访客凭证</text>
            </view>
            <view class="function-item" @click="navigateTo('/pages/visitor/nfc')">
                <view class="function-icon">📱</view>
                <text class="function-text">NFC凭证</text>
            </view>
            <view class="function-item" @click="navigateTo('/pages/visitor/records')">
                <view class="function-icon">📝</view>
                <text class="function-text">访客记录</text>
            </view>
            <view class="function-item" @click="navigateTo('/pages/visitor/nfc-records')">
                <view class="function-icon">🔍</view>
                <text class="function-text">NFC记录</text>
            </view>
            <view class="function-item" @click="navigateTo('/pages/visitor/notify')">
                <view class="function-icon">🔔</view>
                <text class="function-text">消息通知</text>
                <view class="badge" v-if="unreadCount > 0">{{ unreadCount }}</view>
            </view>
        </view>
        
        <view class="quick-access">
            <view class="quick-title">快捷入口</view>
            <view class="quick-item" @click="navigateTo('/pages/visitor/qrcode')">
                <text class="quick-text">生成二维码</text>
                <text class="quick-arrow">></text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            unreadCount: 0
        }
    },
    onLoad() {
        this.checkFirstTime()
        this.loadUnreadCount()
    },
    methods: {
        checkFirstTime() {
            // 判断用户手机号是否首次进入访客管理
            const isFirstTime = uni.getStorageSync('isFirstTimeVisitor')
            if (!isFirstTime) {
                // 首次进入，可以显示引导
                uni.setStorageSync('isFirstTimeVisitor', true)
            }
        },
        loadUnreadCount() {
            // TODO: 从API获取未读消息数
            this.unreadCount = 2
        },
        navigateTo(url) {
            uni.navigateTo({
                url: url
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

.header-banner {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 60rpx 30rpx;
    text-align: center;
}

.welcome-text {
    color: #fff;
    font-size: 36rpx;
    font-weight: bold;
}

.function-grid {
    display: flex;
    flex-wrap: wrap;
    padding: 30rpx 20rpx;
    background: #fff;
    margin: 20rpx;
    border-radius: 16rpx;
}

.function-item {
    position: relative;
    width: 33.33%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30rpx 0;
}

.function-icon {
    font-size: 64rpx;
    margin-bottom: 16rpx;
}

.function-text {
    font-size: 28rpx;
    color: #333;
}

.badge {
    position: absolute;
    top: 20rpx;
    right: 30rpx;
    min-width: 32rpx;
    height: 32rpx;
    background: #FF3B30;
    color: #fff;
    border-radius: 16rpx;
    padding: 0 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20rpx;
}

.quick-access {
    background: #fff;
    margin: 20rpx;
    border-radius: 16rpx;
    padding: 30rpx;
}

.quick-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.quick-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #F0F0F0;
}

.quick-item:last-child {
    border-bottom: none;
}

.quick-text {
    font-size: 28rpx;
    color: #333;
}

.quick-arrow {
    font-size: 32rpx;
    color: #999;
}
</style>




