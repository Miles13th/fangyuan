<template>
    <view class="container">
        <view class="banner">
            <image 
                src="/static/banner.jpg" 
                mode="aspectFill"
                class="banner-image"
            />
            <view class="banner-content">
                <text class="banner-title">呼唤光的名字吧</text>
                <text class="banner-subtitle">经典奥特曼主题展</text>
                <text class="banner-date">109.27 淘工美术馆</text>
            </view>
        </view>
        
        <view class="menu-grid">
            <view class="menu-item" @click="navigateTo('/pages/visitor/index')">
                <view class="menu-icon">👤</view>
                <text class="menu-text">访客管理</text>
                <view class="badge" v-if="hasNotification">1</view>
            </view>
            <view class="menu-item">
                <view class="menu-icon">🍽️</view>
                <text class="menu-text">餐厅</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">☕</view>
                <text class="menu-text">咖啡</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">🍵</view>
                <text class="menu-text">下午茶</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">🍷</view>
                <text class="menu-text">酒吧</text>
            </view>
        </view>
        
        <view class="menu-grid second-row">
            <view class="menu-item">
                <view class="menu-icon">🖼️</view>
                <text class="menu-text">展览</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">🎸</view>
                <text class="menu-text">演出</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">📚</view>
                <text class="menu-text">阅读</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">💪</view>
                <text class="menu-text">健身</text>
            </view>
            <view class="menu-item">
                <view class="menu-icon">💅</view>
                <text class="menu-text">美护</text>
            </view>
        </view>
        
        <view class="parking-card">
            <view class="parking-logo">P</view>
            <view class="parking-content">
                <text class="parking-tag">POPULAR BRAND</text>
                <text class="parking-title">停车缴费</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            hasNotification: true
        }
    },
    methods: {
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
    padding-bottom: 100rpx;
}

.banner {
    position: relative;
    width: 100%;
    height: 400rpx;
    margin-bottom: 30rpx;
}

.banner-image {
    width: 100%;
    height: 100%;
}

.banner-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 40rpx 30rpx;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
    color: #fff;
}

.banner-title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    margin-bottom: 10rpx;
}

.banner-subtitle {
    display: block;
    font-size: 32rpx;
    margin-bottom: 10rpx;
}

.banner-date {
    display: block;
    font-size: 28rpx;
    opacity: 0.9;
}

.menu-grid {
    display: flex;
    justify-content: space-around;
    padding: 30rpx 20rpx;
    background: #fff;
    margin-bottom: 20rpx;
}

.second-row {
    margin-top: 0;
}

.menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
}

.menu-icon {
    font-size: 60rpx;
    margin-bottom: 10rpx;
}

.menu-text {
    font-size: 24rpx;
    color: #333;
}

.badge {
    position: absolute;
    top: -10rpx;
    right: 10rpx;
    width: 32rpx;
    height: 32rpx;
    background: #FF3B30;
    color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20rpx;
}

.parking-card {
    margin: 30rpx 20rpx;
    background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
    border-radius: 20rpx;
    padding: 40rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 4rpx 12rpx rgba(74, 144, 226, 0.3);
}

.parking-logo {
    width: 120rpx;
    height: 120rpx;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 72rpx;
    font-weight: bold;
    color: #fff;
    margin-right: 30rpx;
}

.parking-content {
    flex: 1;
}

.parking-tag {
    display: block;
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 10rpx;
}

.parking-title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    color: #fff;
}
</style>




