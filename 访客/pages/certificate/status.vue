<template>
	<view class="container">
		<view class="status-section">
			<view class="status-title">凭证状态详情</view>
			
			<view class="status-card">
				<view class="status-item">
					<text class="status-label">凭证状态</text>
					<view class="status-value-wrapper">
						<text class="status-value" :class="statusClass">{{ statusText }}</text>
					</view>
				</view>
				
				<view class="status-item">
					<text class="status-label">生效时间</text>
					<text class="status-value">{{ startTime }}</text>
				</view>
				
				<view class="status-item">
					<text class="status-label">失效时间</text>
					<text class="status-value" :class="{ warning: isExpiringSoon }">
						{{ endTime }}
						<text class="expire-tip" v-if="isExpiringSoon">（24小时内到期）</text>
					</text>
				</view>
				
				<view class="status-item">
					<text class="status-label">剩余有效期</text>
					<text class="status-value">{{ remainingTime }}</text>
				</view>
			</view>
		</view>
		
		<view class="permission-section">
			<view class="section-title">权限信息</view>
			
			<view class="permission-card">
				<view class="permission-item">
					<text class="permission-label">人脸识别权限</text>
					<text class="permission-value" :class="faceStatusClass">{{ faceStatusText }}</text>
				</view>
				
				<view class="permission-item">
					<text class="permission-label">二维码权限</text>
					<text class="permission-value" :class="qrStatusClass">{{ qrStatusText }}</text>
				</view>
				
				<view class="permission-item">
					<text class="permission-label">门禁权限</text>
					<text class="permission-value" :class="accessStatusClass">{{ accessStatusText }}</text>
				</view>
			</view>
		</view>
		
		<view class="card-section" v-if="cardInfo">
			<view class="section-title">制卡信息</view>
			
			<view class="card-info">
				<view class="card-item">
					<text class="card-label">制卡状态</text>
					<text class="card-value" :class="cardStatusClass">{{ cardInfo.status }}</text>
				</view>
				
				<view class="card-item" v-if="cardInfo.effectiveTime">
					<text class="card-label">卡片生效时间</text>
					<text class="card-value">{{ cardInfo.effectiveTime }}</text>
				</view>
				
				<view class="card-item" v-if="cardInfo.expireTime">
					<text class="card-label">卡片失效时间</text>
					<text class="card-value">{{ cardInfo.expireTime }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { formatDateTime, isExpiringSoon } from '@/utils/validator.js'
	import request from '@/utils/request.js'
	
	export default {
		data() {
			return {
				status: 'active',
				startTime: '',
				endTime: '',
				faceStatus: 'activated',
				qrStatus: 'active',
				accessStatus: 'active',
				cardInfo: null
			}
		},
		computed: {
			statusText() {
				const map = {
					active: '有效',
					expired: '已失效',
					pending: '待激活'
				}
				return map[this.status] || '未知'
			},
			statusClass() {
				return {
					active: this.status === 'active',
					expired: this.status === 'expired',
					pending: this.status === 'pending'
				}
			},
			isExpiringSoon() {
				return this.endTime && isExpiringSoon(this.endTime)
			},
			remainingTime() {
				if (!this.endTime || this.status === 'expired') {
					return '已失效'
				}
				
				const now = new Date()
				const end = new Date(this.endTime)
				const diff = end - now
				
				if (diff <= 0) {
					return '已失效'
				}
				
				const days = Math.floor(diff / (1000 * 60 * 60 * 24))
				const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
				
				if (days > 0) {
					return `${days}天${hours}小时`
				} else {
					return `${hours}小时`
				}
			},
			faceStatusText() {
				const map = {
					activated: '已激活',
					unbound: '未绑定',
					expired: '已失效'
				}
				return map[this.faceStatus] || '未知'
			},
			faceStatusClass() {
				return {
					activated: this.faceStatus === 'activated',
					unbound: this.faceStatus === 'unbound',
					expired: this.faceStatus === 'expired'
				}
			},
			qrStatusText() {
				return this.qrStatus === 'active' ? '已激活' : '已失效'
			},
			qrStatusClass() {
				return {
					active: this.qrStatus === 'active',
					expired: this.qrStatus === 'expired'
				}
			},
			accessStatusText() {
				return this.accessStatus === 'active' ? '已激活' : '已失效'
			},
			accessStatusClass() {
				return {
					active: this.accessStatus === 'active',
					expired: this.accessStatus === 'expired'
				}
			},
			cardStatusClass() {
				if (!this.cardInfo) return {}
				return {
					made: this.cardInfo.status === '已制卡',
					unmade: this.cardInfo.status === '未制卡',
					expired: this.cardInfo.status === '已失效'
				}
			}
		},
		onLoad() {
			this.loadStatus()
		},
		methods: {
			async loadStatus() {
				try {
					// TODO: 调用接口获取状态信息
					// const res = await request.get('/certificate/status')
					
					// 模拟数据
					this.status = 'active'
					this.startTime = formatDateTime(new Date())
					const endDate = new Date()
					endDate.setDate(endDate.getDate() + 30)
					this.endTime = formatDateTime(endDate)
					this.faceStatus = 'activated'
					this.qrStatus = 'active'
					this.accessStatus = 'active'
					
					this.cardInfo = {
						status: '已制卡',
						effectiveTime: this.startTime,
						expireTime: this.endTime
					}
				} catch (error) {
					console.error('加载状态失败', error)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.status-section,
	.permission-section,
	.card-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.status-title,
	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 30rpx;
		padding-bottom: 20rpx;
		border-bottom: 2rpx solid #f0f0f0;
	}
	
	.status-card,
	.permission-card,
	.card-info {
		.status-item,
		.permission-item,
		.card-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 25rpx 0;
			border-bottom: 1rpx solid #f0f0f0;
			
			&:last-child {
				border-bottom: none;
			}
			
			.status-label,
			.permission-label,
			.card-label {
				font-size: 28rpx;
				color: #666;
			}
			
			.status-value,
			.permission-value,
			.card-value {
				font-size: 28rpx;
				color: #333;
				font-weight: 500;
				
				&.active {
					color: #52c41a;
				}
				
				&.expired {
					color: #f5222d;
				}
				
				&.pending {
					color: #faad14;
				}
				
				&.warning {
					color: #faad14;
				}
				
				&.activated {
					color: #52c41a;
				}
				
				&.unbound {
					color: #999;
				}
				
				&.made {
					color: #1890ff;
				}
				
				&.unmade {
					color: #999;
				}
				
				.expire-tip {
					font-size: 24rpx;
					margin-left: 10rpx;
				}
			}
		}
	}
</style>



