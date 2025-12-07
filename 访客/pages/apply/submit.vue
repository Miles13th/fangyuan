<template>
	<view class="container">
		<view class="info-section">
			<view class="info-title">申请信息确认</view>
			<view class="info-list">
				<view class="info-item">
					<text class="info-label">申请单号</text>
					<view class="info-value-wrapper">
						<text class="info-value">{{ orderNo }}</text>
						<text class="btn-copy" @click="copyOrderNo">复制</text>
					</view>
				</view>
				<view class="info-item">
					<text class="info-label">访客姓名</text>
					<text class="info-value">{{ visitorInfo.name }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">手机号码</text>
					<text class="info-value">{{ visitorInfo.phone }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">拜访对象</text>
					<text class="info-value">{{ visitorInfo.company }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">来访事由</text>
					<text class="info-value">{{ visitorInfo.reason }}</text>
				</view>
				<view class="info-item" v-if="visitorInfo.enterTime">
					<text class="info-label">预计进入时间</text>
					<text class="info-value">{{ visitorInfo.enterTime }}</text>
				</view>
				<view class="info-item" v-if="visitorInfo.leaveTime">
					<text class="info-label">预计离开时间</text>
					<text class="info-value">{{ visitorInfo.leaveTime }}</text>
				</view>
				<view class="info-item" v-if="companionCount > 0">
					<text class="info-label">随行人员</text>
					<text class="info-value">{{ companionCount }}人</text>
				</view>
			</view>
		</view>
		
		<view class="submit-section">
			<button class="btn-submit" @click="handleSubmit" :loading="submitting">
				确认提交
			</button>
		</view>
	</view>
</template>

<script>
	import { generateOrderNo } from '@/utils/validator.js'
	import { getVisitorInfo, saveOrderNo } from '@/utils/storage.js'
	import request from '@/utils/request.js'
	
	export default {
		data() {
			return {
				orderNo: '',
				visitorInfo: {},
				companionCount: 0,
				submitting: false
			}
		},
		onLoad() {
			this.initData()
		},
		methods: {
			initData() {
				const info = getVisitorInfo()
				this.visitorInfo = info
				this.companionCount = info.companions ? info.companions.length : 0
				this.orderNo = generateOrderNo()
			},
			copyOrderNo() {
				uni.setClipboardData({
					data: this.orderNo,
					success: () => {
						uni.showToast({
							title: '复制成功',
							icon: 'success'
						})
					}
				})
			},
			async handleSubmit() {
				if (this.submitting) return
				
				this.submitting = true
				
				try {
					const submitData = {
						orderNo: this.orderNo,
						...this.visitorInfo
					}
					
					// TODO: 调用提交接口
					// const res = await request.post('/visitor/submit', submitData)
					
					// 模拟提交
					await new Promise(resolve => setTimeout(resolve, 1500))
					
					// 保存申请单号
					saveOrderNo(this.orderNo)
					
					uni.showToast({
						title: '提交成功',
						icon: 'success'
					})
					
					setTimeout(() => {
						uni.redirectTo({
							url: '/pages/apply/progress?orderNo=' + this.orderNo
						})
					}, 1500)
				} catch (error) {
					console.error('提交失败', error)
					uni.showToast({
						title: '提交失败，请重试',
						icon: 'none'
					})
				} finally {
					this.submitting = false
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.info-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.info-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 30rpx;
		padding-bottom: 20rpx;
		border-bottom: 2rpx solid #f0f0f0;
	}
	
	.info-list {
		.info-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx 0;
			border-bottom: 1rpx solid #f0f0f0;
			
			&:last-child {
				border-bottom: none;
			}
			
			.info-label {
				font-size: 28rpx;
				color: #666;
			}
			
			.info-value {
				font-size: 28rpx;
				color: #333;
				font-weight: 500;
			}
			
			.info-value-wrapper {
				display: flex;
				align-items: center;
				
				.info-value {
					margin-right: 20rpx;
				}
				
				.btn-copy {
					font-size: 24rpx;
					color: #1890ff;
					padding: 8rpx 20rpx;
					background: #e6f7ff;
					border-radius: 8rpx;
				}
			}
		}
	}
	
	.submit-section {
		padding: 40rpx 30rpx;
	}
	
	.btn-submit {
		width: 100%;
		height: 88rpx;
		line-height: 88rpx;
		background: #1890ff;
		color: #fff;
		border-radius: 44rpx;
		font-size: 32rpx;
		font-weight: bold;
		border: none;
	}
</style>



