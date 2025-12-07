<template>
	<view class="container">
		<view class="message-section">
			<view class="message-header">
				<text class="message-title">{{ message.title }}</text>
				<text class="message-time">{{ message.time }}</text>
			</view>
			
			<view class="message-content">
				<text>{{ message.content }}</text>
			</view>
			
			<view class="message-info" v-if="message.orderNo">
				<view class="info-item">
					<text class="info-label">申请单号</text>
					<text class="info-value">{{ message.orderNo }}</text>
					<text class="btn-copy" @click="copyOrderNo">复制</text>
				</view>
			</view>
			
			<view class="message-actions" v-if="message.type === 'audit_rejected'">
				<button class="btn-action" @click="goToModify">修改信息</button>
			</view>
			
			<view class="message-actions" v-if="message.type === 'audit_approved'">
				<button class="btn-action" @click="goToCertificate">查看凭证</button>
			</view>
			
			<view class="message-actions" v-if="message.type === 'remind' && message.subType === 'expire'">
				<button class="btn-action" @click="goToRenew">立即续期</button>
			</view>
		</view>
	</view>
</template>

<script>
	import { copyToClipboard } from '@/utils/storage.js'
	import request from '@/utils/request.js'
	
	export default {
		data() {
			return {
				messageId: '',
				message: {}
			}
		},
		onLoad(options) {
			if (options.id) {
				this.messageId = options.id
				this.loadDetail()
			}
		},
		methods: {
			async loadDetail() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取消息详情
					// const res = await request.get('/message/detail', { id: this.messageId })
					
					// 模拟数据
					this.message = {
						id: this.messageId,
						type: 'audit_approved',
						title: '审核通过通知',
						content: '您的访客申请已通过公司审核和物业审核，通行凭证已生成。您可以查看通行凭证并使用二维码进入。',
						time: '2024-05-01 10:30:00',
						orderNo: 'FK202405011234567'
					}
					
					// 标记为已读
					// await request.post('/message/read', { id: this.messageId })
					
					uni.hideLoading()
				} catch (error) {
					console.error('加载消息详情失败', error)
					uni.hideLoading()
				}
			},
			copyOrderNo() {
				if (this.message.orderNo) {
					copyToClipboard(this.message.orderNo)
				}
			},
			goToModify() {
				uni.navigateTo({
					url: '/pages/visitor/visitor-info?modify=true'
				})
			},
			goToCertificate() {
				uni.navigateTo({
					url: '/pages/certificate/qrcode'
				})
			},
			goToRenew() {
				uni.showToast({
					title: '续期功能开发中',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.message-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 40rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.message-header {
		margin-bottom: 40rpx;
		padding-bottom: 30rpx;
		border-bottom: 2rpx solid #f0f0f0;
		
		.message-title {
			display: block;
			font-size: 36rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 15rpx;
		}
		
		.message-time {
			display: block;
			font-size: 24rpx;
			color: #999;
		}
	}
	
	.message-content {
		font-size: 28rpx;
		color: #666;
		line-height: 1.8;
		margin-bottom: 40rpx;
	}
	
	.message-info {
		margin-bottom: 40rpx;
		padding: 30rpx;
		background: #f5f5f5;
		border-radius: 8rpx;
		
		.info-item {
			display: flex;
			align-items: center;
			
			.info-label {
				font-size: 26rpx;
				color: #666;
				margin-right: 20rpx;
			}
			
			.info-value {
				font-size: 26rpx;
				color: #333;
				font-weight: 500;
				flex: 1;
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
	
	.message-actions {
		margin-top: 40rpx;
		
		.btn-action {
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
	}
</style>



