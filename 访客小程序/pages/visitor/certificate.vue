<template>
    <view class="container">
        <view class="certificate-card">
            <view class="card-header">
                <text class="card-title">访客凭证</text>
                <text class="card-status" :class="statusClass">{{ statusText }}</text>
            </view>
            
            <view class="qr-section">
                <view class="qr-code" v-if="qrCodeUrl">
                    <image :src="qrCodeUrl" mode="aspectFit" class="qr-image" />
                    <view class="refresh-tip" v-if="refreshCountdown > 0">
                        <text class="tip-text">{{ refreshCountdown }}秒后自动刷新</text>
                    </view>
                </view>
                <view class="qr-placeholder" v-else>
                    <text>暂无有效凭证</text>
                </view>
            </view>
            
            <view class="info-section">
                <view class="info-row">
                    <text class="info-label">访客姓名:</text>
                    <text class="info-value">{{ visitorName }}</text>
                </view>
                <view class="info-row">
                    <text class="info-label">访问时间:</text>
                    <text class="info-value">{{ visitTime }}</text>
                </view>
                <view class="info-row">
                    <text class="info-label">访问企业:</text>
                    <text class="info-value">{{ company }}</text>
                </view>
                <view class="info-row">
                    <text class="info-label">凭证时效:</text>
                    <text class="info-value" :class="expireWarningClass">
                        {{ expireTime }}
                        <text class="warning-text" v-if="showExpireWarning">（即将到期）</text>
                    </text>
                </view>
                <view class="info-row">
                    <text class="info-label">人脸权限:</text>
                    <text class="info-value" :class="faceStatusClass">
                        {{ faceStatusText }}
                    </text>
                </view>
            </view>
            
            <view class="action-section">
                <button class="btn btn-primary" @click="saveQRCode" v-if="qrCodeUrl">
                    保存二维码
                </button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            qrCodeUrl: '',
            visitorName: '长江',
            visitTime: '2025/11/12 12:00 - 16:00',
            company: '小花料技',
            expireTime: '2025/11/12 16:00',
            status: 'passable', // passable, expired, pending
            faceStatus: 'activated', // activated, unbound, expired
            refreshTimer: null,
            refreshCountdown: 60,
            expireWarningTimer: null
        }
    },
    computed: {
        statusText() {
            const map = {
                'passable': '可通行',
                'expired': '已失效',
                'pending': '审批中'
            }
            return map[this.status] || '未知'
        },
        statusClass() {
            return `status-${this.status}`
        },
        faceStatusText() {
            const map = {
                'activated': '已激活',
                'unbound': '未绑定',
                'expired': '已失效'
            }
            return map[this.faceStatus] || '未知'
        },
        faceStatusClass() {
            return `face-status-${this.faceStatus}`
        },
        showExpireWarning() {
            if (this.status !== 'passable') return false
            const expireTime = new Date(this.expireTime.replace(/\//g, '-'))
            const now = new Date()
            const hoursLeft = (expireTime - now) / (1000 * 60 * 60)
            return hoursLeft <= 24 && hoursLeft > 0
        },
        expireWarningClass() {
            return this.showExpireWarning ? 'warning' : ''
        }
    },
    onLoad() {
        this.loadCertificate()
        this.startRefreshTimer()
        this.checkExpireWarning()
    },
    onUnload() {
        this.clearTimers()
    },
    methods: {
        loadCertificate() {
            // TODO: 从API加载访客凭证信息
            if (this.status === 'passable') {
                this.generateQRCode()
            }
        },
        generateQRCode() {
            // TODO: 调用API生成二维码
            // 模拟生成
            this.qrCodeUrl = '/static/qrcode-placeholder.png'
        },
        refreshQRCode() {
            // 动态刷新二维码内容
            uni.showLoading({
                title: '刷新中...'
            })
            // TODO: 调用API刷新二维码
            setTimeout(() => {
                this.generateQRCode()
                this.refreshCountdown = 60
                uni.hideLoading()
                uni.showToast({
                    title: '已刷新',
                    icon: 'success',
                    duration: 1000
                })
            }, 500)
        },
        startRefreshTimer() {
            // 每60秒刷新一次二维码
            this.refreshTimer = setInterval(() => {
                this.refreshCountdown--
                if (this.refreshCountdown <= 0) {
                    this.refreshQRCode()
                }
            }, 1000)
        },
        checkExpireWarning() {
            // 检查到期预警
            this.expireWarningTimer = setInterval(() => {
                // 每5分钟检查一次
            }, 5 * 60 * 1000)
        },
        clearTimers() {
            if (this.refreshTimer) {
                clearInterval(this.refreshTimer)
            }
            if (this.expireWarningTimer) {
                clearInterval(this.expireWarningTimer)
            }
        },
        saveQRCode() {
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
    padding: 30rpx;
}

.certificate-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #F0F0F0;
}

.card-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.card-status {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
}

.status-passable {
    background: #D4EDDA;
    color: #155724;
}

.status-expired {
    background: #F8D7DA;
    color: #721C24;
}

.status-pending {
    background: #FFF3CD;
    color: #856404;
}

.qr-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 40rpx 0;
}

.qr-code {
    position: relative;
    width: 400rpx;
    height: 400rpx;
    background: #F5F5F5;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20rpx;
}

.qr-image {
    width: 100%;
    height: 100%;
}

.refresh-tip {
    position: absolute;
    bottom: -40rpx;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    padding: 8rpx 16rpx;
    border-radius: 8rpx;
    font-size: 24rpx;
}

.qr-placeholder {
    width: 400rpx;
    height: 400rpx;
    background: #F5F5F5;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 28rpx;
}

.info-section {
    margin: 40rpx 0;
}

.info-row {
    display: flex;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #F0F0F0;
}

.info-row:last-child {
    border-bottom: none;
}

.info-label {
    width: 160rpx;
    font-size: 28rpx;
    color: #666;
}

.info-value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
    text-align: right;
}

.info-value.warning {
    color: #FF9500;
}

.warning-text {
    font-size: 24rpx;
}

.face-status-activated {
    color: #34C759;
}

.face-status-unbound {
    color: #999;
}

.face-status-expired {
    color: #FF3B30;
}

.action-section {
    margin-top: 40rpx;
}

.btn {
    width: 100%;
    padding: 28rpx;
    border-radius: 12rpx;
    font-size: 32rpx;
    border: none;
}

.btn-primary {
    background: #007AFF;
    color: #fff;
}
</style>
