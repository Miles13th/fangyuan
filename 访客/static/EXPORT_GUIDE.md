# Figma 资源导出指南

## 快速导出步骤

### 1. 打开 Figma 设计稿
访问：https://www.figma.com/design/zTjDWpQjw13Nbq6vGpAzwL/%E8%AE%BF%E5%AE%A2

### 2. 导出图标（SVG 格式，推荐）

#### 访客预约图标
- 在 Figma 中找到 "VisitorAppointmentIcon4" 组件
- 选中后，右侧面板点击 "Export"
- 选择 SVG 格式
- 导出为：`static/icons/visitor-appointment.svg`

#### 访客凭证图标
- 找到 "VisitorCredentialIcon" 组件
- 导出为：`static/icons/visitor-credential.svg`

#### NFC凭证图标
- 找到 "NFCCredentialIcon" 组件
- 导出为：`static/icons/nfc-credential.svg`

#### 访客记录图标
- 找到 "VisitorRecordIcon" 组件
- 导出为：`static/icons/visitor-record.svg`

#### NFC记录图标
- 找到 "NFCRecordIcon" 组件
- 导出为：`static/icons/nfc-record.svg`

#### 其他图标
- 返回箭头：`static/icons/back-arrow.svg`
- 语言切换：`static/icons/lang-switch.svg`
- 上传图标：`static/icons/upload.svg`
- 勾选图标：`static/icons/check.svg`

### 3. 导出图片（PNG/JPG 格式）

#### Banner 图片
- 找到 "访客预约banner 1" 或 "资源 2611.20调整 2"
- 尺寸：343x178px（@2x: 686x356px）
- 导出为：`static/images/banner.jpg`

#### 首页 Banner
- 找到首页的 Banner 图片
- 尺寸：375x370px（@2x: 750x740px）
- 导出为：`static/images/home-banner.jpg`

### 4. 导出底部导航图标（PNG 格式）

- 尺寸：81x81px（@2x: 162x162px）
- 导出 4 组图标（普通状态 + 激活状态）：
  - `static/tabbar/home.png` / `home-active.png`
  - `static/tabbar/visitor.png` / `visitor-active.png`
  - `static/tabbar/history.png` / `history-active.png`
  - `static/tabbar/message.png` / `message-active.png`

## 批量导出技巧

1. **使用 Figma 插件**：
   - 安装 "Batch Export" 或 "Export Kit" 插件
   - 可以批量选择并导出多个资源

2. **使用 Figma API**：
   - 如果有 Figma API Token，可以使用脚本批量下载

3. **手动选择**：
   - 在 Figma 中框选多个元素
   - 右键 → "Export Selection"
   - 选择格式和尺寸批量导出

## 注意事项

- SVG 图标保持原始尺寸，代码中通过 CSS 控制大小
- 图片建议导出 @2x 或 @3x 版本以适配高清屏幕
- 导出后检查文件大小，过大需要压缩
- 确保导出路径与代码中的路径一致



