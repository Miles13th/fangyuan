<template>
    <view class="container">
        <view class="info-section">
            <view class="section-header">访客信息</view>
            <view class="info-item">
                <text class="label">姓名:</text>
                <text class="value">{{ visitorInfo.name }}</text>
            </view>
            <view class="info-item">
                <text class="label">联系方式:</text>
                <text class="value">{{ visitorInfo.phone }}</text>
            </view>
            <view class="info-item">
                <text class="label">随行人员:</text>
                <text class="value">{{ visitorInfo.companion }}</text>
            </view>
            <view class="info-item">
                <text class="label">联系方式:</text>
                <text class="value">{{ visitorInfo.companionPhone }}</text>
            </view>
            <view class="info-item">
                <text class="label">到访开始时间:</text>
                <text class="value">{{ visitorInfo.startTime }}</text>
            </view>
            <view class="info-item">
                <text class="label">到访结束时间:</text>
                <text class="value">{{ visitorInfo.endTime }}</text>
            </view>
            <view class="info-item">
                <text class="label">访问姓名:</text>
                <text class="value">{{ visitorInfo.hostName }}</text>
            </view>
            <view class="info-item">
                <text class="label">访问企业:</text>
                <text class="value">{{ visitorInfo.company }}</text>
            </view>
        </view>
        
        <view class="photo-section">
            <view class="section-header">访客照片</view>
            <view class="photo-container">
                <image 
                    v-if="visitorInfo.photo" 
                    :src="visitorInfo.photo" 
                    mode="aspectFill"
                    class="visitor-photo"
                />
                <view v-else class="photo-placeholder">暂无照片</view>
            </view>
        </view>
        
        <view class="action-buttons" v-if="showActions">
            <button class="btn btn-reject" @click="handleReject">拒绝</button>
            <button class="btn btn-approve" @click="handleApprove">通过</button>
        </view>
        
        <view class="reject-reason" v-if="showRejectReason">
            <view class="section-header">拒绝原因</view>
            <textarea 
                v-model="rejectReason" 
                placeholder="请输入拒绝原因"
                class="reason-input"
            />
            <button class="btn btn-submit" @click="submitReject">提交</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            showActions: true,
            showRejectReason: false,
            rejectReason: '',
            visitorInfo: {
                name: '长江',
                phone: '18888888888',
                companion: '大海',
                companionPhone: '11777777777',
                startTime: '2025/11/12 12:00',
                endTime: '2025/11/12 16:00',
                hostName: '德华',
                company: '小花料技',
                photo: ''
            }
        }
    },
    onLoad(options) {
        if (options.id) {
            this.loadVisitorInfo(options.id)
        }
    },
    methods: {
        loadVisitorInfo(id) {
            // TODO: 从API加载访客信息
        },
        handleReject() {
            this.showRejectReason = true
            this.showActions = false
        },
        handleApprove() {
            uni.showModal({
                title: '确认',
                content: '确认通过该访客申请？',
                success: (res) => {
                    if (res.confirm) {
                        // TODO: 调用API审批通过
                        uni.showToast({
                            title: '审批通过',
                            icon: 'success'
                        })
                        setTimeout(() => {
                            uni.navigateBack()
                        }, 1500)
                    }
                }
            })
        },
        submitReject() {
            if (!this.rejectReason.trim()) {
                uni.showToast({
                    title: '请输入拒绝原因',
                    icon: 'none'
                })
                return
            }
            
            // 拒绝原因必填校验
            if (this.rejectReason.trim().length < 5) {
                uni.showToast({
                    title: '拒绝原因至少5个字符',
                    icon: 'none'
                })
                return
            }
            
            uni.showLoading({
                title: '提交中...'
            })
            
            // TODO: 调用API提交拒绝原因
            setTimeout(() => {
                uni.hideLoading()
                uni.showToast({
                    title: '已拒绝',
                    icon: 'success'
                })
                setTimeout(() => {
                    uni.navigateBack()
                }, 1500)
            }, 1000)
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

.info-section, .photo-section {
    background: #fff;
    border-radius: 16rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
}

.section-header {
    background: #007AFF;
    color: #fff;
    padding: 24rpx 30rpx;
    font-size: 32rpx;
    font-weight: bold;
}

.info-item {
    display: flex;
    padding: 24rpx 30rpx;
    border-bottom: 1rpx solid #F0F0F0;
}

.info-item:last-child {
    border-bottom: none;
}

.label {
    width: 200rpx;
    font-size: 28rpx;
    color: #666;
}

.value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
    text-align: right;
}

.photo-container {
    padding: 30rpx;
    display: flex;
    justify-content: center;
}

.visitor-photo {
    width: 400rpx;
    height: 500rpx;
    border-radius: 12rpx;
}

.photo-placeholder {
    width: 400rpx;
    height: 500rpx;
    background: #F5F5F5;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 28rpx;
}

.action-buttons {
    display: flex;
    gap: 20rpx;
    padding: 30rpx 0;
}

.btn {
    flex: 1;
    padding: 24rpx;
    border-radius: 12rpx;
    font-size: 32rpx;
    border: none;
}

.btn-approve {
    background: #007AFF;
    color: #fff;
}

.btn-reject {
    background: #FF3B30;
    color: #fff;
}

.btn-submit {
    background: #007AFF;
    color: #fff;
    margin-top: 20rpx;
}

.reject-reason {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
}

.reason-input {
    width: 100%;
    min-height: 200rpx;
    padding: 20rpx;
    border: 1rpx solid #E0E0E0;
    border-radius: 12rpx;
    font-size: 28rpx;
    box-sizing: border-box;
    margin-top: 20rpx;
}
</style>

