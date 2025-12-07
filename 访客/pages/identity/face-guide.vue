<template>
	<view class="container">
		<view class="guide-content">
			<view class="guide-title">人脸采集指引</view>
			<view class="guide-subtitle">请仔细阅读以下指引，确保采集质量</view>
			
			<view class="guide-item">
				<view class="guide-icon">📷</view>
				<view class="guide-text">
					<text class="guide-label">正面拍摄</text>
					<text class="guide-desc">请保持正面面对镜头，不要侧脸或低头</text>
				</view>
			</view>
			
			<view class="guide-item">
				<view class="guide-icon">👁️</view>
				<view class="guide-text">
					<text class="guide-label">无遮挡</text>
					<text class="guide-desc">请确保面部无口罩、墨镜等遮挡物</text>
				</view>
			</view>
			
			<view class="guide-item">
				<view class="guide-icon">💡</view>
				<view class="guide-text">
					<text class="guide-label">光线充足</text>
					<text class="guide-desc">请在光线充足的环境下拍摄，避免逆光或过暗</text>
				</view>
			</view>
			
			<view class="guide-item">
				<view class="guide-icon">😊</view>
				<view class="guide-text">
					<text class="guide-label">表情自然</text>
					<text class="guide-desc">请保持自然表情，眼睛睁开，嘴巴闭合</text>
				</view>
			</view>
		</view>
		
		<view class="countdown-section" v-if="countdown > 0">
			<view class="countdown-text">请阅读{{ countdown }}秒后继续</view>
		</view>
		
		<view class="button-section">
			<button 
				class="btn-start" 
				:disabled="countdown > 0"
				:class="{ disabled: countdown > 0 }"
				@click="startCapture"
			>
				{{ countdown > 0 ? `等待 ${countdown} 秒` : '开始采集' }}
			</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				countdown: 5
			}
		},
		onLoad() {
			this.startCountdown()
		},
		methods: {
			startCountdown() {
				const timer = setInterval(() => {
					this.countdown--
					if (this.countdown <= 0) {
						clearInterval(timer)
					}
				}, 1000)
			},
			startCapture() {
				if (this.countdown > 0) {
					return
				}
				
				uni.navigateTo({
					url: '/pages/identity/face-capture'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		background: linear-gradient(180deg, #1890ff 0%, #f5f5f5 20%);
		padding: 40rpx 30rpx;
	}
	
	.guide-content {
		background: #fff;
		border-radius: 16rpx;
		padding: 40rpx;
		margin-bottom: 40rpx;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
	}
	
	.guide-title {
		font-size: 40rpx;
		font-weight: bold;
		color: #333;
		text-align: center;
		margin-bottom: 15rpx;
	}
	
	.guide-subtitle {
		font-size: 26rpx;
		color: #999;
		text-align: center;
		margin-bottom: 50rpx;
	}
	
	.guide-item {
		display: flex;
		align-items: flex-start;
		margin-bottom: 40rpx;
		
		&:last-child {
			margin-bottom: 0;
		}
		
		.guide-icon {
			font-size: 60rpx;
			margin-right: 30rpx;
			flex-shrink: 0;
		}
		
		.guide-text {
			flex: 1;
			
			.guide-label {
				display: block;
				font-size: 32rpx;
				font-weight: bold;
				color: #333;
				margin-bottom: 10rpx;
			}
			
			.guide-desc {
				display: block;
				font-size: 26rpx;
				color: #666;
				line-height: 1.6;
			}
		}
	}
	
	.countdown-section {
		text-align: center;
		margin-bottom: 40rpx;
		
		.countdown-text {
			font-size: 28rpx;
			color: #1890ff;
			font-weight: bold;
		}
	}
	
	.button-section {
		padding: 0 20rpx;
	}
	
	.btn-start {
		width: 100%;
		height: 88rpx;
		line-height: 88rpx;
		background: #1890ff;
		color: #fff;
		border-radius: 44rpx;
		font-size: 32rpx;
		font-weight: bold;
		border: none;
		
		&.disabled {
			background: #ccc;
			color: #999;
		}
	}
</style>



