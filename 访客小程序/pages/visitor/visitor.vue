<template>
    <view class="container">
        <view class="stats-row">
            <view class="stat-box">
                <text class="stat-num">{{ stats.today }}</text>
                <text class="stat-label">今日访客</text>
            </view>
            <view class="stat-box">
                <text class="stat-num">{{ stats.checkedIn }}</text>
                <text class="stat-label">在访中</text>
            </view>
            <view class="stat-box">
                <text class="stat-num">{{ stats.total }}</text>
                <text class="stat-label">累计</text>
            </view>
        </view>
        
        <view class="quick-actions">
            <button class="quick-btn" @click="navigateTo('/pages/register/register')">
                <text class="btn-icon">➕</text>
                <text class="btn-text">新增访客</text>
            </button>
            <button class="quick-btn" @click="navigateTo('/pages/list/list')">
                <text class="btn-icon">📋</text>
                <text class="btn-text">查看列表</text>
            </button>
        </view>
        
        <view class="recent-section">
            <view class="section-title">最近访客</view>
            <view class="recent-list">
                <view 
                    class="recent-item" 
                    v-for="(item, index) in recentList" 
                    :key="index"
                    @click="viewDetail(item)"
                >
                    <view class="recent-avatar">{{ item.name.charAt(0) }}</view>
                    <view class="recent-info">
                        <text class="recent-name">{{ item.name }}</text>
                        <text class="recent-time">{{ item.time }}</text>
                    </view>
                    <view class="recent-status" :class="item.status">{{ getStatusText(item.status) }}</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            stats: {
                today: 0,
                checkedIn: 0,
                total: 0
            },
            recentList: []
        }
    },
    onLoad() {
        this.loadData()
    },
    onShow() {
        this.loadData()
    },
    methods: {
        navigateTo(url) {
            uni.navigateTo({
                url: url
            })
        },
        viewDetail(item) {
            uni.navigateTo({
                url: `/pages/detail/detail?id=${item.id}`
            })
        },
        getStatusText(status) {
            const map = {
                'pending': '待确认',
                'checked_in': '在访',
                'checked_out': '已离开'
            }
            return map[status] || '未知'
        },
        loadData() {
            // TODO: 从API获取数据
            this.stats = {
                today: 12,
                checkedIn: 3,
                total: 256
            }
            
            this.recentList = [
                { id: 1, name: '张三', time: '14:30', status: 'checked_in' },
                { id: 2, name: '李四', time: '13:20', status: 'checked_out' },
                { id: 3, name: '王五', time: '12:10', status: 'pending' }
            ]
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #f5f5f5;
    padding: 30rpx;
}

.stats-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30rpx;
}

.stat-box {
    flex: 1;
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx 20rpx;
    text-align: center;
    margin: 0 10rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.stat-num {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    color: #667eea;
    margin-bottom: 10rpx;
}

.stat-label {
    display: block;
    font-size: 24rpx;
    color: #999;
}

.quick-actions {
    display: flex;
    gap: 20rpx;
    margin-bottom: 30rpx;
}

.quick-btn {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: none;
}

.btn-icon {
    font-size: 48rpx;
    margin-bottom: 10rpx;
}

.btn-text {
    font-size: 28rpx;
}

.quick-btn:active {
    opacity: 0.8;
}

.recent-section {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
}

.recent-list {
    display: flex;
    flex-direction: column;
}

.recent-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f5f5f5;
}

.recent-item:last-child {
    border-bottom: none;
}

.recent-avatar {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24rpx;
    font-weight: bold;
    margin-right: 20rpx;
}

.recent-info {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.recent-name {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 8rpx;
}

.recent-time {
    font-size: 24rpx;
    color: #999;
}

.recent-status {
    padding: 8rpx 16rpx;
    border-radius: 20rpx;
    font-size: 22rpx;
}

.recent-status.pending {
    background: #fff3cd;
    color: #856404;
}

.recent-status.checked_in {
    background: #d4edda;
    color: #155724;
}

.recent-status.checked_out {
    background: #d1ecf1;
    color: #0c5460;
}
</style>

