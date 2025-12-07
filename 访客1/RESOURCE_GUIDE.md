# 资源下载指南

本文档说明如何从 Figma 设计文件中下载所需的图片和图标资源。

## 资源清单

### 图片资源

需要在 `static/images/` 目录下放置以下图片：

1. **banner.jpg** - 欢迎页 Banner 图片
   - 位置：Figma 设计中的 "访客预约banner 1" 组件
   - 尺寸：建议 750x356px (2x)

2. **home-banner.jpg** - 主页 Banner 图片
   - 位置：Figma 设计中的主页背景图片
   - 尺寸：建议 750x740px (2x)

3. **default-avatar.png** - 默认头像
   - 可选，用于访客凭证中的头像占位

### 图标资源

需要在 `static/icons/` 目录下放置以下图标（建议使用 PNG 格式，2x 或 3x 分辨率）：

1. **back.png** - 返回按钮图标
2. **language.png** - 语言切换图标
3. **more.png** - 更多选项图标（三个点）
4. **signal.png** - 信号图标（状态栏）
5. **battery.png** - 电池图标（状态栏）
6. **appointment.png** - 访客预约图标（功能入口）
7. **credential.png** - 访客凭证图标（功能入口）
8. **nfc-credential.png** - NFC凭证图标（功能入口）
9. **record.png** - 访客记录图标（功能入口）
10. **nfc-record.png** - NFC记录图标（功能入口）
11. **calendar.png** - 日历图标
12. **camera.png** - 相机图标（上传照片）
13. **arrow-right.png** - 右箭头图标
14. **sort.png** - 排序图标
15. **edit.png** - 编辑图标
16. **add.png** - 添加图标
17. **export.png** - 导出图标
18. **plus.png** - 加号图标
19. **minus.png** - 减号图标
20. **info.png** - 信息图标

## 下载方式

### 方式1：手动从 Figma 导出

1. 打开 Figma 设计文件
2. 选中需要导出的图片或图标
3. 在右侧属性面板找到 "Export" 部分
4. 点击 "+" 添加导出设置
5. 选择格式：
   - 图标：PNG 格式
   - Banner：PNG 或 JPG 格式
6. 选择分辨率：
   - 1x：原始尺寸
   - 2x：双倍尺寸（推荐）
   - 3x：三倍尺寸（高分辨率屏幕）
7. 点击 "Export [文件名]" 按钮下载
8. 将下载的文件重命名并放置到对应目录

### 方式2：批量导出

1. 在 Figma 中选中多个需要导出的元素
2. 使用 Figma 插件（如 "Batch Export"）进行批量导出
3. 导出后统一重命名并整理到对应目录

### 方式3：使用 Figma API

如果有 Figma API 访问权限，可以使用 API 批量下载资源。

## 图标获取位置

根据 Figma 设计，各图标的位置如下：

- **功能入口图标**：
  - 访客预约图标：`VisitorAppointmentIcon4` 组件
  - 访客凭证图标：`VisitorCredentialIcon` 组件
  - NFC凭证图标：`NFCCredentialIcon` 组件
  - 访客记录图标：`VisitorRecordIcon` 组件
  - NFC记录图标：`NFCRecordIcon` 组件

- **UI 图标**：
  - 返回按钮：导航栏左侧
  - 语言切换：导航栏右侧
  - 状态栏图标：页面顶部状态栏区域

## 注意事项

1. **文件命名**：必须与代码中引用的文件名完全一致（区分大小写）
2. **文件格式**：
   - 图标：建议使用 PNG 格式，支持透明背景
   - Banner：可使用 PNG 或 JPG 格式
3. **分辨率**：
   - 建议使用 2x 分辨率以确保在高分辨率屏幕上显示清晰
   - 图标尺寸建议 48x48px (2x) 或 72x72px (3x)
4. **文件大小**：注意控制文件大小，避免影响加载速度
5. **颜色模式**：
   - 图标使用设计中的颜色（通常是 #48b1eb 或黑色）
   - 确保图标在不同背景下都能清晰显示

## 临时占位方案

在资源未准备完成前，可以：

1. 使用占位图片：创建简单的纯色图片作为占位
2. 使用字体图标：可以使用 iconfont 等字体图标库临时替代
3. 使用 SVG：如果 Figma 支持导出 SVG，可以直接使用 SVG 格式

## 验证清单

下载完所有资源后，请检查：

- [ ] 所有图片文件已放置在 `static/images/` 目录
- [ ] 所有图标文件已放置在 `static/icons/` 目录
- [ ] 文件名与代码中引用的路径一致
- [ ] 图片显示正常，无缺失
- [ ] 图标在不同尺寸下显示清晰
- [ ] 文件大小合理，不影响性能

## 资源更新

如果后续设计有更新，需要：

1. 从 Figma 导出更新的资源
2. 替换对应目录下的文件
3. 保持文件名不变（除非代码中也需要更新）
4. 测试页面显示是否正常

## 技术支持

如有问题，请参考：
- Figma 导出文档：https://help.figma.com/hc/en-us/articles/360040328193
- UniApp 静态资源文档：https://uniapp.dcloud.net.cn/api/static-resources


