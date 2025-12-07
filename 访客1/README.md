# 海汇港访客系统 - UniApp 小程序

基于 Figma 设计原型一比一还原的访客系统小程序，使用 UniApp + Vue3 开发。

## 项目结构

```
访客系统/
├── pages/              # 页面目录
│   ├── index/         # 访客须知页面（欢迎页）
│   ├── home/          # 主页（功能入口）
│   ├── apply/         # 访客申请页面
│   ├── register/      # 访客信息登记页面
│   ├── credential/    # 访客凭证列表
│   ├── nfc-credential/# NFC凭证列表
│   └── nfc-record/    # NFC记录列表
├── components/        # 组件目录
├── static/           # 静态资源
│   ├── images/       # 图片资源
│   └── icons/        # 图标资源
├── utils/            # 工具函数
├── App.vue           # 应用入口
├── main.js           # 主入口文件
├── pages.json        # 页面配置
└── manifest.json     # 应用配置
```

## 功能页面

### 1. 访客须知页面 (`pages/index/index.vue`)
- 欢迎界面
- 访客须知说明（中英文）
- 隐私协议同意
- 同意后进入系统

### 2. 主页 (`pages/home/home.vue`)
- Banner 展示
- 凭证管理：访客预约、访客凭证、NFC凭证
- 记录管理：访客记录、NFC记录

### 3. 访客申请页面 (`pages/apply/apply.vue`)
- 拜访区域选择
- 拜访公司选择
- 访客信息填写
- 照片上传（选填）

### 4. 访客信息登记页面 (`pages/register/register.vue`)
- 基本信息填写
- 拜访信息填写
- 面容识别上传

### 5. 访客凭证列表 (`pages/credential/credential.vue`)
- 凭证列表展示
- 排序、编辑功能
- 添加、导出功能

### 6. NFC凭证列表 (`pages/nfc-credential/nfc-credential.vue`)
- NFC凭证列表展示

### 7. NFC记录列表 (`pages/nfc-record/nfc-record.vue`)
- NFC使用记录展示

## 图片资源下载

项目中的图片和图标资源需要从 Figma 中下载。可以使用以下方式：

### 方法1：使用 Figma MCP 工具下载

图片资源位于 Figma 设计中，可以通过以下方式获取：

1. Banner 图片：
   - 欢迎页 Banner: `/static/images/banner.jpg`
   - 主页 Banner: `/static/images/home-banner.jpg`

2. 图标资源（需要从 Figma 导出）：
   - 返回按钮: `/static/icons/back.png`
   - 语言切换: `/static/icons/language.png`
   - 更多选项: `/static/icons/more.png`
   - 信号图标: `/static/icons/signal.png`
   - 电池图标: `/static/icons/battery.png`
   - 功能图标:
     - `/static/icons/appointment.png` (访客预约)
     - `/static/icons/credential.png` (访客凭证)
     - `/static/icons/nfc-credential.png` (NFC凭证)
     - `/static/icons/record.png` (访客记录)
     - `/static/icons/nfc-record.png` (NFC记录)
     - `/static/icons/calendar.png` (日历)
     - `/static/icons/camera.png` (相机)
     - `/static/icons/arrow-right.png` (箭头)
     - `/static/icons/sort.png` (排序)
     - `/static/icons/edit.png` (编辑)
     - `/static/icons/add.png` (添加)
     - `/static/icons/export.png` (导出)

### 方法2：手动下载

1. 打开 Figma 设计文件
2. 选中需要的图片或图标
3. 右键选择 "Export" 或使用插件导出
4. 导出为 PNG 格式（2x 或 3x 分辨率）
5. 将文件保存到对应的 `static` 目录

## 开发指南

### 安装依赖

```bash
npm install
```

### 运行开发

```bash
# 微信小程序
npm run dev:mp-weixin

# H5
npm run dev:h5

# App
npm run dev:app
```

### 构建

```bash
npm run build:mp-weixin
```

## 设计规范

- **主色调**: #48b1eb (蓝色)
- **字体**: PingFang SC, Arial, Roboto
- **圆角**: 8px, 16px, 32px
- **阴影**: 使用卡片阴影提升层次感
- **间距**: 16px, 24px, 32px

## 页面跳转逻辑

1. **启动** → `pages/index/index.vue` (访客须知)
2. **同意协议** → `pages/home/home.vue` (主页)
3. **主页点击"访客预约"** → `pages/apply/apply.vue` (访客申请)
4. **访客申请完成** → `pages/register/register.vue` (信息登记)
5. **主页点击"访客凭证"** → `pages/credential/credential.vue` (凭证列表)
6. **主页点击"NFC凭证"** → `pages/nfc-credential/nfc-credential.vue` (NFC凭证列表)
7. **主页点击"NFC记录"** → `pages/nfc-record/nfc-record.vue` (NFC记录列表)

## 注意事项

1. 所有图片资源需要从 Figma 导出后放置到 `static` 目录
2. 图标建议使用 SVG 格式或 PNG 格式（2x/3x）
3. 页面中的 API 接口需要根据实际后端接口进行配置
4. 表单验证逻辑需要完善
5. 需要配置微信小程序的 AppID 等信息

## 待完成功能

- [ ] 完成所有页面实现
- [ ] 下载并配置所有图片和图标资源
- [ ] 实现表单验证逻辑
- [ ] 配置 API 接口
- [ ] 实现数据持久化
- [ ] 添加错误处理
- [ ] 优化用户体验

## License

MIT


