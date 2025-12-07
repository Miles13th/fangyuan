# 资源清单检查表

## 图标资源（SVG格式，推荐）

### 导航栏图标
- [ ] `icons/back-arrow.svg` - 返回箭头（22x22px）
- [ ] `icons/lang-switch.svg` - 语言切换图标（16x16px）
- [ ] `icons/menu-dots.svg` - 菜单三点图标（可选）

### 功能图标（35x35px）
- [ ] `icons/visitor-appointment.svg` - 访客预约图标
- [ ] `icons/visitor-credential.svg` - 访客凭证图标
- [ ] `icons/nfc-credential.svg` - NFC凭证图标
- [ ] `icons/visitor-record.svg` - 访客记录图标
- [ ] `icons/nfc-record.svg` - NFC记录图标

### 其他图标
- [ ] `icons/upload.svg` - 上传图标（28x28px 或 32x32px）
- [ ] `icons/face-upload.svg` - 人脸上传图标（24x24px）
- [ ] `icons/check.svg` - 复选框勾选图标（14x14px）
- [ ] `icons/arrow-right.svg` - 右箭头图标（20x20px，用于选择器）

## 图片资源

### Banner图片
- [ ] `images/banner.jpg` - 访客协议页面Banner（343x178px）
  - 文字内容："升级传统写字楼 定义企业总部社区"
  - 建议导出 @2x: 686x356px
  
- [ ] `images/home-banner.jpg` - 首页Banner（375x370px）
  - 包含海汇港logo和插画
  - 建议导出 @2x: 750x740px

## 底部导航图标（PNG格式，81x81px）

- [ ] `tabbar/home.png` / `home-active.png`
- [ ] `tabbar/visitor.png` / `visitor-active.png`
- [ ] `tabbar/history.png` / `history-active.png`
- [ ] `tabbar/message.png` / `message-active.png`

## 导出步骤

### 在 Figma 中查找元素

1. **访客预约图标**：搜索 "VisitorAppointmentIcon4"
2. **访客凭证图标**：搜索 "VisitorCredentialIcon"
3. **NFC凭证图标**：搜索 "NFCCredentialIcon"
4. **访客记录图标**：搜索 "VisitorRecordIcon"
5. **NFC记录图标**：搜索 "NFCRecordIcon"
6. **Banner图片**：搜索 "访客预约banner" 或 "资源 2611.20调整"

### 导出设置

- **图标**：选择 SVG 格式，保持原始尺寸
- **图片**：选择 PNG 或 JPG，导出 @2x 版本
- **底部导航**：选择 PNG，81x81px（普通）+ 81x81px（激活状态）

## 验证

导出后，检查：
- [ ] 所有文件已放置在正确路径
- [ ] 文件大小合理（图标<10KB，图片<500KB）
- [ ] 图标清晰无锯齿
- [ ] 图片分辨率足够（@2x或@3x）



