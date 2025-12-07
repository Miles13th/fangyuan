<template>
    <view class="container">
        <view class="detail-card">
            <view class="header">
                <view class="avatar-large">{{ visitor.name ? visitor.name.charAt(0) : '' }}</view>
                <view class="name">{{ visitor.name }}</view>
            </view>
            
            <view class="info-section">
                <view class="info-item">
                    <text class="label">手机号</text>
                    <text class="value">{{ visitor.phone }}</text>
                </view>
                <view class="info-item">
                    <text class="label">访问事由</text>
                    <text class="value">{{ visitor.reason }}</text>
                </view>
                <view class="info-item">
                    <text class="label">被访人</text>
                    <text class="value">{{ visitor.host }}</text>
                </view>
                <view class="info-item">
                    <text class="label">访问时间</text>
                    <text class="value">{{ visitor.date }}</text>
                </view>
                <view class="info-item">
                    <text class="label">状态</text>
                    <text class="value status" :class="visitor.status">{{ getStatusText(visitor.status) }}</text>
                </view>
            </view>
            
            <view class="actions">
                <button class="action-btn primary" @click="checkIn" v-if="visitor.status === 'pending'">
                    确认到访
                </button>
                <button class="action-btn" @click="checkOut" v-if="visitor.status === 'checked_in'">
                    确认离开
                </button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            visitor: {}
        }
    },
    onLoad(options) {
        if (options.id) {
            this.loadDetail(options.id)
        }
    },
    methods: {
        loadDetail(id) {
            // TODO: 从API获取详情
            this.visitor = {
                id: id,
                name: '张三',
                phone: '13800138000',
                reason: '业务洽谈',
                host: '李四',
                date: '2024-01-15 14:30',
                status: 'pending'
            }
        },
        getStatusText(status) {
            const statusMap = {
                'pending': '待确认',
                'checked_in': '已到访',
                'checked_out': '已离开'
            }
            return statusMap[status] || '未知'
        },
        checkIn() {
            uni.showModal({
                title: '确认',
                content: '确认该访客已到访？',
                success: (res) => {
                    if (res.confirm) {
                        // TODO: 调用API
                        this.visitor.status = 'checked_in'
                        uni.showToast({
                            title: '操作成功',
                            icon: 'success'
                        })
                    }
                }
            })
        },
        checkOut() {
            uni.showModal({
                title: '确认',
                content: '确认该访客已离开？',
                success: (res) => {
                    if (res.confirm) {
                        // TODO: 调用API
                        this.visitor.status = 'checked_out'
                        uni.showToast({
                            title: '操作成功',
                            icon: 'success'
                        })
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
    background: #f5f5f5;
    padding: 30rpx;
}

.detail-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.header {
    text-align: center;
    padding-bottom: 40rpx;
    border-bottom: 1rpx solid #eee;
    margin-bottom: 40rpx;
}

.avatar-large {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48rpx;
    font-weight: bold;
    margin: 0 auto 20rpx;
}

.name {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.info-section {
    margin-bottom: 40rpx;
}

.info-item {
    display: flex;
    justify-content: space-between;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #f5f5f5;
}

.info-item:last-child {
    border-bottom: none;
}

.label {
    font-size: 28rpx;
    color: #999;
}

.value {
    font-size: 28rpx;
    color: #333;
    text-align: right;
    flex: 1;
    margin-left: 20rpx;
}

.status {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
}

.status.pending {
    background: #fff3cd;
    color: #856404;
}

.status.checked_in {
    background: #d4edda;
    color: #155724;
}

.status.checked_out {
    background: #d1ecf1;
    color: #0c5460;
}

.actions {
    margin-top: 40rpx;
}

.action-btn {
    width: 100%;
    padding: 28rpx;
    border-radius: 50rpx;
    font-size: 32rpx;
    border: none;
    margin-bottom: 20rpx;
}

.action-btn.primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
}

.action-btn:not(.primary) {
    background: #f8f8f8;
    color: #666;
}

.action-btn:active {
    opacity: 0.8;
}
</style>

