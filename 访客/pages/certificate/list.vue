<template>
	<view class="container">
		<!-- 凭证列表 -->
		<view class="certificate-list">
			<view 
				class="certificate-card" 
				v-for="(cert, index) in certificateList" 
				:key="index"
				@click="goToDetail(cert)"
			>
				<!-- 卡片头部：日期和状态 -->
				<view class="card-header">
					<view class="date-info">
						<text class="date-icon">📅</text>
						<text class="date-text">{{ cert.date }}</text>
					</view>
					<view class="status-badge" :class="cert.statusClass">
						<text>{{ cert.statusText }}</text>
					</view>
				</view>
				
				<!-- 卡片内容 -->
				<view class="card-content">
					<view class="content-left">
						<view class="info-row">
							<text class="info-label">到访人</text>
							<text class="info-value">{{ cert.visitorName }}</text>
						</view>
						<view class="info-row">
							<text class="info-label">到访人电话</text>
							<text class="info-value">{{ cert.visitorPhone }}</text>
						</view>
						<view class="info-row">
							<text class="info-label">访问企业</text>
							<text class="info-value">{{ cert.company }}</text>
						</view>
						<view class="info-row">
							<text class="info-label">访问时效</text>
							<text class="info-value">{{ cert.validityPeriod }}</text>
						</view>
					</view>
					<view class="content-right">
						<view class="qrcode-mini">
							<text class="qr-placeholder">QR</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 空状态 -->
			<view class="empty-state" v-if="certificateList.length === 0">
				<text class="empty-text">暂无凭证信息</text>
			</view>
		</view>
	</view>
</template>

<script>
	import request from '@/utils/request.js'
	import { formatDateTime } from '@/utils/validator.js'
	
	export default {
		data() {
			return {
				certificateList: []
			}
		},
		onLoad() {
			this.loadCertificateList()
		},
		onShow() {
			this.loadCertificateList()
		},
		methods: {
			async loadCertificateList() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取凭证列表
					// const res = await request.get('/certificate/list')
					
					// 模拟数据
					const now = new Date()
					const date1 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 15)
					const date2 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 10)
					
					this.certificateList = [
						{
							id: 1,
							date: formatDateTime(date1, 'YYYY/MM/DD'),
							visitorName: '张华',
							visitorPhone: '18888888888',
							company: '信息中心',
							validityPeriod: '2025/05/23 12:00-14:00',
							status: 'active',
							statusText: '可通行',
							statusClass: 'active',
							qrcode: '/static/qrcode/qr1.png',
							orderNo: 'FK202405011234567'
						},
						{
							id: 2,
							date: formatDateTime(date2, 'YYYY/MM/DD'),
							visitorName: '张华',
							visitorPhone: '18888888888',
							company: '研发部',
							validityPeriod: '2025/05/20 09:00-18:00',
							status: 'active',
							statusText: '可通行',
							statusClass: 'active',
							qrcode: '/static/qrcode/qr2.png',
							orderNo: 'FK202405011234568'
						}
					]
					
					uni.hideLoading()
				} catch (error) {
					console.error('加载凭证列表失败', error)
					uni.hideLoading()
					uni.showToast({
						title: '加载失败，请重试',
						icon: 'none'
					})
				}
			},
			goToDetail(cert) {
				uni.navigateTo({
					url: `/pages/certificate/qrcode?id=${cert.id}&orderNo=${cert.orderNo}`
				})
			},
			handleImageError(index) {
				console.error('二维码图片加载失败:', index)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		background: #f5f5f5;
		padding-bottom: 40rpx;
	}
	
	.certificate-list {
		padding: 20rpx;
	}
	
	.certificate-card {
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		
		.card-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 30rpx;
			padding-bottom: 20rpx;
			border-bottom: 1rpx solid #f0f0f0;
			
			.date-info {
				display: flex;
				align-items: center;
				gap: 10rpx;
				
				.date-icon {
					font-size: 28rpx;
				}
				
				.date-text {
					font-size: 28rpx;
					color: #333;
				}
			}
			
			.status-badge {
				padding: 8rpx 24rpx;
				border-radius: 8rpx;
				font-size: 24rpx;
				
				&.active {
					background: #52c41a;
					color: #fff;
				}
				
				&.expired {
					background: #f5f5f5;
					color: #999;
				}
				
				&.pending {
					background: #fffbe6;
					color: #faad14;
				}
			}
		}
		
		.card-content {
			display: flex;
			justify-content: space-between;
			gap: 30rpx;
			
			.content-left {
				flex: 1;
				
				.info-row {
					display: flex;
					align-items: center;
					margin-bottom: 20rpx;
					
					&:last-child {
						margin-bottom: 0;
					}
					
					.info-label {
						font-size: 26rpx;
						color: #666;
						width: 140rpx;
						flex-shrink: 0;
					}
					
					.info-value {
						font-size: 26rpx;
						color: #333;
						flex: 1;
					}
				}
			}
			
			.content-right {
				width: 150rpx;
				height: 150rpx;
				flex-shrink: 0;
				
				.qrcode-mini {
					width: 100%;
					height: 100%;
					background: #f5f5f5;
					border-radius: 8rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					
					.qr-placeholder {
						font-size: 24rpx;
						color: #999;
					}
				}
			}
		}
	}
	
	.empty-state {
		text-align: center;
		padding: 100rpx 0;
		
		.empty-text {
			font-size: 28rpx;
			color: #999;
		}
	}
</style>

