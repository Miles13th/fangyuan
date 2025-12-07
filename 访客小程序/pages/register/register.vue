<template>
    <view class="container">
        <view class="form-card">
            <view class="form-title">访客登记</view>
            
            <view class="form-item">
                <text class="label">姓名</text>
                <input class="input" v-model="form.name" placeholder="请输入访客姓名" />
            </view>
            
            <view class="form-item">
                <text class="label">手机号</text>
                <input class="input" v-model="form.phone" type="number" placeholder="请输入手机号" />
            </view>
            
            <view class="form-item">
                <text class="label">访问事由</text>
                <textarea class="textarea" v-model="form.reason" placeholder="请输入访问事由" />
            </view>
            
            <view class="form-item">
                <text class="label">被访人</text>
                <input class="input" v-model="form.host" placeholder="请输入被访人姓名" />
            </view>
            
            <view class="form-item">
                <text class="label">访问时间</text>
                <picker mode="date" :value="form.date" @change="onDateChange">
                    <view class="picker">{{ form.date || '请选择日期' }}</view>
                </picker>
            </view>
            
            <button class="submit-btn" @click="submit">提交登记</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            form: {
                name: '',
                phone: '',
                reason: '',
                host: '',
                date: ''
            }
        }
    },
    onLoad() {
        const today = new Date()
        this.form.date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    },
    methods: {
        onDateChange(e) {
            this.form.date = e.detail.value
        },
        submit() {
            if (!this.form.name || !this.form.phone || !this.form.host) {
                uni.showToast({
                    title: '请填写完整信息',
                    icon: 'none'
                })
                return
            }
            
            // TODO: 提交到API
            uni.showToast({
                title: '登记成功',
                icon: 'success'
            })
            
            setTimeout(() => {
                uni.navigateBack()
            }, 1500)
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

.form-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.form-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 40rpx;
    text-align: center;
}

.form-item {
    margin-bottom: 40rpx;
}

.label {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 20rpx;
}

.input, .textarea {
    width: 100%;
    padding: 24rpx;
    background: #f8f8f8;
    border-radius: 12rpx;
    font-size: 28rpx;
    box-sizing: border-box;
}

.textarea {
    min-height: 200rpx;
}

.picker {
    padding: 24rpx;
    background: #f8f8f8;
    border-radius: 12rpx;
    font-size: 28rpx;
    color: #333;
}

.submit-btn {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    border-radius: 50rpx;
    padding: 28rpx;
    font-size: 32rpx;
    margin-top: 40rpx;
    border: none;
}

.submit-btn:active {
    opacity: 0.8;
}
</style>

