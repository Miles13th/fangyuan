<template>
	<view class="container">
		<view class="tip">最多可添加3名随行人员，按顺序填写</view>
		
		<view class="companion-list">
			<view 
				class="companion-item" 
				v-for="(item, index) in companionList" 
				:key="index"
			>
				<view class="companion-header">
					<text class="companion-number">随行人员{{ index + 1 }}</text>
					<text class="btn-delete" @click="deleteCompanion(index)">删除</text>
				</view>
				
				<view class="form-item">
					<text class="label required">姓名</text>
					<input 
						class="input" 
						v-model="item.name" 
						placeholder="请输入姓名"
						maxlength="50"
					/>
				</view>
				
				<view class="form-item">
					<text class="label required">手机号</text>
					<input 
						class="input" 
						v-model="item.phone" 
						type="number"
						placeholder="请输入11位手机号"
						maxlength="11"
					/>
				</view>
			</view>
		</view>
		
		<view class="add-section" v-if="companionList.length < 3">
			<button class="btn-add" @click="addCompanion">添加随行人员{{ companionList.length + 1 }}</button>
		</view>
		
		<view class="submit-section">
			<button class="btn-submit" @click="handleSave">保存</button>
		</view>
	</view>
</template>

<script>
	import { validateName, validatePhone } from '@/utils/validator.js'
	import { getVisitorInfo, saveVisitorInfo } from '@/utils/storage.js'
	
	export default {
		data() {
			return {
				companionList: []
			}
		},
		onLoad() {
			// 从存储中加载已保存的随行人员信息
			const saved = getVisitorInfo()
			if (saved && saved.companions) {
				this.companionList = saved.companions
			}
		},
		methods: {
			addCompanion() {
				if (this.companionList.length >= 3) {
					uni.showToast({
						title: '最多只能添加3名随行人员',
						icon: 'none'
					})
					return
				}
				
				// 检查前序是否已填写
				if (this.companionList.length > 0) {
					const last = this.companionList[this.companionList.length - 1]
					if (!last.name || !last.phone) {
						uni.showToast({
							title: '请先完成前序随行人员信息',
							icon: 'none'
						})
						return
					}
					
					if (!validateName(last.name) || !validatePhone(last.phone)) {
						uni.showToast({
							title: '前序随行人员信息有误，请先修正',
							icon: 'none'
						})
						return
					}
				}
				
				this.companionList.push({
					name: '',
					phone: ''
				})
			},
			deleteCompanion(index) {
				uni.showModal({
					title: '确认删除',
					content: '确定要删除该随行人员吗？',
					success: (res) => {
						if (res.confirm) {
							this.companionList.splice(index, 1)
						}
					}
				})
			},
			validateCompanions() {
				for (let i = 0; i < this.companionList.length; i++) {
					const item = this.companionList[i]
					
					if (!item.name || !validateName(item.name)) {
						uni.showToast({
							title: `随行人员${i + 1}姓名格式不正确`,
							icon: 'none'
						})
						return false
					}
					
					if (!item.phone || !validatePhone(item.phone)) {
						uni.showToast({
							title: `随行人员${i + 1}手机号格式不正确`,
							icon: 'none'
						})
						return false
					}
				}
				
				return true
			},
			handleSave() {
				if (this.companionList.length === 0) {
					uni.showToast({
						title: '至少添加一名随行人员',
						icon: 'none'
					})
					return
				}
				
				if (!this.validateCompanions()) {
					return
				}
				
				// 保存到本地存储
				const visitorInfo = getVisitorInfo()
				visitorInfo.companions = this.companionList
				saveVisitorInfo(visitorInfo)
				
				uni.showToast({
					title: '保存成功',
					icon: 'success'
				})
				
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 40rpx;
	}
	
	.tip {
		padding: 20rpx 30rpx;
		font-size: 24rpx;
		color: #999;
		background: #fff3cd;
		margin: 20rpx;
		border-radius: 8rpx;
	}
	
	.companion-list {
		padding: 0 20rpx;
	}
	
	.companion-item {
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
	
	.companion-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
		padding-bottom: 20rpx;
		border-bottom: 2rpx solid #f0f0f0;
		
		.companion-number {
			font-size: 32rpx;
			font-weight: bold;
			color: #333;
		}
		
		.btn-delete {
			font-size: 26rpx;
			color: #f5222d;
		}
	}
	
	.form-item {
		margin-bottom: 30rpx;
		
		.label {
			display: block;
			font-size: 28rpx;
			color: #666;
			margin-bottom: 15rpx;
			
			&.required::before {
				content: '*';
				color: #f5222d;
				margin-right: 5rpx;
			}
		}
		
		.input {
			width: 100%;
			height: 80rpx;
			line-height: 80rpx;
			padding: 0 20rpx;
			background: #f5f5f5;
			border-radius: 8rpx;
			font-size: 28rpx;
		}
	}
	
	.add-section {
		padding: 20rpx 30rpx;
	}
	
	.btn-add {
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		background: #fff;
		color: #1890ff;
		border: 2rpx solid #1890ff;
		border-radius: 8rpx;
		font-size: 28rpx;
	}
	
	.submit-section {
		padding: 40rpx 30rpx;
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
</style>



