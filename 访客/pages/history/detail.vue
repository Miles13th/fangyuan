<template>
	<view class="container">
		<!-- 访客信息区域 -->
		<view class="info-section">
			<view class="section-header">
				<text>访客信息</text>
			</view>
			<view class="info-content">
				<view class="info-item" v-if="detail.name">
					<text class="info-label">姓名</text>
					<text class="info-value">{{ detail.name }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">联系方式</text>
					<text class="info-value">{{ detail.contact }}</text>
				</view>
				<view class="info-item" v-if="detail.companion">
					<text class="info-label">随行人员</text>
					<text class="info-value">{{ detail.companion }}</text>
				</view>
				<view class="info-item" v-if="detail.companionContact">
					<text class="info-label">联系方式</text>
					<text class="info-value">{{ detail.companionContact }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">到访开始时间</text>
					<text class="info-value">{{ detail.startTime }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">到访结束时间</text>
					<text class="info-value">{{ detail.endTime }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问企业</text>
					<text class="info-value">{{ detail.company }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问姓名</text>
					<text class="info-value">{{ detail.visitedName }}</text>
				</view>
				<view class="info-item">
					<text class="info-label">访问事由</text>
					<text class="info-value">{{ detail.reason }}</text>
				</view>
				<view class="info-item" v-if="detail.status === 'expired' && detail.signOutTime">
					<text class="info-label">访客签退时间</text>
					<view class="info-value-wrapper">
						<text class="info-value">{{ detail.signOutTime }}</text>
						<view class="signout-badge">1</view>
					</view>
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
					v-if="detail.visitorPhoto"
					:src="detail.visitorPhoto" 
					mode="aspectFill"
					class="visitor-photo"
					@error="handleImageError"
				/>
				<view v-else class="photo-placeholder">
					<text class="placeholder-text">暂无照片</text>
				</view>
				<view class="photo-line" v-if="detail.visitorPhoto"></view>
			</view>
		</view>
		
		<!-- 驳回原因区域（仅已驳回状态显示） -->
		<view class="reject-section" v-if="detail.status === 'rejected'">
			<view class="reject-reason">
				<text class="reject-text">{{ rejectReasonText }}</text>
			</view>
		</view>
		
		<!-- 底部进度条 -->
		<view class="progress-bar-section" v-if="showProgressBar">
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
		
		<!-- 重新申请按钮（仅已驳回状态显示） -->
		<view class="action-section" v-if="detail.status === 'rejected' && !showProgressBar">
			<button class="btn-reapply" @click="handleReapply">重新申请</button>
		</view>
	</view>
</template>

<script>
	import request from '@/utils/request.js'
	import { formatDateTime } from '@/utils/validator.js'
	
	export default {
		data() {
			return {
				orderNo: '',
				statusFromUrl: '',
				detail: {
					name: '',
					contact: '',
					companion: '',
					companionContact: '',
					startTime: '',
					endTime: '',
					company: '',
					visitedName: '',
					reason: '',
					visitorPhoto: '',
					status: '',
					rejectNode: '',
					rejectReason: '',
					signOutTime: ''
				},
				progressSteps: []
			}
		},
		computed: {
			rejectReasonText() {
				if (this.detail.rejectNode && this.detail.rejectReason) {
					return `节点(${this.detail.rejectNode}): ${this.detail.rejectReason}`
				}
				return this.detail.rejectReason || '不通过原因xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
			},
			showProgressBar() {
				// 审批中、已通过等状态显示进度条
				return ['approving', 'approved'].includes(this.detail.status)
			}
		},
		onLoad(options) {
			if (options.orderNo) {
				this.orderNo = options.orderNo
			}
			if (options.status) {
				this.statusFromUrl = options.status
				// 根据状态设置导航栏标题
				this.setNavigationTitle(options.status)
			}
			this.loadDetail()
		},
		onShow() {
			// 如果状态变化，更新导航栏标题
			if (this.detail.status) {
				this.setNavigationTitle(this.detail.status)
			}
		},
		methods: {
			async loadDetail() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取详情
					// const res = await request.get('/visitor/detail', { orderNo: this.orderNo })
					
					// 模拟数据 - 根据订单号或状态参数判断
					// 可以从URL参数获取状态，或从接口数据获取
					const status = this.statusFromUrl || 'expired' // 可以是 'approving', 'approved', 'rejected', 'expired'
					
					this.detail = {
						name: '长江',
						contact: '18888888888',
						companion: '大海',
						companionContact: '11777777777',
						startTime: '2025/11/12 12:00',
						endTime: '2025/11/12 16:00',
						company: '小花科技',
						visitedName: '德华',
						reason: '开会',
						visitorPhoto: '', // 需要设置实际照片路径
						status: status,
						rejectNode: '审批职位',
						rejectReason: '不通过原因xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
						signOutTime: status === 'expired' ? '2025/11/12 16:30' : '',
						orderNo: this.orderNo
					}
					
					// 根据状态设置导航栏标题
					this.setNavigationTitle(status)
					
					// 根据状态初始化进度条
					this.initProgressSteps(status)
					
					uni.hideLoading()
				} catch (error) {
					console.error('加载详情失败', error)
					uni.hideLoading()
					uni.showToast({
						title: '加载失败，请重试',
						icon: 'none'
					})
				}
			},
			initProgressSteps(status) {
				if (status === 'approving') {
					// 审批中状态
					this.progressSteps = [
						{
							number: 1,
							title: '开始审批',
							time: '2025/11/03 13:00',
							active: false,
							completed: true,
							showDetail: false
						},
						{
							number: 2,
							title: '企业审批',
							time: '2025/11/03 13:03',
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
				} else if (status === 'approved') {
					// 已通过状态
					this.progressSteps = [
						{
							number: 1,
							title: '开始审批',
							time: '2025/11/03 13:00',
							active: false,
							completed: true,
							showDetail: false
						},
						{
							number: 2,
							title: '企业审批',
							time: '2025/11/03 13:03',
							active: false,
							completed: true,
							showDetail: false
						},
						{
							number: 3,
							title: '物业审批',
							time: '2025/11/03 13:10',
							active: false,
							completed: true,
							showDetail: false
						},
						{
							number: 4,
							title: '审批通过',
							time: '2025/11/03 13:15',
							active: false,
							completed: true,
							showDetail: false
						}
					]
				} else {
					this.progressSteps = []
				}
			},
			handleImageError() {
				console.error('访客照片加载失败')
				// 可以设置默认图片
				this.detail.visitorPhoto = '/static/default-avatar.png'
			},
			handleReapply() {
				uni.showModal({
					title: '重新申请',
					content: '确定要重新申请该访客记录吗？',
					success: (res) => {
						if (res.confirm) {
							// 跳转到访客协议页面，开始重新申请
							uni.navigateTo({
								url: '/pages/visitor/agreement'
							})
						}
					}
				})
			},
			setNavigationTitle(status) {
				// 根据状态动态设置导航栏标题
				const titleMap = {
					'approving': '审批中',
					'approved': '已通过',
					'rejected': '已驳回',
					'expired': '已失效'
				}
				const title = titleMap[status] || '申请详情'
				uni.setNavigationBarTitle({
					title: title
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
			
			.info-value-wrapper {
				flex: 1;
				display: flex;
				align-items: center;
				justify-content: flex-end;
				
				.info-value {
					flex: 1;
					text-align: right;
				}
				
				.signout-badge {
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
		
		.photo-line {
			position: absolute;
			bottom: 150rpx;
			left: 30rpx;
			right: 30rpx;
			height: 2rpx;
			border-top: 2rpx dashed #1890ff;
		}
	}
	
	.reject-section {
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		
		.reject-reason {
			.reject-text {
				font-size: 28rpx;
				color: #f5222d;
				line-height: 1.6;
				word-break: break-all;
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
				margin-bottom: 8rpx;
				text-align: center;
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
	
	.action-section {
		padding: 0;
		
		.btn-reapply {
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


