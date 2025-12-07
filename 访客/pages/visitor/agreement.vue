<template>
	<view class="container">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar">
			<view class="nav-back" @click="goBack">
				<view class="back-icon-wrapper">
					<image 
						class="back-icon" 
						src="/static/icons/back-arrow.svg"
						mode="aspectFit"
					/>
				</view>
			</view>
		</view>
		
		<!-- 标题区域 -->
		<view class="nav-title-section">
			<view class="title-wrapper">
				<text class="wave-icon">👋</text>
				<text class="welcome-text">欢迎来到</text>
			</view>
			<text class="main-title">海汇港访客系统</text>
		</view>
		
		<!-- Banner 图片区域 -->
		<view class="banner-section">
			<image 
				class="banner-image" 
				src="/static/images/532a3c2e88a5fcfaba112810bca1ed15ce3a4e24.png"
				mode="aspectFill"
				@error="handleImageError"
			/>
		</view>
		
		<!-- 访客须知部分 -->
		<view class="notice-section">
			<text class="notice-title">访客须知</text>
			<view class="notice-content">
				<text class="notice-text">
					1. 访客小程序申请需提供您本人照片，收集的照片仅供生成电子门禁卡、人脸识别等功能使用。
					<text class="highlight-text">您若选择不提供照片，请直接到前台登记办理人工登记。</text>
					【照片存储于办公楼宿舍系统中并严格保密，在您访问期结束后，系统将会自动删除照片文件】
				</text>
				<text class="notice-text-en">
					Please upload a photo to access the Visitor System. This photo can only be used for creating your E-pass, which allows you to apply for visits and pass facial recognition turnstiles. You can always take other entry options by checking-in at the reception desk. We are committed to protect visitors' privacy. Your photo will be confidentially stored in our servers. 【The system will automatically delete the photo metadata when you finish your visit.】
				</text>
			</view>
		</view>
		
		<!-- 协议复选框 -->
		<view class="agreement-checkbox">
			<view class="checkbox-wrapper" @click="toggleAgreement">
				<view class="checkbox" :class="{ checked: agreed }">
					<image 
						v-if="agreed"
						class="check-icon" 
						src="/static/icons/check.svg"
						mode="aspectFit"
					/>
				</view>
				<view class="checkbox-text">
					<text>我已阅读并同意</text>
					<text class="link-text" @click.stop="goToPrivacy">《访客隐私协议》</text>
				</view>
			</view>
		</view>
		
		<!-- 底部按钮 -->
		<view class="footer-section">
			<button 
				class="confirm-btn" 
				:class="{ disabled: !agreed }"
				:disabled="!agreed"
				@click="handleConfirm"
			>
				<view class="btn-content">
					<text class="btn-text-cn">我已充分知情，同意上传照片</text>
					<text class="btn-text-en">Apply for a visit</text>
				</view>
			</button>
		</view>
		
		<!-- 底部指示器 -->
		<view class="bottom-indicator">
			<view class="indicator-bar"></view>
		</view>
	</view>
</template>

<script>
	import { saveAgreementStatus } from '@/utils/storage.js'
	
	export default {
		data() {
			return {
				agreed: false
			}
		},
		methods: {
			handleImageError() {
				console.log('Banner图片加载失败，请检查 /static/images/532a3c2e88a5fcfaba112810bca1ed15ce3a4e24.png 是否存在')
			},
			goBack() {
				const pages = getCurrentPages()
				if (pages.length > 1) {
					uni.navigateBack({
						fail: () => {
							uni.switchTab({
								url: '/pages/index/index'
							})
						}
					})
				} else {
					uni.switchTab({
						url: '/pages/index/index'
					})
				}
			},
			toggleAgreement() {
				this.agreed = !this.agreed
			},
			goToPrivacy() {
				uni.showToast({
					title: '隐私协议详情页开发中',
					icon: 'none'
				})
			},
			handleConfirm() {
				if (!this.agreed) {
					uni.showToast({
						title: '请先同意协议条款',
						icon: 'none',
						duration: 2000
					})
					return
				}
				
				try {
					saveAgreementStatus(true)
					uni.switchTab({
						url: '/pages/visitor/visitor-info',
						success: () => {
							console.log('跳转成功到访客信息页面')
						},
						fail: (err) => {
							console.error('跳转失败:', err)
							uni.showToast({
								title: '跳转失败，请重试',
								icon: 'none',
								duration: 2000
							})
						}
					})
				} catch (error) {
					console.error('保存协议状态失败:', error)
					uni.showToast({
						title: '操作失败，请重试',
						icon: 'none'
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	/* ==================== 容器 ==================== */
	.container {
		width: 375px;
		min-height: 812px;
		background: #fff;
		position: relative;
		padding-bottom: 34px;
		overflow-x: hidden;
		overflow-y: auto;
		margin: 0 auto;
	}
	
	/* ==================== 导航栏 ==================== */
	.custom-navbar {
		position: absolute;
		top: 45px;
		left: 0;
		right: 0;
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		height: 44px;
		background: transparent;
		
		.nav-back {
			width: 32px;
			height: 32px;
			
			.back-icon-wrapper {
				width: 32px;
				height: 32px;
				background: rgba(153, 153, 153, 0.6);
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;
				
				.back-icon {
					width: 22px;
					height: 22px;
				}
			}
		}
	}
	
	/* ==================== 标题区域 ==================== */
	.nav-title-section {
		position: absolute;
		left: 55px;
		top: 108px;
		width: 311.667px;
		height: 36px;
		z-index: 1001;
		
		.title-wrapper {
			position: absolute;
			left: -40px;
			top: -8px;
			display: flex;
			align-items: center;
			gap: 4px;
			width: 107px;
			height: 32px;
			
			.wave-icon {
				font-size: 24px;
				line-height: 32px;
			}
			
			.welcome-text {
				font-size: 14px;
				font-weight: 400;
				color: #2a2a2a;
				line-height: 24px;
			}
		}
		
		.main-title {
			position: absolute;
			left: 62px;
			top: -13px;
			font-size: 24px;
			font-weight: 500;
			color: #1a1a1a;
			line-height: 36px;
		}
	}
	
	/* ==================== Banner 图片 ==================== */
	.banner-section {
		position: absolute;
		left: 16px;
		top: 154px;
		width: 343px;
		height: 290px;
		border-radius: 8px;
		overflow: hidden;
		z-index: 1;
		
		.banner-image {
			position: absolute;
			left: 4px;
			top: 0;
			width: 534px;
			height: 290px;
			object-fit: cover;
			object-position: 12px 65px;
		}
	}
	
	/* ==================== 访客须知 ==================== */
	.notice-section {
		/* 仅作为包裹容器，不参与定位，子元素按 Figma 绝对定位到屏幕坐标 */
		position: static;
		
		/* 标题：Figma top-[349px] */
		.notice-title {
			position: absolute;
			left: 16px;
			top: 349px;
			display: block;
			font-size: 16px;
			font-weight: bold;
			color: #000;
			line-height: normal;
		}
		
		/* 正文块：Figma top-[504.5px]，height 245，竖直居中 */
		.notice-content {
			position: absolute;
			left: 16px;
			top: 504.5px;
			width: 343px;
			height: 245px;
			display: flex;
			flex-direction: column;
			justify-content: center;
			transform: translateY(-50%);
			
			.notice-text {
				display: block;
				font-size: 12px;
				font-weight: 400;
				color: #000;
				line-height: 20px;
				text-align: justify;
				margin-bottom: 0;
				word-wrap: break-word;
				white-space: normal;
				
				.highlight-text {
					color: #48b1eb;
					font-weight: 400;
				}
			}
			
			.notice-text-en {
				display: block;
				font-size: 12px;
				font-weight: 400;
				color: #000;
				line-height: 20px;
				text-align: justify;
				margin-top: 0;
				word-wrap: break-word;
				white-space: normal;
			}
		}
	}
	
	/* ==================== 协议复选框 ==================== */
	.agreement-checkbox {
		position: absolute;
		left: 82px;
		top: 675px; /* 根据Figma设计定位 */
		width: 210px;
		height: 24px;
		z-index: 3;
		
		.checkbox-wrapper {
			display: flex;
			align-items: center;
			
			.checkbox {
				width: 14px;
				height: 14px;
				border: 2px solid #48b1eb;
				border-radius: 4px;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-right: 16px;
				flex-shrink: 0;
				box-sizing: border-box;
				
				&.checked {
					background: #48b1eb;
					
					.check-icon {
						width: 10px;
						height: 10px;
					}
				}
			}
			
			.checkbox-text {
				font-size: 14px;
				font-weight: 400;
				color: #364153;
				line-height: 20px;
				
				.link-text {
					color: #48b1eb;
					text-decoration: underline;
					text-underline-position: from-font;
				}
			}
		}
	}
	
	/* ==================== 底部按钮 ==================== */
	.footer-section {
		position: absolute;
		left: 0;
		top: 704px; /* 根据Figma设计定位 */
		width: 375px;
		padding: 1px 24px 22px;
		box-sizing: border-box;
		z-index: 4;
		
		.confirm-btn {
			width: 100%;
			height: 56px;
			background: #48b1eb;
			border-radius: 28px;
			border: none;
			padding: 0;
			position: relative;
			
			.btn-content {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				height: 44px;
				padding-top: 7px;
			}
			
			.btn-text-cn {
				font-size: 14px;
				font-weight: 400;
				color: #fff;
				line-height: 24px;
				margin-bottom: 0;
			}
			
			.btn-text-en {
				font-size: 12px;
				font-weight: 400;
				color: #fff;
				line-height: 20px;
				opacity: 0.9;
				margin-top: 0;
			}
			
			&.disabled {
				background: #d9d9d9;
				
				.btn-text-cn,
				.btn-text-en {
					color: #999;
				}
			}
		}
	}
	
	/* ==================== 底部指示器 ==================== */
	.bottom-indicator {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		height: 34px;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		
		.indicator-bar {
			width: 128px;
			height: 4px;
			background: #101828;
			border-radius: 2px;
		}
	}
</style>