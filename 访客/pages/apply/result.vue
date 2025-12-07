<template>
	<view class="container">
		<view class="result-section">
			<view class="result-icon" :class="resultType">
				<text class="icon-text">{{ resultIcon }}</text>
			</view>
			<view class="result-title">{{ resultTitle }}</view>
			<view class="result-message">{{ resultMessage }}</view>
		</view>
		
		<view class="info-section" v-if="orderInfo">
			<view class="section-title">申请信息</view>
			<view class="info-list">
				<view class="info-item">
					<text class="info-label">申请单号</text>
					<view class="info-value-wrapper">
						<text class="info-value">{{ orderInfo.orderNo }}</text>
						<text class="btn-copy" @click="copyOrderNo">复制</text>
					</view>
				</view>
				<view class="info-item">
					<text class="info-label">访客姓名</text>
					<text class="info-value">{{ orderInfo.visitorName }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">申请时间</text>
					<text class="info-value">{{ orderInfo.applyTime }}</text>
				</view>
			</view>
		</view>
		
		<view class="reject-section" v-if="resultType === 'rejected' && rejectReason">
			<view class="section-title">驳回原因</view>
			<view class="reject-content">
				<text>{{ rejectReason }}</text>
			</view>
			<view class="reject-guide" v-if="rejectGuide">
				<view class="guide-title">修改指引：</view>
				<text>{{ rejectGuide }}</text>
			</view>
		</view>
		
		<view class="action-section">
			<button 
				class="btn-modify" 
				v-if="resultType === 'rejected'"
				@click="goToModify"
			>
				修改信息
			</button>
			<button 
				class="btn-resubmit" 
				v-if="resultType === 'rejected'"
				@click="handleResubmit"
			>
				重新提交
			</button>
			<button 
				class="btn-view" 
				v-if="resultType === 'approved'"
				@click="goToCertificate"
			>
				查看通行凭证
			</button>
			<button 
				class="btn-progress" 
				@click="goToProgress"
			>
				查看审核进度
			</button>
		</view>
	</view>
</template>

<script>
	import { copyToClipboard } from '@/utils/storage.js'
	import request from '@/utils/request.js'
	
	export default {
		data() {
			return {
				orderNo: '',
				resultType: 'pending',
				resultTitle: '',
				resultMessage: '',
				rejectReason: '',
				rejectGuide: '',
				orderInfo: null
			}
		},
		computed: {
			resultIcon() {
				const map = {
					approved: '✓',
					rejected: '✗',
					pending: '...'
				}
				return map[this.resultType] || '...'
			}
		},
		onLoad(options) {
			if (options.orderNo) {
				this.orderNo = options.orderNo
			}
			if (options.type) {
				this.resultType = options.type
			}
			this.loadResult()
		},
		methods: {
			async loadResult() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取审核结果
					// const res = await request.get('/visitor/result', { orderNo: this.orderNo })
					
					// 模拟数据
					if (this.resultType === 'approved') {
						this.resultTitle = '审核通过'
						this.resultMessage = '恭喜！您的访客申请已通过审核，通行凭证已生成。'
						this.rejectReason = ''
						this.rejectGuide = ''
					} else if (this.resultType === 'rejected') {
						this.resultTitle = '审核驳回'
						this.resultMessage = '很抱歉，您的访客申请未通过审核。'
						this.rejectReason = '拜访对象错误，请重新选择正确的拜访对象。'
						this.rejectGuide = '请检查并修改拜访对象信息，确保选择正确的企业或部门。'
					} else {
						this.resultTitle = '审核中'
						this.resultMessage = '您的申请正在审核中，请耐心等待。'
					}
					
					this.orderInfo = {
						orderNo: this.orderNo || 'FK202405011234567',
						visitorName: '张三',
						applyTime: '2024-05-01 10:00:00'
					}
					
					uni.hideLoading()
				} catch (error) {
					console.error('加载审核结果失败', error)
					uni.hideLoading()
				}
			},
			copyOrderNo() {
				if (this.orderInfo && this.orderInfo.orderNo) {
					copyToClipboard(this.orderInfo.orderNo)
				}
			},
			goToModify() {
				// tabbar页面需要使用switchTab，但switchTab不支持参数
				// 使用本地存储传递参数
				uni.setStorageSync('modifyVisitorInfo', {
					modify: true,
					orderNo: this.orderNo
				})
				uni.switchTab({
					url: '/pages/visitor/visitor-info'
				})
			},
			async handleResubmit() {
				uni.showModal({
					title: '确认重新提交',
					content: '确定要重新提交申请吗？',
					success: async (res) => {
						if (res.confirm) {
							try {
								uni.showLoading({
									title: '提交中...'
								})
								
								// TODO: 调用重新提交接口
								// await request.post('/visitor/resubmit', { orderNo: this.orderNo })
								
								// 模拟提交
								await new Promise(resolve => setTimeout(resolve, 1500))
								
								uni.hideLoading()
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
								uni.hideLoading()
								uni.showToast({
									title: '提交失败，请重试',
									icon: 'none'
								})
							}
						}
					}
				})
			},
			goToCertificate() {
				uni.navigateTo({
					url: '/pages/certificate/qrcode'
				})
			},
			goToProgress() {
				uni.navigateTo({
					url: '/pages/apply/progress?orderNo=' + this.orderNo
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.result-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 60rpx 40rpx;
		text-align: center;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.result-icon {
		width: 120rpx;
		height: 120rpx;
		line-height: 120rpx;
		border-radius: 50%;
		margin: 0 auto 30rpx;
		font-size: 60rpx;
		color: #fff;
		
		&.approved {
			background: #52c41a;
		}
		
		&.rejected {
			background: #f5222d;
		}
		
		&.pending {
			background: #faad14;
		}
		
		.icon-text {
			display: block;
		}
	}
	
	.result-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 20rpx;
	}
	
	.result-message {
		font-size: 28rpx;
		color: #666;
		line-height: 1.6;
	}
	
	.info-section,
	.reject-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.section-title {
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
			padding: 25rpx 0;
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
	
	.reject-content {
		font-size: 28rpx;
		color: #f5222d;
		line-height: 1.6;
		margin-bottom: 30rpx;
		padding: 20rpx;
		background: #fff1f0;
		border-radius: 8rpx;
	}
	
	.reject-guide {
		font-size: 26rpx;
		color: #666;
		line-height: 1.6;
		padding: 20rpx;
		background: #fffbe6;
		border-radius: 8rpx;
		
		.guide-title {
			font-weight: bold;
			margin-bottom: 10rpx;
		}
	}
	
	.action-section {
		padding: 30rpx;
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}
	
	.btn-modify,
	.btn-resubmit,
	.btn-view,
	.btn-progress {
		width: 100%;
		height: 88rpx;
		line-height: 88rpx;
		border-radius: 44rpx;
		font-size: 32rpx;
		font-weight: bold;
		border: none;
	}
	
	.btn-modify {
		background: #fff;
		color: #1890ff;
		border: 2rpx solid #1890ff;
	}
	
	.btn-resubmit,
	.btn-view {
		background: #1890ff;
		color: #fff;
	}
	
	.btn-progress {
		background: #f5f5f5;
		color: #666;
	}
</style>

