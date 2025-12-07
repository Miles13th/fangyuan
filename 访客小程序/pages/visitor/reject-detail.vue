<template>
    <view class="container">
        <view class="reject-card">
            <view class="reject-header">
                <text class="reject-title">审核未通过</text>
            </view>
            
            <view class="reject-reason-section">
                <view class="section-title">驳回原因</view>
                <view class="reason-content">
                    <text class="reason-text">{{ rejectReason }}</text>
                </view>
            </view>
            
            <view class="modify-guide-section" v-if="modifyGuide">
                <view class="section-title">修改指引</view>
                <view class="guide-content">
                    <text class="guide-text">{{ modifyGuide }}</text>
                </view>
            </view>
            
            <view class="original-info">
                <view class="section-title">原申请信息</view>
                <view class="info-item">
                    <text class="item-label">访客姓名:</text>
                    <text class="item-value">{{ form.name }}</text>
                </view>
                <view class="info-item">
                    <text class="item-label">联系方式:</text>
                    <text class="item-value">{{ form.phone }}</text>
                </view>
                <view class="info-item">
                    <text class="item-label">拜访对象:</text>
                    <text class="item-value">{{ form.company }}</text>
                </view>
                <view class="info-item">
                    <text class="item-label">来访事由:</text>
                    <text class="item-value">{{ form.reason }}</text>
                </view>
            </view>
            
            <view class="modify-section">
                <view class="section-title">修改信息</view>
                
                <view class="form-item" v-if="needModifyFields.includes('company')">
                    <text class="label">拜访对象</text>
                    <input 
                        class="input" 
                        v-model="modifyForm.company" 
                        placeholder="请重新选择拜访对象"
                    />
                </view>
                
                <view class="form-item" v-if="needModifyFields.includes('reason')">
                    <text class="label">来访事由</text>
                    <picker 
                        mode="selector" 
                        :range="reasonOptions" 
                        :value="reasonIndex"
                        @change="onReasonChange"
                    >
                        <view class="picker">{{ modifyForm.reason || '请选择来访事由' }}</view>
                    </picker>
                </view>
            </view>
            
            <view class="action-buttons">
                <button class="btn btn-submit" @click="resubmit">重新提交</button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            rejectReason: '',
            modifyGuide: '',
            form: {
                name: '',
                phone: '',
                company: '',
                reason: ''
            },
            modifyForm: {
                company: '',
                reason: ''
            },
            needModifyFields: [],
            reasonOptions: ['商务洽谈', '项目对接', '技术交流', '会议拜访', '其他'],
            reasonIndex: -1
        }
    },
    onLoad(options) {
        if (options.id) {
            this.loadRejectDetail(options.id)
        }
    },
    methods: {
        loadRejectDetail(id) {
            // TODO: 从API加载驳回详情
            // 模拟数据
            this.rejectReason = '拜访对象错误，请选择正确的企业/部门'
            this.modifyGuide = '请通过搜索功能查找正确的拜访对象，确保企业名称准确'
            this.needModifyFields = ['company']
            this.form = {
                name: '长江',
                phone: '18888888888',
                company: '错误企业',
                reason: '商务洽谈'
            }
            this.modifyForm.company = this.form.company
            this.modifyForm.reason = this.form.reason
        },
        onReasonChange(e) {
            this.reasonIndex = e.detail.value
            this.modifyForm.reason = this.reasonOptions[e.detail.value]
        },
        resubmit() {
            // 校验修改后的信息
            if (this.needModifyFields.includes('company') && !this.modifyForm.company) {
                uni.showToast({
                    title: '请修改拜访对象',
                    icon: 'none'
                })
                return
            }
            
            if (this.needModifyFields.includes('reason') && !this.modifyForm.reason) {
                uni.showToast({
                    title: '请选择来访事由',
                    icon: 'none'
                })
                return
            }
            
            uni.showModal({
                title: '确认',
                content: '确认重新提交申请？',
                success: (res) => {
                    if (res.confirm) {
                        this.doResubmit()
                    }
                }
            })
        },
        doResubmit() {
            uni.showLoading({
                title: '提交中...'
            })
            
            // TODO: 调用API重新提交
            setTimeout(() => {
                uni.hideLoading()
                uni.showToast({
                    title: '提交成功',
                    icon: 'success'
                })
                setTimeout(() => {
                    uni.redirectTo({
                        url: '/pages/visitor/progress?no=' + this.form.applicationNo
                    })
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
    padding: 30rpx;
}

.reject-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.1);
}

.reject-header {
    margin-bottom: 40rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #F0F0F0;
}

.reject-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #FF3B30;
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.reject-reason-section, .modify-guide-section {
    margin-bottom: 40rpx;
    padding: 30rpx;
    background: #FFF3CD;
    border-radius: 12rpx;
    border-left: 4rpx solid #FF9500;
}

.reason-content, .guide-content {
    margin-top: 20rpx;
}

.reason-text, .guide-text {
    font-size: 28rpx;
    color: #856404;
    line-height: 1.6;
}

.original-info {
    margin-bottom: 40rpx;
    padding: 30rpx;
    background: #F8F8F8;
    border-radius: 12rpx;
}

.info-item {
    display: flex;
    padding: 16rpx 0;
    border-bottom: 1rpx solid #E0E0E0;
}

.info-item:last-child {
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

.modify-section {
    margin-bottom: 40rpx;
}

.form-item {
    margin-bottom: 30rpx;
}

.label {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 16rpx;
}

.input, .picker {
    width: 100%;
    padding: 24rpx;
    background: #f8f8f8;
    border-radius: 12rpx;
    font-size: 28rpx;
    box-sizing: border-box;
}

.picker {
    color: #333;
}

.action-buttons {
    margin-top: 40rpx;
}

.btn {
    width: 100%;
    padding: 28rpx;
    border-radius: 12rpx;
    font-size: 32rpx;
    border: none;
}

.btn-submit {
    background: #007AFF;
    color: #fff;
}
</style>




