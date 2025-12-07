# 静态资源说明

本目录存放项目的静态资源文件，包括图片和图标。

## 目录结构

```
static/
├── images/          # 图片资源
│   ├── banner.jpg              # 欢迎页 Banner
│   ├── home-banner.jpg         # 主页 Banner
│   └── default-avatar.png      # 默认头像
└── icons/          # 图标资源
    ├── back.png                # 返回按钮
    ├── language.png            # 语言切换
    ├── more.png                # 更多选项
    ├── signal.png              # 信号图标
    ├── battery.png             # 电池图标
    ├── appointment.png         # 访客预约图标
    ├── credential.png          # 访客凭证图标
    ├── nfc-credential.png      # NFC凭证图标
    ├── record.png              # 访客记录图标
    ├── nfc-record.png          # NFC记录图标
    ├── calendar.png            # 日历图标
    ├── camera.png              # 相机图标
    ├── arrow-right.png         # 右箭头图标
    ├── sort.png                # 排序图标
    ├── edit.png                # 编辑图标
    ├── add.png                 # 添加图标
    ├── export.png              # 导出图标
    ├── plus.png                # 加号图标
    ├── minus.png               # 减号图标
    └── info.png                # 信息图标
```

## 图片资源获取方式

### 从 Figma 导出图片

1. 打开 Figma 设计文件
2. 选中需要导出的图片或图标
3. 在右侧属性面板找到 "Export" 选项
4. 选择导出格式：
   - 图标：PNG 格式，2x 或 3x 分辨率
   - Banner 图片：PNG 或 JPG 格式，原尺寸
5. 导出后保存到对应目录

### 图标规格

- **功能图标**：建议 48x48px (2x) 或 72x72px (3x)
- **小图标**（返回、箭头等）：建议 44x44px (2x) 或 66x66px (3x)
- **状态栏图标**：建议 32x32px (2x) 或 48x48px (3x)

### Banner 图片规格

- **欢迎页 Banner**：375x178px (1x) 或 750x356px (2x)
- **主页 Banner**：375x370px (1x) 或 750x740px (2x)

## 占位图片

在开发过程中，可以使用占位图片。所有图片路径在代码中已经配置好，只需将实际图片文件放置到对应目录即可。

## 注意事项

1. 图片文件名必须与代码中引用的路径完全一致
2. 建议使用 2x 或 3x 图片以适应高分辨率屏幕
3. 图片文件大小建议控制在合理范围内，避免影响加载速度
4. 图标建议使用 PNG 格式，支持透明背景


