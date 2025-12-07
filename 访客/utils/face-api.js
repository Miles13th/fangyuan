import request from './request.js'

// 人脸质量评分接口（海康）
export const checkFaceQuality = async (imageBase64) => {
	try {
		const res = await request.post('/face/quality-check', {
			image: imageBase64
		})
		return res
	} catch (error) {
		throw error
	}
}

// 人脸识别验证
export const verifyFace = async (imageBase64, visitorId) => {
	try {
		const res = await request.post('/face/verify', {
			image: imageBase64,
			visitorId: visitorId
		})
		return res
	} catch (error) {
		throw error
	}
}

// 上传人脸图片
export const uploadFaceImage = async (filePath) => {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: 'https://your-api-domain.com/api/face/upload',
			filePath: filePath,
			name: 'file',
			header: {
				'Authorization': uni.getStorageSync('token') || ''
			},
			success: (res) => {
				const data = JSON.parse(res.data)
				if (data.code === 200) {
					resolve(data.data)
				} else {
					reject(data)
				}
			},
			fail: (err) => {
				reject(err)
			}
		})
	})
}

// 图片转Base64
export const imageToBase64 = (filePath) => {
	return new Promise((resolve, reject) => {
		uni.getFileSystemManager().readFile({
			filePath: filePath,
			encoding: 'base64',
			success: (res) => {
				resolve(res.data)
			},
			fail: (err) => {
				reject(err)
			}
		})
	})
}



