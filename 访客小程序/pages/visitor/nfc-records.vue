<template>
    <view class="container">
        <view class="records-list">
            <view 
                class="record-item" 
                v-for="(item, index) in nfcRecords" 
                :key="index"
            >
                <view class="record-time">{{ item.time }}</view>
                <view class="record-info">
                    <text class="info-label">位置:</text>
                    <text class="info-value">{{ item.location }}</text>
                </view>
                <view class="record-info">
                    <text class="info-label">状态:</text>
                    <text class="info-value" :class="'status-' + item.status">
                        {{ item.status === 'success' ? '成功' : '失败' }}
                    </text>
                </view>
            </view>
            
            <view v-if="nfcRecords.length === 0" class="empty">
                <text>暂无NFC记录</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            nfcRecords: [
                { time: '2025/11/12 12:30', location: 'A座入口', status: 'success' },
                { time: '2025/11/12 15:45', location: 'B座出口', status: 'success' }
            ]
        }
    },
    onLoad() {
        this.loadNfcRecords()
    },
    methods: {
        loadNfcRecords() {
            // TODO: 从API加载NFC记录
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 20rpx;
}

.records-list {
    display: flex;
    flex-direction: column;
}

.record-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.record-time {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.record-info {
    display: flex;
    padding: 10rpx 0;
}

.info-label {
    width: 120rpx;
    font-size: 28rpx;
    color: #666;
}

.info-value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
}

.status-success {
    color: #155724;
}

.status-failed {
    color: #721C24;
}

.empty {
    text-align: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
}
</style>




