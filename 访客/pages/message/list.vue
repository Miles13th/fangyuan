<template>
	<view class="container">
		<view class="filter-section">
			<view class="filter-tabs">
				<view 
					class="filter-tab" 
					:class="{ active: currentTab === 'all' }"
					@click="switchTab('all')"
				>
					<text>全部</text>
				</view>
				<view 
					class="filter-tab" 
					:class="{ active: currentTab === 'audit' }"
					@click="switchTab('audit')"
				>
					<text>审核通知</text>
				</view>
				<view 
					class="filter-tab" 
					:class="{ active: currentTab === 'remind' }"
					@click="switchTab('remind')"
				>
					<text>提醒</text>
				</view>
				<view 
					class="filter-tab" 
					:class="{ active: currentTab === 'notice' }"
					@click="switchTab('notice')"
				>
					<text>系统通知</text>
				</view>
			</view>
		</view>
		
		<view class="message-list">
			<view 
				class="message-item" 
				v-for="(item, index) in filteredMessages" 
				:key="index"
				:class="{ unread: !item.read }"
				@click="goToDetail(item)"
			>
				<view class="message-dot" v-if="!item.read"></view>
				<view class="message-content">
					<view class="message-header">
						<text class="message-title">{{ item.title }}</text>
						<text class="message-time">{{ item.time }}</text>
					</view>
					<view class="message-body">
						<text class="message-text">{{ item.content }}</text>
					</view>
					<view class="message-footer" v-if="item.type === 'audit'">
						<text class="message-order">申请单号：{{ item.orderNo }}</text>
					</view>
				</view>
				<text class="message-arrow">></text>
			</view>
			
			<view class="empty-state" v-if="filteredMessages.length === 0">
				<text class="empty-text">暂无消息</text>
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
				messages: []
			}
		},
		computed: {
			filteredMessages() {
				if (this.currentTab === 'all') {
					return this.messages
				}
				return this.messages.filter(msg => {
					if (this.currentTab === 'audit') {
						return msg.type === 'audit_approved' || msg.type === 'audit_rejected'
					}
					return msg.type === this.currentTab
				})
			}
		},
		onLoad() {
			this.loadMessages()
		},
		onShow() {
			this.loadMessages()
		},
		onPullDownRefresh() {
			this.loadMessages()
		},
		methods: {
			switchTab(tab) {
				this.currentTab = tab
			},
			async loadMessages() {
				try {
					// TODO: 调用接口获取消息列表
					// const res = await request.get('/message/list')
					
					// 模拟数据
					this.messages = [
						{
							id: 1,
							type: 'audit_approved',
							title: '审核通过通知',
							content: '您的访客申请已通过公司审核，请等待物业审核',
							time: formatDateTime(new Date()),
							read: false,
							orderNo: 'FK202405011234567'
						},
						{
							id: 2,
							type: 'audit_rejected',
							title: '审核驳回通知',
							content: '您的访客申请被驳回，原因：拜访对象错误',
							time: formatDateTime(new Date(Date.now() - 3600000)),
							read: false,
							orderNo: 'FK202405011234568'
						},
						{
							id: 3,
							type: 'remind',
							title: '凭证到期提醒',
							content: '您的通行凭证将在24小时内到期，请及时续期',
							time: formatDateTime(new Date(Date.now() - 7200000)),
							read: true
						},
						{
							id: 4,
							type: 'notice',
							title: '系统通知',
							content: '系统维护通知：系统将于今晚22:00-24:00进行维护',
							time: formatDateTime(new Date(Date.now() - 86400000)),
							read: true
						}
					]
					
					uni.stopPullDownRefresh()
				} catch (error) {
					console.error('加载消息失败', error)
					uni.stopPullDownRefresh()
				}
			},
			goToDetail(item) {
				// 标记为已读
				if (!item.read) {
					this.markAsRead(item.id)
				}
				
				uni.navigateTo({
					url: `/pages/message/detail?id=${item.id}`
				})
			},
			async markAsRead(id) {
				try {
					// TODO: 调用接口标记已读
					// await request.post('/message/read', { id })
					
					const index = this.messages.findIndex(msg => msg.id === id)
					if (index !== -1) {
						this.messages[index].read = true
					}
				} catch (error) {
					console.error('标记已读失败', error)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.filter-section {
		background: #fff;
		margin: 20rpx;
		border-radius: 16rpx;
		padding: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.filter-tabs {
		display: flex;
		gap: 20rpx;
	}
	
	.filter-tab {
		flex: 1;
		text-align: center;
		padding: 15rpx 0;
		border-radius: 8rpx;
		background: #f5f5f5;
		
		text {
			font-size: 26rpx;
			color: #666;
		}
		
		&.active {
			background: #1890ff;
			
			text {
				color: #fff;
				font-weight: bold;
			}
		}
	}
	
	.message-list {
		padding: 0 20rpx;
	}
	
	.message-item {
		display: flex;
		align-items: center;
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		position: relative;
		
		&.unread {
			background: #f0f7ff;
		}
		
		.message-dot {
			position: absolute;
			left: 10rpx;
			top: 10rpx;
			width: 16rpx;
			height: 16rpx;
			background: #f5222d;
			border-radius: 50%;
		}
		
		.message-content {
			flex: 1;
			margin-left: 20rpx;
		}
		
		.message-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 15rpx;
			
			.message-title {
				font-size: 30rpx;
				font-weight: bold;
				color: #333;
			}
			
			.message-time {
				font-size: 24rpx;
				color: #999;
			}
		}
		
		.message-body {
			margin-bottom: 10rpx;
			
			.message-text {
				font-size: 26rpx;
				color: #666;
				line-height: 1.6;
			}
		}
		
		.message-footer {
			.message-order {
				font-size: 24rpx;
				color: #1890ff;
			}
		}
		
		.message-arrow {
			font-size: 32rpx;
			color: #ccc;
			margin-left: 20rpx;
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



