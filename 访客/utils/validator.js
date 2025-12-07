// 手机号验证
export const validatePhone = (phone) => {
	const reg = /^1[3-9]\d{9}$/
	return reg.test(phone)
}

// 姓名验证（中英文，限制特殊字符）
export const validateName = (name) => {
	const reg = /^[\u4e00-\u9fa5a-zA-Z\s]{2,50}$/
	return reg.test(name)
}

// 身份证验证
export const validateIdCard = (idCard) => {
	const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
	return reg.test(idCard)
}

// 生成申请单号
export const generateOrderNo = () => {
	const date = new Date()
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const day = String(date.getDate()).padStart(2, '0')
	const random = String(Math.floor(Math.random() * 10000000)).padStart(7, '0')
	return `FK${year}${month}${day}${random}`
}

// 格式化时间
export const formatDateTime = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
	if (!date) return ''
	const d = new Date(date)
	const year = d.getFullYear()
	const month = String(d.getMonth() + 1).padStart(2, '0')
	const day = String(d.getDate()).padStart(2, '0')
	const hour = String(d.getHours()).padStart(2, '0')
	const minute = String(d.getMinutes()).padStart(2, '0')
	const second = String(d.getSeconds()).padStart(2, '0')
	
	return format
		.replace('YYYY', year)
		.replace('MM', month)
		.replace('DD', day)
		.replace('HH', hour)
		.replace('mm', minute)
		.replace('ss', second)
}

// 判断时间是否在未来
export const isFutureTime = (dateTime) => {
	return new Date(dateTime) > new Date()
}

// 判断是否在24小时内到期
export const isExpiringSoon = (expireTime) => {
	const now = new Date()
	const expire = new Date(expireTime)
	const diff = expire - now
	return diff > 0 && diff <= 24 * 60 * 60 * 1000
}



