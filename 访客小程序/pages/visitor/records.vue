<template>
    <view class="container">
        <!-- 筛选栏 -->
        <view class="filter-bar">
            <view class="filter-tabs">
                <view 
                    class="tab-item" 
                    :class="{ active: currentTab === 'all' }"
                    @click="switchTab('all')"
                >
                    全部
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentTab === 'pending' }"
                    @click="switchTab('pending')"
                >
                    审批中
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentTab === 'rejected' }"
                    @click="switchTab('rejected')"
                >
                    未通过
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentTab === 'expired' }"
                    @click="switchTab('expired')"
                >
                    已失效
                </view>
                <view 
                    class="tab-item" 
                    :class="{ active: currentTab === 'unsigned' }"
                    @click="switchTab('unsigned')"
                >
                    未签退
                </view>
            </view>
            
            <view class="time-filter">
                <picker mode="date" :value="timeRange.start" @change="onStartDateChange">
                    <view class="time-picker">{{ timeRange.start || '开始日期' }}</view>
                </picker>
                <text class="time-separator">至</text>
                <picker mode="date" :value="timeRange.end" @change="onEndDateChange">
                    <view class="time-picker">{{ timeRange.end || '结束日期' }}</view>
                </picker>
                <text class="quick-filter" @click="showQuickFilter">快捷</text>
            </view>
        </view>
        
        <!-- 记录列表 -->
        <view class="records-list">
            <view 
                class="record-item" 
                v-for="(item, index) in filteredRecords" 
                :key="index"
                @click="viewDetail(item)"
            >
                <view class="record-header">
                    <view class="record-left">
                        <text class="record-name">{{ item.name }}</text>
                        <text class="record-no">{{ item.applicationNo }}</text>
                    </view>
                    <text class="record-status" :class="'status-' + item.status">
                        {{ getStatusText(item.status) }}
                    </text>
                </view>
                <view class="record-info">
                    <text class="info-text">{{ item.company }}</text>
                    <text class="info-text">{{ item.time }}</text>
                </view>
            </view>
            
            <view v-if="filteredRecords.length === 0" class="empty">
                <text>暂无记录</text>
            </view>
            
            <!-- 加载更多 -->
            <view class="load-more" v-if="hasMore" @click="loadMore">
                <text>加载更多</text>
            </view>
        </view>
        
        <!-- 快捷筛选弹窗 -->
        <view class="quick-filter-modal" v-if="showQuickFilterModal" @click="hideQuickFilter">
            <view class="modal-content" @click.stop>
                <view class="modal-title">快捷筛选</view>
                <view class="quick-options">
                    <view 
                        class="quick-option" 
                        v-for="(option, index) in quickFilterOptions" 
                        :key="index"
                        @click="selectQuickFilter(option)"
                    >
                        {{ option.label }}
                    </view>
                </view>
                <button class="modal-btn" @click="hideQuickFilter">取消</button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentTab: 'all',
            timeRange: {
                start: '',
                end: ''
            },
            showQuickFilterModal: false,
            quickFilterOptions: [
                { label: '近7天', days: 7 },
                { label: '近30天', days: 30 },
                { label: '近3个月', days: 90 },
                { label: '全部', days: 0 }
            ],
            records: [],
            page: 1,
            pageSize: 10,
            hasMore: true
        }
    },
    computed: {
        filteredRecords() {
            let result = this.records
            
            // 按状态筛选
            if (this.currentTab !== 'all') {
                result = result.filter(item => item.status === this.currentTab)
            }
            
            // 按时间范围筛选
            if (this.timeRange.start && this.timeRange.end) {
                result = result.filter(item => {
                    const itemDate = new Date(item.createTime)
                    const startDate = new Date(this.timeRange.start)
                    const endDate = new Date(this.timeRange.end)
                    return itemDate >= startDate && itemDate <= endDate
                })
            }
            
            return result
        }
    },
    onLoad() {
        this.loadRecords()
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
        onStartDateChange(e) {
            this.timeRange.start = e.detail.value
        },
        onEndDateChange(e) {
            this.timeRange.end = e.detail.value
        },
        showQuickFilter() {
            this.showQuickFilterModal = true
        },
        hideQuickFilter() {
            this.showQuickFilterModal = false
        },
        selectQuickFilter(option) {
            if (option.days === 0) {
                this.timeRange.start = ''
                this.timeRange.end = ''
            } else {
                const endDate = new Date()
                const startDate = new Date()
                startDate.setDate(startDate.getDate() - option.days)
                this.timeRange.end = this.formatDate(endDate)
                this.timeRange.start = this.formatDate(startDate)
            }
            this.hideQuickFilter()
        },
        formatDate(date) {
            const year = date.getFullYear()
            const month = String(date.getMonth() + 1).padStart(2, '0')
            const day = String(date.getDate()).padStart(2, '0')
            return `${year}-${month}-${day}`
        },
        getStatusText(status) {
            const map = {
                'pending': '审批中',
                'rejected': '未通过',
                'expired': '已失效',
                'unsigned': '未签退',
                'approved': '已通过'
            }
            return map[status] || '未知'
        },
        loadRecords() {
            // TODO: 从API加载记录
            // 模拟数据
            this.records = [
                { 
                    id: 1, 
                    name: '长江', 
                    applicationNo: 'FK20251112001',
                    company: '小花料技', 
                    time: '2025/11/12 12:00', 
                    createTime: '2025-11-12',
                    status: 'pending' 
                },
                { 
                    id: 2, 
                    name: '大海', 
                    applicationNo: 'FK20251111002',
                    company: '测试公司', 
                    time: '2025/11/11 10:00', 
                    createTime: '2025-11-11',
                    status: 'rejected' 
                },
                { 
                    id: 3, 
                    name: '张三', 
                    applicationNo: 'FK20251110003',
                    company: '示例企业', 
                    time: '2025/11/10 14:00', 
                    createTime: '2025-11-10',
                    status: 'expired' 
                },
                { 
                    id: 4, 
                    name: '李四', 
                    applicationNo: 'FK20251109004',
                    company: '演示公司', 
                    time: '2025/11/09 16:00', 
                    createTime: '2025-11-09',
                    status: 'unsigned' 
                }
            ]
        },
        loadMore() {
            if (!this.hasMore) return
            this.page++
            // TODO: 加载更多数据
            this.hasMore = false
        },
        viewDetail(item) {
            uni.navigateTo({
                url: `/pages/visitor/records-detail?id=${item.id}&no=${item.applicationNo}`
            })
        }
    }
}
</script>

<style scoped>
.container {
    min-height: 100vh;
    background: #F5F5F5;
}

.filter-bar {
    background: #fff;
    padding: 20rpx;
    margin-bottom: 20rpx;
    position: sticky;
    top: 0;
    z-index: 10;
}

.filter-tabs {
    display: flex;
    margin-bottom: 20rpx;
    border-bottom: 1rpx solid #E0E0E0;
}

.tab-item {
    flex: 1;
    text-align: center;
    padding: 20rpx 0;
    font-size: 26rpx;
    color: #666;
    position: relative;
}

.tab-item.active {
    color: #007AFF;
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
    background: #007AFF;
    border-radius: 2rpx;
}

.time-filter {
    display: flex;
    align-items: center;
    gap: 16rpx;
}

.time-picker {
    flex: 1;
    padding: 16rpx;
    background: #F8F8F8;
    border-radius: 8rpx;
    font-size: 24rpx;
    text-align: center;
    color: #333;
}

.time-separator {
    font-size: 24rpx;
    color: #999;
}

.quick-filter {
    padding: 16rpx 24rpx;
    background: #007AFF;
    color: #fff;
    border-radius: 8rpx;
    font-size: 24rpx;
}

.records-list {
    padding: 0 20rpx 20rpx;
}

.record-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.record-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20rpx;
}

.record-left {
    flex: 1;
}

.record-name {
    display: block;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 8rpx;
}

.record-no {
    display: block;
    font-size: 24rpx;
    color: #999;
}

.record-status {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
}

.status-pending {
    background: #FFF3CD;
    color: #856404;
}

.status-rejected {
    background: #F8D7DA;
    color: #721C24;
}

.status-expired {
    background: #D1ECF1;
    color: #0C5460;
}

.status-unsigned {
    background: #D4EDDA;
    color: #155724;
}

.record-info {
    display: flex;
    flex-direction: column;
    gap: 10rpx;
}

.info-text {
    font-size: 26rpx;
    color: #999;
}

.empty {
    text-align: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
}

.load-more {
    text-align: center;
    padding: 30rpx;
    color: #007AFF;
    font-size: 28rpx;
}

.quick-filter-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
}

.modal-content {
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    width: 80%;
    max-width: 500rpx;
}

.modal-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
    text-align: center;
}

.quick-options {
    margin-bottom: 30rpx;
}

.quick-option {
    padding: 24rpx;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    border-bottom: 1rpx solid #F0F0F0;
}

.quick-option:last-child {
    border-bottom: none;
}

.quick-option:active {
    background: #F5F5F5;
}

.modal-btn {
    width: 100%;
    padding: 24rpx;
    background: #F0F0F0;
    color: #333;
    border-radius: 12rpx;
    font-size: 28rpx;
    border: none;
}
</style>
