# 访客协议图片目录

## 说明

此目录用于存放访客协议页面的相关图片。

## 添加图片步骤

1. 将图片文件放在此目录下，例如：
   - `image1.jpg` - 访客登记流程示意图
   - `image2.jpg` - 安全须知
   - `image3.jpg` - 访问权限说明

2. 在 `pages/visitor/agreement.vue` 文件中，修改 `agreementImages` 数组的 `url` 字段：

```javascript
agreementImages: [
	{
		url: '/static/agreement/image1.jpg',
		desc: '访客登记流程示意图',
		show: true
	},
	{
		url: '/static/agreement/image2.jpg',
		desc: '安全须知',
		show: true
	},
	{
		url: '/static/agreement/image3.jpg',
		desc: '访问权限说明',
		show: true
	}
]
```

## 图片要求

- 格式：JPG、PNG 等常见图片格式
- 大小：建议每张图片不超过 500KB
- 尺寸：建议宽度 600-800px，保持清晰度

## 注意事项

- 如果不需要显示图片，可以设置 `url: ''` 或 `show: false`
- 图片加载失败会自动隐藏该图片项


