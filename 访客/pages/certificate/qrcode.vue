<template>
	<view class="container">
		<view class="certificate-card">
			<!-- 欢迎横幅 -->
			<view class="welcome-banner">
				<text class="welcome-text">{{ certificate.company }}欢迎您！</text>
			</view>
			
			<!-- 访客信息 -->
			<view class="info-section">
				<view class="info-row">
					<text class="info-label">访客姓名</text>
					<text class="info-value">{{ certificate.visitorName }}</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访客人数</text>
					<text class="info-value">{{ certificate.visitorCount }}人</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访问时间</text>
					<text class="info-value">{{ certificate.visitTime }}</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访问企业</text>
					<text class="info-value">{{ certificate.company }}</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访问姓名</text>
					<text class="info-value">{{ certificate.visitedName || 'XXXX' }}</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访问事由</text>
					<text class="info-value">{{ certificate.reason }}</text>
				</view>
				
				<view class="info-row">
					<text class="info-label">访问楼层</text>
					<view class="info-value-wrapper">
						<text class="info-value">{{ certificate.floor }}</text>
						<view class="floor-badge">1</view>
					</view>
				</view>
			</view>
			
			<!-- 二维码区域 -->
			<view class="qrcode-section">
				<canvas 
					canvas-id="qrcode" 
					class="qrcode-canvas"
					:style="{ width: qrcodeSize + 'rpx', height: qrcodeSize + 'rpx' }"
				></canvas>
			</view>
		</view>
		
		<!-- 底部说明 -->
		<view class="notice-section">
			<text class="notice-text">可直接使用人脸识别进入，如人脸识别失败，请用二维码扫描</text>
		</view>
		
		<!-- 确认按钮 -->
		<view class="action-section">
			<button class="btn-confirm" @click="handleConfirm">确认</button>
		</view>
	</view>
</template>

<script>
	import { formatDateTime } from '@/utils/validator.js'
	import request from '@/utils/request.js'
	
	export default {
		data() {
			return {
				certificateId: '',
				orderNo: '',
				qrcodeSize: 400,
				certificate: {
					visitorName: '',
					visitorCount: 0,
					visitTime: '',
					company: '',
					visitedName: '',
					reason: '',
					floor: ''
				},
				refreshTimer: null
			}
		},
		onLoad(options) {
			if (options.id) {
				this.certificateId = options.id
			}
			if (options.orderNo) {
				this.orderNo = options.orderNo
			}
			this.loadCertificate()
			this.startAutoRefresh()
		},
		onUnload() {
			this.stopAutoRefresh()
		},
		methods: {
			async loadCertificate() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取凭证详情
					// const res = await request.get('/certificate/detail', { 
					// 	id: this.certificateId,
					// 	orderNo: this.orderNo
					// })
					
					// 模拟数据
					this.certificate = {
						visitorName: '刘德华',
						visitorCount: 3,
						visitTime: '2017/06/03 12:30-2017/06/03 18:30',
						company: '南京积生活电子商务有限公司',
						visitedName: 'XXXX',
						reason: '开会',
						floor: '7楼'
					}
					
					this.generateQRCode()
					uni.hideLoading()
				} catch (error) {
					console.error('加载凭证失败', error)
					uni.hideLoading()
					uni.showToast({
						title: '加载失败，请重试',
						icon: 'none'
					})
				}
			},
			generateQRCode() {
				// TODO: 使用二维码生成库生成二维码
				// 这里需要引入二维码生成库，如 uQRCode
				const qrData = JSON.stringify({
					orderNo: this.orderNo || 'FK202405011234567',
					visitorName: this.certificate.visitorName,
					timestamp: Date.now()
				})
				
				// 使用uni-app的canvas绘制二维码
				// 实际项目中需要使用二维码生成库
				const ctx = uni.createCanvasContext('qrcode', this)
				ctx.clearRect(0, 0, this.qrcodeSize, this.qrcodeSize)
				ctx.setFillStyle('#000000')
				ctx.fillRect(0, 0, this.qrcodeSize, this.qrcodeSize)
				ctx.draw()
			},
			startAutoRefresh() {
				// 每1分钟刷新一次二维码
				this.refreshTimer = setInterval(() => {
					this.refreshQRCode()
				}, 60000)
			},
			stopAutoRefresh() {
				if (this.refreshTimer) {
					clearInterval(this.refreshTimer)
					this.refreshTimer = null
				}
			},
			refreshQRCode() {
				this.generateQRCode()
			},
			handleConfirm() {
				uni.showToast({
					title: '已确认',
					icon: 'success'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		background: #f5f5f5;
		padding: 20rpx;
		padding-bottom: 40rpx;
	}
	
	.certificate-card {
		background: #fff;
		border-radius: 16rpx;
		padding: 0;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		overflow: hidden;
	}
	
	.welcome-banner {
		background: #f5f5f5;
		padding: 25rpx 30rpx;
		text-align: center;
		border-radius: 8rpx;
		margin: 20rpx;
		margin-bottom: 30rpx;
		
		.welcome-text {
			font-size: 26rpx;
			color: #333;
		}
	}
	
	.info-section {
		padding: 0 30rpx 30rpx;
		
		.info-row {
			display: flex;
			align-items: center;
			margin-bottom: 25rpx;
			
			&:last-child {
				margin-bottom: 0;
			}
			
			.info-label {
				font-size: 28rpx;
				color: #666;
				width: 160rpx;
				flex-shrink: 0;
			}
			
			.info-value {
				font-size: 28rpx;
				color: #333;
				flex: 1;
			}
			
			.info-value-wrapper {
				flex: 1;
				display: flex;
				align-items: center;
				position: relative;
				
				.info-value {
					flex: 1;
				}
				
				.floor-badge {
					width: 36rpx;
					height: 36rpx;
					line-height: 36rpx;
					text-align: center;
					background: #faad14;
					color: #fff;
					border-radius: 6rpx;
					font-size: 22rpx;
					margin-left: 10rpx;
					flex-shrink: 0;
				}
			}
		}
	}
	
	.qrcode-section {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 60rpx 30rpx;
		background: #fff;
		
		.qrcode-canvas {
			background: #fff;
			border: 1rpx solid #f0f0f0;
			border-radius: 8rpx;
		}
	}
	
	.notice-section {
		padding: 30rpx 0;
		text-align: center;
		
		.notice-text {
			font-size: 26rpx;
			color: #f5222d;
			line-height: 1.6;
		}
	}
	
	.action-section {
		padding: 0;
		
		.btn-confirm {
			width: 100%;
			height: 88rpx;
			line-height: 88rpx;
			background: #1890ff;
			color: #fff;
			border-radius: 44rpx;
			font-size: 32rpx;
			font-weight: bold;
			border: none;
			
			&:active {
				background: #096dd9;
			}
		}
	}
</style>


