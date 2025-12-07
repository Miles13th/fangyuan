<template>
    <view class="container">
        <view class="search-bar">
            <input class="search-input" v-model="keyword" placeholder="搜索访客姓名或手机号" @input="onSearch" />
        </view>
        
        <view class="filter-tabs">
            <view 
                class="tab-item" 
                :class="{ active: currentTab === 'today' }"
                @click="switchTab('today')"
            >
                今日
            </view>
            <view 
                class="tab-item" 
                :class="{ active: currentTab === 'all' }"
                @click="switchTab('all')"
            >
                全部
            </view>
        </view>
        
        <view class="list">
            <view 
                class="list-item" 
                v-for="(item, index) in visitorList" 
                :key="index"
                @click="viewDetail(item)"
            >
                <view class="avatar">{{ item.name.charAt(0) }}</view>
                <view class="info">
                    <view class="name">{{ item.name }}</view>
                    <view class="meta">{{ item.phone }} · {{ item.date }}</view>
                </view>
                <view class="arrow">></view>
            </view>
            
            <view v-if="visitorList.length === 0" class="empty">
                <text>暂无访客记录</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            keyword: '',
            currentTab: 'today',
            visitorList: []
        }
    },
    onLoad() {
        this.loadList()
    },
    methods: {
        switchTab(tab) {
            this.currentTab = tab
            this.loadList()
        },
        onSearch() {
            this.loadList()
        },
        loadList() {
            // TODO: 从API获取列表数据
            this.visitorList = [
                { id: 1, name: '张三', phone: '13800138000', date: '2024-01-15', host: '李四' },
                { id: 2, name: '王五', phone: '13900139000', date: '2024-01-15', host: '赵六' },
                { id: 3, name: '钱七', phone: '13700137000', date: '2024-01-14', host: '孙八' }
            ]
            
            if (this.currentTab === 'today') {
                const today = new Date().toISOString().split('T')[0]
                this.visitorList = this.visitorList.filter(item => item.date === today)
            }
            
            if (this.keyword) {
                this.visitorList = this.visitorList.filter(item => 
                    item.name.includes(this.keyword) || item.phone.includes(this.keyword)
                )
            }
        },
        viewDetail(item) {
            uni.navigateTo({
                url: `/pages/detail/detail?id=${item.id}`
            })
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #f5f5f5;
}

.search-bar {
    padding: 20rpx 30rpx;
    background: #fff;
}

.search-input {
    width: 100%;
    padding: 20rpx 30rpx;
    background: #f8f8f8;
    border-radius: 50rpx;
    font-size: 28rpx;
}

.filter-tabs {
    display: flex;
    background: #fff;
    padding: 0 30rpx;
    border-bottom: 1rpx solid #eee;
}

.tab-item {
    flex: 1;
    text-align: center;
    padding: 30rpx 0;
    font-size: 30rpx;
    color: #666;
    position: relative;
}

.tab-item.active {
    color: #667eea;
    font-weight: bold;
}

.tab-item.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60rpx;
    height: 4rpx;
    background: #667eea;
    border-radius: 2rpx;
}

.list {
    padding: 20rpx 30rpx;
}

.list-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    font-weight: bold;
    margin-right: 24rpx;
}

.info {
    flex: 1;
}

.name {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 10rpx;
}

.meta {
    font-size: 24rpx;
    color: #999;
}

.arrow {
    font-size: 32rpx;
    color: #ccc;
}

.empty {
    text-align: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
}
</style>

