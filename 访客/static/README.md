# 静态资源说明

## 如何从 Figma 导出资源

### 方法一：批量导出（推荐）

1. 在 Figma 中打开设计稿：https://www.figma.com/design/zTjDWpQjw13Nbq6vGpAzwL/%E8%AE%BF%E5%AE%A2
2. 选择需要导出的图标/图片元素
3. 右侧面板找到 "Export" 选项
4. 选择导出格式（PNG/SVG）
5. 点击 "Export" 按钮

### 方法二：单个导出

1. 选中元素
2. 右键 → "Export Selection"
3. 选择格式和尺寸
4. 点击 "Export"

## 需要的资源清单

### 图标资源（建议使用 SVG 或 PNG@2x/3x）

#### 导航栏图标
- `icons/back-arrow.svg` - 返回箭头图标
- `icons/lang-switch.svg` - 语言切换图标
- `icons/menu-dots.svg` - 菜单三点图标

#### 功能图标
- `icons/visitor-appointment.svg` - 访客预约图标（35x35px）
- `icons/visitor-credential.svg` - 访客凭证图标（35x35px）
- `icons/nfc-credential.svg` - NFC凭证图标（35x35px）
- `icons/visitor-record.svg` - 访客记录图标（35x35px）
- `icons/nfc-record.svg` - NFC记录图标（35x35px）
- `icons/face-upload.svg` - 人脸上传图标（28x28px）
- `icons/check.svg` - 复选框勾选图标（14x14px）

#### 底部导航图标
- `tabbar/home.png` / `tabbar/home-active.png` - 首页图标（81x81px）
- `tabbar/visitor.png` / `tabbar/visitor-active.png` - 访客登记图标
- `tabbar/history.png` / `tabbar/history-active.png` - 历史记录图标
- `tabbar/message.png` / `tabbar/message-active.png` - 消息图标

### 图片资源

- `images/banner.jpg` - 访客预约Banner图片（343x178px）
  - 设计稿中的文字："升级传统写字楼 定义企业总部社区"
- `images/home-banner.jpg` - 首页Banner图片（375x370px）
  - 包含海汇港logo和插画

## 目录结构

```
static/
├── icons/          # 图标资源（SVG格式推荐）
├── images/         # 图片资源
└── tabbar/         # 底部导航图标
```

## 注意事项

1. 图标建议使用 SVG 格式，支持缩放不失真
2. 图片使用 JPG/PNG 格式，注意压缩以减小体积
3. 所有资源导出后，请按照上述路径放置
4. 导出时注意保持原始尺寸比例



