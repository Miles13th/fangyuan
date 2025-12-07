<template>
    <view class="container">
        <view class="header">
            <text class="title">访客管理系统</text>
            <text class="subtitle">欢迎使用</text>
        </view>
        
        <view class="menu-grid">
            <view class="menu-item" @click="navigateTo('/pages/register/register')">
                <view class="menu-icon">📝</view>
                <text class="menu-text">访客登记</text>
            </view>
            <view class="menu-item" @click="navigateTo('/pages/list/list')">
                <view class="menu-icon">📋</view>
                <text class="menu-text">访客列表</text>
            </view>
            <view class="menu-item" @click="navigateTo('/pages/visitor/visitor')">
                <view class="menu-icon">👤</view>
                <text class="menu-text">访客管理</text>
            </view>
        </view>
        
        <view class="stats-card">
            <view class="stat-item">
                <text class="stat-value">{{ todayCount }}</text>
                <text class="stat-label">今日访客</text>
            </view>
            <view class="stat-item">
                <text class="stat-value">{{ totalCount }}</text>
                <text class="stat-label">累计访客</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            todayCount: 0,
            totalCount: 0
        }
    },
    onLoad() {
        this.loadStats()
    },
    methods: {
        navigateTo(url) {
            uni.navigateTo({
                url: url
            })
        },
        loadStats() {
            // TODO: 从API获取统计数据
            this.todayCount = 12
            this.totalCount = 256
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
    padding: 40rpx 30rpx;
}

.header {
    text-align: center;
    padding: 60rpx 0 80rpx;
    color: #fff;
}

.title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
}

.subtitle {
    display: block;
    font-size: 28rpx;
    opacity: 0.9;
}

.menu-grid {
    display: flex;
    justify-content: space-around;
    margin-bottom: 40rpx;
}

.menu-item {
    flex: 1;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20rpx;
    padding: 40rpx 20rpx;
    margin: 0 10rpx;
    text-align: center;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.menu-icon {
    font-size: 60rpx;
    margin-bottom: 20rpx;
}

.menu-text {
    display: block;
    font-size: 28rpx;
    color: #333;
}

.stats-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20rpx;
    padding: 40rpx;
    display: flex;
    justify-content: space-around;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.stat-item {
    text-align: center;
}

.stat-value {
    display: block;
    font-size: 56rpx;
    font-weight: bold;
    color: #667eea;
    margin-bottom: 10rpx;
}

.stat-label {
    display: block;
    font-size: 24rpx;
    color: #999;
}
</style>

