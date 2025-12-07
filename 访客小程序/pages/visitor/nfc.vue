<template>
    <view class="container">
        <view class="nfc-card">
            <view class="nfc-icon">📱</view>
            <view class="nfc-title">NFC凭证</view>
            <view class="nfc-desc">请将手机靠近NFC读卡器</view>
            
            <view class="nfc-status" v-if="nfcEnabled">
                <text class="status-text">NFC已启用</text>
            </view>
            <view class="nfc-status disabled" v-else>
                <text class="status-text">NFC未启用</text>
            </view>
        </view>
        
        <view class="info-section">
            <view class="info-item">
                <text class="label">访客姓名:</text>
                <text class="value">{{ visitorName }}</text>
            </view>
            <view class="info-item">
                <text class="label">访问时间:</text>
                <text class="value">{{ visitTime }}</text>
            </view>
            <view class="info-item">
                <text class="label">访问企业:</text>
                <text class="value">{{ company }}</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            nfcEnabled: false,
            visitorName: '长江',
            visitTime: '2025/11/12 12:00 - 16:00',
            company: '小花料技'
        }
    },
    onLoad() {
        this.checkNFC()
    },
    methods: {
        checkNFC() {
            // TODO: 检查NFC是否可用
            // #ifdef APP-PLUS
            plus.nfc.isSupported((result) => {
                this.nfcEnabled = result
            })
            // #endif
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 40rpx;
}

.nfc-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 60rpx 40rpx;
    text-align: center;
    margin-bottom: 30rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.nfc-icon {
    font-size: 120rpx;
    margin-bottom: 30rpx;
}

.nfc-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.nfc-desc {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 40rpx;
}

.nfc-status {
    padding: 20rpx;
    background: #D4EDDA;
    border-radius: 12rpx;
    margin-top: 40rpx;
}

.nfc-status.disabled {
    background: #F8D7DA;
}

.status-text {
    font-size: 28rpx;
    color: #155724;
}

.nfc-status.disabled .status-text {
    color: #721C24;
}

.info-section {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.info-item {
    display: flex;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #F0F0F0;
}

.info-item:last-child {
    border-bottom: none;
}

.label {
    width: 160rpx;
    font-size: 28rpx;
    color: #666;
}

.value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
    text-align: right;
}
</style>




