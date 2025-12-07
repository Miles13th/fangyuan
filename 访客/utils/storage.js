// 存储访客信息
export const saveVisitorInfo = (info) => {
	uni.setStorageSync('visitorInfo', info)
}

// 获取访客信息
export const getVisitorInfo = () => {
	return uni.getStorageSync('visitorInfo') || {}
}

// 清除访客信息
export const clearVisitorInfo = () => {
	uni.removeStorageSync('visitorInfo')
}

// 存储申请单号
export const saveOrderNo = (orderNo) => {
	uni.setStorageSync('currentOrderNo', orderNo)
}

// 获取申请单号
export const getOrderNo = () => {
	return uni.getStorageSync('currentOrderNo') || ''
}

// 复制到剪贴板
export const copyToClipboard = (text) => {
	uni.setClipboardData({
		data: text,
		success: () => {
			uni.showToast({
				title: '复制成功',
				icon: 'success'
			})
		}
	})
}

// 保存协议确认状态
export const saveAgreementStatus = (agreed) => {
	uni.setStorageSync('agreementAgreed', agreed)
	const timestamp = new Date().getTime()
	uni.setStorageSync('agreementAgreedTime', timestamp)
}

// 获取协议确认状态
export const getAgreementStatus = () => {
	return uni.getStorageSync('agreementAgreed') || false
}

// 清除协议确认状态
export const clearAgreementStatus = () => {
	uni.removeStorageSync('agreementAgreed')
	uni.removeStorageSync('agreementAgreedTime')
}



