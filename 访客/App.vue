<template>
	<view id="app">
		<!-- 应用入口 -->
	</view>
</template>

<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import './uni.scss';
	
	page {
		background-color: #f5f5f5;
	}
	
	.container {
		padding: 20rpx;
	}
	
	.btn-primary {
		background-color: #1890ff;
		color: #fff;
		border-radius: 8rpx;
	}
	
	.btn-primary:active {
		background-color: #096dd9;
	}
</style>



