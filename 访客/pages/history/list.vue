<template>
	<view class="container">
		<!-- 顶部标签页 -->
		<view class="tab-section">
			<view 
				class="tab-item" 
				:class="{ active: currentTab === 'all' }"
				@click="switchTab('all')"
			>
				<text>全部记录</text>
			</view>
			<view 
				class="tab-item" 
				:class="{ active: currentTab === 'in-progress' }"
				@click="switchTab('in-progress')"
			>
				<text>进行中</text>
			</view>
			<view 
				class="tab-item" 
				:class="{ active: currentTab === 'completed' }"
				@click="switchTab('completed')"
			>
				<text>已完成</text>
			</view>
		</view>
		
		<!-- 记录列表 -->
		<view class="list-section">
			<view 
				class="record-card" 
				v-for="(item, index) in filteredList" 
				:key="index"
				@click="goToDetail(item)"
			>
				<!-- 卡片头部：日期和状态 -->
				<view class="card-header">
					<view class="date-info">
						<text class="date-icon">📅</text>
						<text class="date-text">{{ item.date }}</text>
					</view>
					<view class="status-badge" :class="getStatusClass(item.status)">
						<text>{{ getStatusText(item.status) }}</text>
					</view>
				</view>
				
				<!-- 卡片内容 -->
				<view class="card-content">
					<view class="info-row">
						<text class="info-label">到访人</text>
						<text class="info-value">{{ item.visitorName }}</text>
					</view>
					<view class="info-row">
						<text class="info-label">到访人电话</text>
						<text class="info-value">{{ item.visitorPhone }}</text>
					</view>
					<view class="info-row">
						<text class="info-label">访问企业</text>
						<text class="info-value">{{ item.company }}</text>
					</view>
					<view class="info-row">
						<text class="info-label">访问时效</text>
						<text class="info-value">{{ item.validityPeriod }}</text>
					</view>
				</view>
				
				<!-- 重新申请按钮（仅已驳回状态显示） -->
				<view class="card-footer" v-if="item.status === 'rejected'">
					<view class="btn-reapply" @click.stop="handleReapply(item)">
						<text>重新申请</text>
					</view>
				</view>
			</view>
			
			<!-- 空状态 -->
			<view class="empty-state" v-if="filteredList.length === 0">
				<text class="empty-text">暂无记录</text>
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
				currentTab: 'all',
				historyList: [],
				page: 1,
				pageSize: 10,
				hasMore: true
			}
		},
		computed: {
			filteredList() {
				if (this.currentTab === 'all') {
					return this.historyList
				} else if (this.currentTab === 'in-progress') {
					// 进行中：未签退、审批中、可通行
					return this.historyList.filter(item => {
						return ['not-signed-out', 'approving', 'passable'].includes(item.status)
					})
				} else if (this.currentTab === 'completed') {
					// 已完成：已驳回、已失效
					return this.historyList.filter(item => {
						return ['rejected', 'expired'].includes(item.status)
					})
				}
				return []
			}
		},
		onLoad() {
			this.loadHistory()
		},
		onPullDownRefresh() {
			this.page = 1
			this.historyList = []
			this.loadHistory()
		},
		onReachBottom() {
			if (this.hasMore) {
				this.loadMore()
			}
		},
		methods: {
			switchTab(tab) {
				this.currentTab = tab
			},
			async loadHistory() {
				try {
					uni.showLoading({
						title: '加载中...'
					})
					
					// TODO: 调用接口获取历史记录
					// const res = await request.get('/visitor/history', {
					// 	page: this.page,
					// 	pageSize: this.pageSize
					// })
					
					// 模拟数据
					const mockData = this.generateMockData()
					
					if (this.page === 1) {
						this.historyList = mockData
					} else {
						this.historyList = [...this.historyList, ...mockData]
					}
					
					this.hasMore = mockData.length === this.pageSize
					
					uni.hideLoading()
					uni.stopPullDownRefresh()
				} catch (error) {
					console.error('加载历史记录失败', error)
					uni.hideLoading()
					uni.stopPullDownRefresh()
				}
			},
			generateMockData() {
				const list = []
				const now = new Date()
				const statuses = ['not-signed-out', 'approving', 'rejected', 'expired']
				
				for (let i = 0; i < this.pageSize; i++) {
					const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)
					const status = statuses[i % statuses.length]
					
					list.push({
						id: i + 1,
						date: formatDateTime(date, 'YYYY/MM/DD'),
						visitorName: '张华',
						visitorPhone: '18888888888',
						company: '信息中心',
						validityPeriod: '2025/05/23 12:00-14:00',
						status: status,
						orderNo: `FK${formatDateTime(date, 'YYYYMMDD')}${String(i).padStart(7, '0')}`
					})
				}
				return list
			},
			loadMore() {
				if (!this.hasMore) return
				this.page++
				this.loadHistory()
			},
			getStatusText(status) {
				const map = {
					'not-signed-out': '未签退',
					'approving': '审批中',
					'passable': '可通行',
					'rejected': '已驳回',
					'expired': '已失效'
				}
				return map[status] || '未知'
			},
			getStatusClass(status) {
				return {
					'not-signed-out': status === 'not-signed-out',
					'approving': status === 'approving',
					'passable': status === 'passable',
					'rejected': status === 'rejected',
					'expired': status === 'expired'
				}
			},
			goToDetail(item) {
				uni.navigateTo({
					url: `/pages/history/detail?orderNo=${item.orderNo}&status=${item.status}`
				})
			},
			handleReapply(item) {
				uni.showModal({
					title: '重新申请',
					content: '确定要重新申请该访客记录吗？',
					success: (res) => {
						if (res.confirm) {
							// TODO: 调用重新申请接口
							uni.navigateTo({
								url: '/pages/visitor/agreement'
							})
						}
					}
				})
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
	
	.tab-section {
		display: flex;
		background: #fff;
		border-bottom: 1rpx solid #e5e5e5;
		
		.tab-item {
			flex: 1;
			text-align: center;
			padding: 30rpx 0;
			font-size: 28rpx;
			color: #666;
			position: relative;
			
			&.active {
				color: #1890ff;
				font-weight: bold;
				
				&::after {
					content: '';
					position: absolute;
					bottom: 0;
					left: 50%;
					transform: translateX(-50%);
					width: 60rpx;
					height: 4rpx;
					background: #1890ff;
				}
			}
		}
	}
	
	.list-section {
		padding: 20rpx;
	}
	
	.record-card {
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
				
				&.not-signed-out {
					background: #52c41a;
					color: #fff;
				}
				
				&.approving {
					background: #1890ff;
					color: #fff;
				}
				
				&.passable {
					background: #52c41a;
					color: #fff;
				}
				
				&.rejected {
					background: #f5222d;
					color: #fff;
				}
				
				&.expired {
					background: #d9d9d9;
					color: #666;
				}
			}
		}
		
		.card-content {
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
		
		.card-footer {
			margin-top: 30rpx;
			padding-top: 20rpx;
			border-top: 1rpx solid #f0f0f0;
			
			.btn-reapply {
				text-align: center;
				padding: 15rpx 0;
				
				text {
					font-size: 26rpx;
					color: #1890ff;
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

