<template>
    <view class="container">
        <!-- 筛选栏 -->
        <view class="filter-bar">
            <view class="filter-tabs">
                <view 
                    class="tab-item" 
                    :class="{ active: currentType === 'all' }"
                    @click="switchType('all')"
                >
                    全部
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentType === 'approval' }"
                    @click="switchType('approval')"
                >
                    审核
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentType === 'remind' }"
                    @click="switchType('remind')"
                >
                    提醒
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentType === 'notice' }"
                    @click="switchType('notice')"
                >
                    通知
                </view>
            </view>
            
            <view class="time-filter">
                <picker mode="date" :value="timeRange.start" @change="onStartDateChange">
                    <view class="time-picker">{{ timeRange.start || '开始日期' }}</view>
                </picker>
                <text class="time-separator">至</text>
                <picker mode="date" :value="timeRange.end" @change="onEndDateChange">
                    <view class="time-picker">{{ timeRange.end || '结束日期' }}</view>
                </picker>
            </view>
        </view>
        
        <!-- 消息列表 -->
        <view class="notify-list">
            <view 
                class="notify-item" 
                v-for="(item, index) in filteredNotifications" 
                :key="index"
                :class="{ unread: !item.read }"
                @click="viewDetail(item)"
            >
                <view class="notify-header">
                    <text class="notify-title">{{ item.title }}</text>
                    <view class="notify-badge" v-if="!item.read"></view>
                </view>
                <view class="notify-content">{{ item.content }}</view>
                <view class="notify-footer">
                    <text class="notify-time">{{ item.time }}</text>
                    <view class="notify-actions">
                        <text 
                            class="action-text" 
                            @click.stop="toggleRead(item)"
                        >
                            {{ item.read ? '标为未读' : '标为已读' }}
                        </text>
                    </view>
                </view>
            </view>
            
            <view v-if="filteredNotifications.length === 0" class="empty">
                <text>暂无消息</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentType: 'all',
            timeRange: {
                start: '',
                end: ''
            },
            notifications: [
                {
                    id: 1,
                    type: 'approval',
                    title: '审核通过通知',
                    content: '您的访客申请（FK20251112001）已通过审批，凭证已生效',
                    time: '2025/11/12 10:30',
                    read: false,
                    applicationNo: 'FK20251112001'
                },
                {
                    id: 2,
                    type: 'approval',
                    title: '审核驳回通知',
                    content: '您的访客申请（FK20251111002）未通过审核，原因：拜访对象错误',
                    time: '2025/11/11 09:00',
                    read: false,
                    applicationNo: 'FK20251111002',
                    rejectReason: '拜访对象错误'
                },
                {
                    id: 3,
                    type: 'remind',
                    title: '访客提醒',
                    content: '您的访客预约将在1小时后开始，请做好准备',
                    time: '2025/11/12 09:00',
                    read: false
                },
                {
                    id: 4,
                    type: 'notice',
                    title: '凭证失效通知',
                    content: '您的访客凭证已失效，如需继续访问请重新申请',
                    time: '2025/11/10 18:00',
                    read: true
                }
            ]
        }
    },
    computed: {
        filteredNotifications() {
            let result = this.notifications
            
            // 按类型筛选
            if (this.currentType !== 'all') {
                result = result.filter(item => item.type === this.currentType)
            }
            
            // 按时间范围筛选
            if (this.timeRange.start && this.timeRange.end) {
                result = result.filter(item => {
                    const itemDate = new Date(item.time.replace(/\//g, '-'))
                    const startDate = new Date(this.timeRange.start)
                    const endDate = new Date(this.timeRange.end)
                    return itemDate >= startDate && itemDate <= endDate
                })
            }
            
            // 按时间倒序
            return result.sort((a, b) => {
                return new Date(b.time.replace(/\//g, '-')) - new Date(a.time.replace(/\//g, '-'))
            })
        }
    },
    onLoad() {
        this.loadNotifications()
    },
    methods: {
        loadNotifications() {
            // TODO: 从API加载消息通知
        },
        switchType(type) {
            this.currentType = type
        },
        onStartDateChange(e) {
            this.timeRange.start = e.detail.value
        },
        onEndDateChange(e) {
            this.timeRange.end = e.detail.value
        },
        toggleRead(item) {
            item.read = !item.read
            // TODO: 调用API更新已读状态
        },
        viewDetail(item) {
            // 标记为已读
            if (!item.read) {
                item.read = true
                // TODO: 调用API标记已读
            }
            
            // 根据消息类型跳转
            if (item.type === 'approval') {
                if (item.title.includes('通过')) {
                    // 跳转到凭证页面
                    uni.navigateTo({
                        url: '/pages/visitor/certificate'
                    })
                } else if (item.title.includes('驳回')) {
                    // 跳转到驳回详情页面
                    uni.navigateTo({
                        url: `/pages/visitor/reject-detail?id=${item.id}&no=${item.applicationNo}`
                    })
                } else {
                    // 跳转到审核进度页面
                    uni.navigateTo({
                        url: `/pages/visitor/progress?no=${item.applicationNo}`
                    })
                }
            } else if (item.type === 'notice' && item.title.includes('失效')) {
                // 跳转到重新申请页面
                uni.navigateTo({
                    url: '/pages/appointment/appointment'
                })
            }
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
}

.filter-bar {
    background: #fff;
    padding: 20rpx;
    margin-bottom: 20rpx;
    position: sticky;
    top: 0;
    z-index: 10;
}

.filter-tabs {
    display: flex;
    margin-bottom: 20rpx;
    border-bottom: 1rpx solid #E0E0E0;
}

.tab-item {
    flex: 1;
    text-align: center;
    padding: 20rpx 0;
    font-size: 26rpx;
    color: #666;
    position: relative;
}

.tab-item.active {
    color: #007AFF;
    font-weight: bold;
}

.tab-item.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60rpx;
    height: 4rpx;
    background: #007AFF;
    border-radius: 2rpx;
}

.time-filter {
    display: flex;
    align-items: center;
    gap: 16rpx;
}

.time-picker {
    flex: 1;
    padding: 16rpx;
    background: #F8F8F8;
    border-radius: 8rpx;
    font-size: 24rpx;
    text-align: center;
    color: #333;
}

.time-separator {
    font-size: 24rpx;
    color: #999;
}

.notify-list {
    padding: 0 20rpx 20rpx;
}

.notify-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
    position: relative;
}

.notify-item.unread {
    background: #FFF9E6;
    border-left: 4rpx solid #FF9500;
}

.notify-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16rpx;
}

.notify-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.notify-badge {
    width: 16rpx;
    height: 16rpx;
    background: #FF3B30;
    border-radius: 50%;
}

.notify-content {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 16rpx;
    line-height: 1.6;
}

.notify-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.notify-time {
    font-size: 24rpx;
    color: #999;
}

.notify-actions {
    display: flex;
    gap: 20rpx;
}

.action-text {
    font-size: 24rpx;
    color: #007AFF;
}

.empty {
    text-align: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
}
</style>
