<template>
    <view class="container">
        <view class="detail-card">
            <view class="detail-header">
                <text class="detail-title">访客详情</text>
                <text class="detail-status" :class="'status-' + record.status">
                    {{ getStatusText(record.status) }}
                </text>
            </view>
            
            <view class="detail-section">
                <view class="section-title">基本信息</view>
                <view class="detail-item">
                    <text class="item-label">姓名:</text>
                    <text class="item-value">{{ record.name }}</text>
                </view>
                <view class="detail-item">
                    <text class="item-label">联系方式:</text>
                    <text class="item-value">{{ record.phone }}</text>
                </view>
                <view class="detail-item">
                    <text class="item-label">访问企业:</text>
                    <text class="item-value">{{ record.company }}</text>
                </view>
                <view class="detail-item">
                    <text class="item-label">访问时间:</text>
                    <text class="item-value">{{ record.time }}</text>
                </view>
            </view>
            
            <view class="action-section" v-if="record.status === 'unsigned'">
                <button class="btn btn-signout" @click="signOut">签退</button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            record: {
                id: 1,
                name: '长江',
                phone: '18888888888',
                company: '小花料技',
                time: '2025/11/12 12:00 - 16:00',
                status: 'unsigned'
            }
        }
    },
    onLoad(options) {
        if (options.id) {
            this.loadDetail(options.id)
        }
    },
    methods: {
        loadDetail(id) {
            // TODO: 从API加载详情
        },
        getStatusText(status) {
            const map = {
                'pending': '审批中',
                'rejected': '未通过',
                'expired': '已失效',
                'unsigned': '未签退',
                'approved': '已通过'
            }
            return map[status] || '未知'
        },
        signOut() {
            uni.showModal({
                title: '确认',
                content: '确认签退？',
                success: (res) => {
                    if (res.confirm) {
                        // TODO: 调用API签退
                        uni.showToast({
                            title: '签退成功',
                            icon: 'success'
                        })
                        setTimeout(() => {
                            uni.navigateBack()
                        }, 1500)
                    }
                }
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

.detail-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #F0F0F0;
}

.detail-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.detail-status {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
}

.status-pending {
    background: #FFF3CD;
    color: #856404;
}

.status-rejected {
    background: #F8D7DA;
    color: #721C24;
}

.status-expired {
    background: #D1ECF1;
    color: #0C5460;
}

.status-unsigned {
    background: #D4EDDA;
    color: #155724;
}

.detail-section {
    margin-bottom: 40rpx;
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
}

.detail-item {
    display: flex;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #F0F0F0;
}

.detail-item:last-child {
    border-bottom: none;
}

.item-label {
    width: 160rpx;
    font-size: 28rpx;
    color: #666;
}

.item-value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
    text-align: right;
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

.btn-signout {
    background: #007AFF;
    color: #fff;
}
</style>




