<template>
    <view class="container">
        <view class="progress-card">
            <view class="card-header">
                <text class="application-no">申请单号：{{ applicationNo }}</text>
                <text class="copy-btn" @click="copyNo">复制</text>
            </view>
            
            <view class="progress-timeline">
                <view 
                    class="timeline-item" 
                    v-for="(step, index) in progressSteps" 
                    :key="index"
                    :class="{ active: step.status === 'active', completed: step.status === 'completed' }"
                >
                    <view class="timeline-dot"></view>
                    <view class="timeline-content">
                        <text class="step-title">{{ step.title }}</text>
                        <text class="step-time" v-if="step.time">{{ step.time }}</text>
                        <text class="step-result" v-if="step.result">{{ step.result }}</text>
                    </view>
                </view>
            </view>
            
            <view class="progress-bar">
                <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
            </view>
            
            <view class="current-status">
                <text class="status-label">当前状态：</text>
                <text class="status-value" :class="currentStatusClass">{{ currentStatusText }}</text>
            </view>
        </view>
        
        <view class="detail-card">
            <view class="detail-title">申请详情</view>
            <view class="detail-item">
                <text class="item-label">访客姓名：</text>
                <text class="item-value">{{ detail.name }}</text>
            </view>
            <view class="detail-item">
                <text class="item-label">拜访对象：</text>
                <text class="item-value">{{ detail.company }}</text>
            </view>
            <view class="detail-item">
                <text class="item-label">来访事由：</text>
                <text class="item-value">{{ detail.reason }}</text>
            </view>
            <view class="detail-item">
                <text class="item-label">预计时间：</text>
                <text class="item-value">{{ detail.startTime }} - {{ detail.endTime }}</text>
            </view>
        </view>
        
        <button class="refresh-btn" @click="refreshProgress">刷新进度</button>
    </view>
</template>

<script>
export default {
    data() {
        return {
            applicationNo: '',
            progressSteps: [
                { title: '待公司审核', status: 'pending', time: '', result: '' },
                { title: '公司结果', status: 'pending', time: '', result: '' },
                { title: '待物业审核', status: 'pending', time: '', result: '' },
                { title: '物业结果', status: 'pending', time: '', result: '' }
            ],
            detail: {
                name: '',
                company: '',
                reason: '',
                startTime: '',
                endTime: ''
            }
        }
    },
    computed: {
        progressPercent() {
            const completed = this.progressSteps.filter(s => s.status === 'completed').length
            return (completed / this.progressSteps.length) * 100
        },
        currentStatusText() {
            const activeStep = this.progressSteps.find(s => s.status === 'active')
            if (activeStep) return activeStep.title
            const lastStep = this.progressSteps[this.progressSteps.length - 1]
            if (lastStep.status === 'completed') {
                return lastStep.result === '通过' ? '审核通过' : '审核未通过'
            }
            return '待审核'
        },
        currentStatusClass() {
            if (this.currentStatusText.includes('通过')) return 'status-success'
            if (this.currentStatusText.includes('未通过')) return 'status-failed'
            return 'status-pending'
        }
    },
    onLoad(options) {
        if (options.no) {
            this.applicationNo = options.no
            this.loadProgress()
        }
    },
    methods: {
        loadProgress() {
            // TODO: 从API加载审核进度
            // 模拟数据
            this.progressSteps = [
                { title: '待公司审核', status: 'completed', time: '2025-11-12 10:30', result: '通过' },
                { title: '公司结果', status: 'completed', time: '2025-11-12 10:35', result: '通过' },
                { title: '待物业审核', status: 'active', time: '', result: '' },
                { title: '物业结果', status: 'pending', time: '', result: '' }
            ]
            this.detail = {
                name: '长江',
                company: '小花料技',
                reason: '商务洽谈',
                startTime: '2025-11-12 12:00',
                endTime: '2025-11-12 16:00'
            }
        },
        refreshProgress() {
            uni.showLoading({
                title: '刷新中...'
            })
            this.loadProgress()
            setTimeout(() => {
                uni.hideLoading()
                uni.showToast({
                    title: '已更新',
                    icon: 'success'
                })
            }, 1000)
        },
        copyNo() {
            uni.setClipboardData({
                data: this.applicationNo,
                success: () => {
                    uni.showToast({
                        title: '已复制',
                        icon: 'success'
                    })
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

.progress-card, .detail-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    margin-bottom: 30rpx;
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

.application-no {
    font-size: 28rpx;
    color: #333;
    font-weight: bold;
}

.copy-btn {
    font-size: 24rpx;
    color: #007AFF;
    padding: 8rpx 16rpx;
    border: 1rpx solid #007AFF;
    border-radius: 8rpx;
}

.progress-timeline {
    position: relative;
    padding-left: 40rpx;
}

.timeline-item {
    position: relative;
    padding-bottom: 40rpx;
    padding-left: 40rpx;
}

.timeline-item:last-child {
    padding-bottom: 0;
}

.timeline-dot {
    position: absolute;
    left: -20rpx;
    top: 0;
    width: 20rpx;
    height: 20rpx;
    border-radius: 50%;
    background: #E0E0E0;
    border: 4rpx solid #fff;
    box-shadow: 0 0 0 2rpx #E0E0E0;
}

.timeline-item.active .timeline-dot {
    background: #007AFF;
    box-shadow: 0 0 0 2rpx #007AFF;
    animation: pulse 2s infinite;
}

.timeline-item.completed .timeline-dot {
    background: #34C759;
    box-shadow: 0 0 0 2rpx #34C759;
}

.timeline-item::before {
    content: '';
    position: absolute;
    left: -10rpx;
    top: 20rpx;
    width: 2rpx;
    height: calc(100% - 20rpx);
    background: #E0E0E0;
}

.timeline-item:last-child::before {
    display: none;
}

.timeline-item.completed::before {
    background: #34C759;
}

.timeline-content {
    display: flex;
    flex-direction: column;
}

.step-title {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 8rpx;
}

.timeline-item.active .step-title {
    color: #007AFF;
    font-weight: bold;
}

.timeline-item.completed .step-title {
    color: #34C759;
}

.step-time {
    font-size: 24rpx;
    color: #999;
    margin-bottom: 4rpx;
}

.step-result {
    font-size: 24rpx;
    color: #34C759;
    font-weight: bold;
}

.progress-bar {
    height: 8rpx;
    background: #E0E0E0;
    border-radius: 4rpx;
    margin: 30rpx 0;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #34C759 0%, #007AFF 100%);
    transition: width 0.3s;
}

.current-status {
    display: flex;
    align-items: center;
    padding: 20rpx;
    background: #F8F8F8;
    border-radius: 12rpx;
}

.status-label {
    font-size: 28rpx;
    color: #666;
}

.status-value {
    font-size: 28rpx;
    font-weight: bold;
    margin-left: 16rpx;
}

.status-success {
    color: #34C759;
}

.status-failed {
    color: #FF3B30;
}

.status-pending {
    color: #FF9500;
}

.detail-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
}

.detail-item {
    display: flex;
    padding: 20rpx 0;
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

.refresh-btn {
    width: 100%;
    background: #007AFF;
    color: #fff;
    border-radius: 50rpx;
    padding: 28rpx;
    font-size: 32rpx;
    border: none;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}
</style>




