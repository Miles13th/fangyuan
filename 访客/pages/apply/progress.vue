<template>
	<view class="container">
		<!-- 访客信息区域 -->
		<view class="info-section">
			<view class="section-header">
				<text>访客信息</text>
			</view>
			<view class="info-content">
				<view class="info-item">
					<text class="info-label">联系方式</text>
					<text class="info-value">{{ visitorInfo.contact }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">到访开始时间</text>
					<text class="info-value">{{ visitorInfo.startTime }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">到访结束时间</text>
					<text class="info-value">{{ visitorInfo.endTime }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问企业</text>
					<text class="info-value">{{ visitorInfo.company }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问姓名</text>
					<text class="info-value">{{ visitorInfo.visitedName }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问事由</text>
					<text class="info-value">{{ visitorInfo.reason }}</text>
				</view>
			</view>
		</view>
		
		<!-- 访客照片区域 -->
		<view class="photo-section">
			<view class="section-header">
				<text>访客照片</text>
			</view>
			<view class="photo-content">
				<image 
					:src="visitorInfo.photo" 
					mode="aspectFill"
					class="visitor-photo"
					@error="handleImageError"
				/>
				<view class="photo-line"></view>
			</view>
		</view>
		
		<!-- 底部进度条 -->
		<view class="progress-bar-section">
			<view 
				class="progress-step" 
				v-for="(step, index) in progressSteps" 
				:key="index"
				:class="{ active: step.active, completed: step.completed }"
			>
				<view class="step-icon-wrapper">
					<view class="step-icon" v-if="step.completed">
						<text class="check-icon">✓</text>
					</view>
					<view class="step-icon" v-else>
						<text class="step-number">{{ step.number }}</text>
					</view>
					<view class="step-line-connector" v-if="index < progressSteps.length - 1"></view>
				</view>
				<view class="step-info">
					<text class="step-title">{{ step.title }}</text>
					<text class="step-time" v-if="step.time">{{ step.time }}</text>
					<text class="step-detail" v-if="step.showDetail">详情</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { getOrderNo, copyToClipboard } from '@/utils/storage.js'
	import request from '@/utils/request.js'
	import { formatDateTime } from '@/utils/validator.js'
	
	export default {
		data() {
			return {
				orderNo: '',
				currentStatus: 'approving',
				visitorInfo: {
					contact: '',
					startTime: '',
					endTime: '',
					company: '',
					visitedName: '',
					reason: '',
					photo: ''
				},
				progressSteps: [
					{
						number: 1,
						title: '开始审批',
						time: '',
						active: false,
						completed: true,
						showDetail: false
					},
					{
						number: 2,
						title: '企业审批',
						time: '',
						active: true,
						completed: false,
						showDetail: false
					},
					{
						number: 3,
						title: '物业审批',
						time: '',
						active: false,
						completed: false,
						showDetail: true
					},
					{
						number: 4,
						title: '审批通过',
						time: '',
						active: false,
						completed: false,
						showDetail: true
					}
				]
			}
		},
		onLoad(options) {
			if (options.orderNo) {
				this.orderNo = options.orderNo
			} else {
				this.orderNo = getOrderNo()
			}
			this.loadProgress()
		},
		onShow() {
			this.loadProgress()
		},
		methods: {
			async loadProgress() {
				if (!this.orderNo) {
					uni.showToast({
						title: '未找到申请单号',
						icon: 'none'
					})
					return
				}
				
				try {
					// TODO: 调用接口获取审核进度和访客信息
					// const res = await request.get('/visitor/progress', { orderNo: this.orderNo })
					
					// 模拟数据
					this.visitorInfo = {
						contact: '11777777777',
						startTime: '2025/11/12 12:00',
						endTime: '2025/11/12 16:00',
						company: '小花科技',
						visitedName: '德华',
						reason: '开会',
						photo: '' // 需要设置实际照片路径
					}
					
					// 更新进度步骤
					this.updateProgressSteps({
						startTime: '2025/11/03 13:00',
						companyTime: '2025/11/03 13:03',
						propertyStatus: 'pending',
						approvedStatus: 'pending'
					})
				} catch (error) {
					console.error('加载进度失败', error)
				}
			},
			updateProgressSteps(data) {
				// 更新开始审批步骤
				if (data.startTime) {
					// 格式化时间显示：2025/11/03 13:00
					this.progressSteps[0].time = data.startTime
				}
				
				// 更新企业审批步骤
				if (data.companyTime) {
					this.progressSteps[1].time = data.companyTime
				}
				
				// 更新物业审批步骤
				if (data.propertyStatus === 'approved') {
					this.progressSteps[2].completed = true
					this.progressSteps[2].active = false
					this.progressSteps[2].time = data.propertyTime
					this.progressSteps[2].showDetail = false
					this.progressSteps[3].active = true
				} else if (data.propertyStatus === 'rejected') {
					this.currentStatus = 'rejected'
				}
				
				// 更新审批通过步骤
				if (data.approvedStatus === 'approved') {
					this.progressSteps[3].completed = true
					this.progressSteps[3].active = false
					this.progressSteps[3].time = data.approvedTime
					this.progressSteps[3].showDetail = false
					this.currentStatus = 'approved'
				}
			},
			handleImageError() {
				console.error('访客照片加载失败')
				// 可以设置默认图片
				this.visitorInfo.photo = '/static/default-avatar.png'
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		background: #f5f5f5;
		padding: 20rpx;
		padding-bottom: 200rpx;
	}
	
	.info-section,
	.photo-section {
		background: #fff;
		border-radius: 16rpx;
		overflow: hidden;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.section-header {
		background: #1890ff;
		padding: 25rpx 30rpx;
		
		text {
			font-size: 28rpx;
			color: #fff;
			font-weight: 500;
		}
	}
	
	.info-content {
		padding: 30rpx;
		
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
				flex-shrink: 0;
				width: 200rpx;
			}
			
			.info-value {
				font-size: 28rpx;
				color: #333;
				flex: 1;
				text-align: right;
			}
		}
	}
	
	.photo-content {
		padding: 30rpx;
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		
		.visitor-photo {
			width: 100%;
			max-width: 600rpx;
			height: 600rpx;
			border-radius: 8rpx;
			background: #f5f5f5;
		}
		
		.photo-line {
			position: absolute;
			bottom: 150rpx;
			left: 30rpx;
			right: 30rpx;
			height: 2rpx;
			border-top: 2rpx dashed #1890ff;
		}
		
		.photo-placeholder {
			width: 100%;
			max-width: 600rpx;
			height: 600rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			background: #f5f5f5;
			border-radius: 8rpx;
			
			.placeholder-text {
				font-size: 28rpx;
				color: #999;
			}
		}
	}
	
	.progress-bar-section {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background: #fff;
		padding: 30rpx 20rpx;
		box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}
	
	.progress-step {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		
		.step-icon-wrapper {
			position: relative;
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-bottom: 15rpx;
			
			.step-icon {
				width: 60rpx;
				height: 60rpx;
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #d9d9d9;
				color: #666;
				font-size: 28rpx;
				font-weight: bold;
				position: relative;
				z-index: 2;
				
				.check-icon {
					color: #fff;
					font-size: 32rpx;
				}
				
				.step-number {
					color: #666;
				}
			}
			
			.step-line-connector {
				position: absolute;
				left: calc(50% + 30rpx);
				top: 50%;
				right: -50%;
				height: 2rpx;
				background: #e5e5e5;
				transform: translateY(-50%);
				z-index: 1;
			}
		}
		
		.step-info {
			display: flex;
			flex-direction: column;
			align-items: center;
			
			.step-title {
				font-size: 24rpx;
				color: #666;
				margin-bottom: 8rpx;
				text-align: center;
			}
			
			.step-time {
				font-size: 22rpx;
				color: #999;
				margin-bottom: 4rpx;
				text-align: center;
				line-height: 1.4;
			}
			
			.step-detail {
				font-size: 22rpx;
				color: #1890ff;
				text-align: center;
			}
		}
		
		&.active {
			.step-icon {
				background: #1890ff;
				
				.step-number {
					color: #fff;
				}
			}
			
			.step-title {
				color: #1890ff;
				font-weight: bold;
			}
		}
		
		&.completed {
			.step-icon {
				background: #1890ff;
			}
			
			.step-title {
				color: #333;
			}
		}
		
		&:last-child {
			.step-line-connector {
				display: none;
			}
		}
	}
</style>


