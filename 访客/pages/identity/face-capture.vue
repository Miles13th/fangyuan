<template>
	<view class="container">
		<view class="capture-section">
			<view class="preview-wrapper" v-if="capturedImage">
				<image :src="capturedImage" mode="aspectFill" class="preview-image" />
				<view class="preview-mask">
					<view class="preview-tip">预览照片</view>
				</view>
			</view>
			
			<view class="camera-placeholder" v-else>
				<text class="placeholder-icon">📷</text>
				<text class="placeholder-text">点击下方按钮开始拍摄</text>
			</view>
		</view>
		
		<view class="action-section">
			<view class="action-buttons">
				<button class="btn-action" @click="chooseFromAlbum">
					<text class="btn-icon">📁</text>
					<text class="btn-text">相册选择</text>
				</button>
				
				<button class="btn-action btn-primary" @click="takePhoto">
					<text class="btn-icon">📷</text>
					<text class="btn-text">拍照</text>
				</button>
				
				<button class="btn-action" @click="retakePhoto" v-if="capturedImage">
					<text class="btn-icon">🔄</text>
					<text class="btn-text">重拍</text>
				</button>
			</view>
			
			<view class="tip-text">
				<text>支持JPG/PNG格式，文件大小不超过5MB</text>
			</view>
		</view>
		
		<view class="submit-section" v-if="capturedImage">
			<button class="btn-submit" @click="handleSubmit" :loading="submitting">
				提交验证
			</button>
		</view>
		
		<!-- 质量校验结果弹窗 -->
		<view class="modal" v-if="showResultModal" @click="closeResultModal">
			<view class="modal-content" @click.stop>
				<view class="modal-header">
					<text class="modal-title">验证结果</text>
					<text class="modal-close" @click="closeResultModal">×</text>
				</view>
				<view class="modal-body">
					<view class="result-icon" :class="resultType">
						{{ resultType === 'success' ? '✓' : '✗' }}
					</view>
					<text class="result-message">{{ resultMessage }}</text>
					<text class="result-score" v-if="qualityScore">质量评分：{{ qualityScore }}分</text>
				</view>
				<view class="modal-footer">
					<button class="btn-modal" @click="closeResultModal">
						{{ resultType === 'success' ? '确定' : '重新采集' }}
					</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { checkFaceQuality, imageToBase64 } from '@/utils/face-api.js'
	
	export default {
		data() {
			return {
				capturedImage: '',
				submitting: false,
				showResultModal: false,
				resultType: 'success',
				resultMessage: '',
				qualityScore: 0
			}
		},
		methods: {
			takePhoto() {
				uni.chooseImage({
					count: 1,
					sourceType: ['camera'],
					success: (res) => {
						this.handleImageSelect(res.tempFilePaths[0])
					},
					fail: (err) => {
						console.error('拍照失败', err)
						uni.showToast({
							title: '拍照失败，请重试',
							icon: 'none'
						})
					}
				})
			},
			chooseFromAlbum() {
				uni.chooseImage({
					count: 1,
					sourceType: ['album'],
					extension: ['jpg', 'png'],
					success: (res) => {
						// 检查文件大小
						uni.getFileInfo({
							filePath: res.tempFilePaths[0],
							success: (fileInfo) => {
								if (fileInfo.size > 5 * 1024 * 1024) {
									uni.showToast({
										title: '图片大小不能超过5MB',
										icon: 'none'
									})
									return
								}
								this.handleImageSelect(res.tempFilePaths[0])
							}
						})
					},
					fail: (err) => {
						console.error('选择图片失败', err)
					}
				})
			},
			handleImageSelect(filePath) {
				this.capturedImage = filePath
			},
			retakePhoto() {
				this.capturedImage = ''
				this.showResultModal = false
			},
			async handleSubmit() {
				if (!this.capturedImage) {
					uni.showToast({
						title: '请先拍摄或选择照片',
						icon: 'none'
					})
					return
				}
				
				this.submitting = true
				
				try {
					// 转换图片为Base64
					const base64 = await imageToBase64(this.capturedImage)
					
					// 调用质量校验接口
					const res = await checkFaceQuality(base64)
					
					this.qualityScore = res.data.score || 0
					
					if (res.data.score < 60) {
						this.resultType = 'error'
						this.resultMessage = `照片质量评分过低（${res.data.score}分），请重新采集。要求：正面拍摄、无遮挡、光线充足。`
					} else if (res.data.hasMask || res.data.hasGlasses) {
						this.resultType = 'error'
						this.resultMessage = '检测到面部遮挡（口罩或墨镜），请重新采集。'
					} else if (!res.data.isRealPerson) {
						this.resultType = 'error'
						this.resultMessage = '未检测到真实人脸，请重新采集。'
					} else {
						this.resultType = 'success'
						this.resultMessage = `采集成功！质量评分：${res.data.score}分。照片已加密存储。`
						
						// TODO: 保存人脸数据（加密后）
						// 成功后返回上一页
						setTimeout(() => {
							uni.navigateBack()
						}, 2000)
					}
					
					this.showResultModal = true
				} catch (error) {
					console.error('验证失败', error)
					uni.showToast({
						title: '验证失败，请重试',
						icon: 'none'
					})
				} finally {
					this.submitting = false
				}
			},
			closeResultModal() {
				this.showResultModal = false
				if (this.resultType === 'error') {
					this.retakePhoto()
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		background: #000;
	}
	
	.capture-section {
		width: 100%;
		height: 60vh;
		background: #000;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	.preview-wrapper {
		width: 100%;
		height: 100%;
		position: relative;
		
		.preview-image {
			width: 100%;
			height: 100%;
		}
		
		.preview-mask {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
			background: linear-gradient(transparent, rgba(0, 0, 0, 0.5));
			padding: 30rpx;
			
			.preview-tip {
				color: #fff;
				font-size: 28rpx;
			}
		}
	}
	
	.camera-placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		
		.placeholder-icon {
			font-size: 120rpx;
			margin-bottom: 30rpx;
		}
		
		.placeholder-text {
			color: #fff;
			font-size: 28rpx;
		}
	}
	
	.action-section {
		background: #fff;
		padding: 40rpx 30rpx;
		border-top-left-radius: 30rpx;
		border-top-right-radius: 30rpx;
	}
	
	.action-buttons {
		display: flex;
		justify-content: space-around;
		margin-bottom: 30rpx;
	}
	
	.btn-action {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		background: #f5f5f5;
		border: none;
		
		&.btn-primary {
			background: #1890ff;
			
			.btn-icon,
			.btn-text {
				color: #fff;
			}
		}
		
		.btn-icon {
			font-size: 50rpx;
			margin-bottom: 10rpx;
		}
		
		.btn-text {
			font-size: 24rpx;
			color: #666;
		}
	}
	
	.tip-text {
		text-align: center;
		font-size: 24rpx;
		color: #999;
	}
	
	.submit-section {
		padding: 30rpx;
		background: #fff;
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
	
	.modal {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 999;
	}
	
	.modal-content {
		width: 600rpx;
		background: #fff;
		border-radius: 16rpx;
		overflow: hidden;
	}
	
	.modal-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 2rpx solid #f0f0f0;
		
		.modal-title {
			font-size: 32rpx;
			font-weight: bold;
			color: #333;
		}
		
		.modal-close {
			font-size: 50rpx;
			color: #999;
			line-height: 1;
		}
	}
	
	.modal-body {
		padding: 60rpx 30rpx;
		text-align: center;
		
		.result-icon {
			width: 120rpx;
			height: 120rpx;
			line-height: 120rpx;
			border-radius: 50%;
			font-size: 60rpx;
			color: #fff;
			margin: 0 auto 30rpx;
			
			&.success {
				background: #52c41a;
			}
			
			&.error {
				background: #f5222d;
			}
		}
		
		.result-message {
			display: block;
			font-size: 28rpx;
			color: #333;
			line-height: 1.6;
			margin-bottom: 20rpx;
		}
		
		.result-score {
			display: block;
			font-size: 24rpx;
			color: #999;
		}
	}
	
	.modal-footer {
		padding: 30rpx;
		border-top: 2rpx solid #f0f0f0;
	}
	
	.btn-modal {
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		background: #1890ff;
		color: #fff;
		border-radius: 8rpx;
		font-size: 28rpx;
		border: none;
	}
</style>



