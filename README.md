# 🍽️ 家庭菜单 - 微信小程序

> 一个简洁实用的家庭菜单管理小程序，帮助您整理和浏览各类家常菜的菜谱。

## 📱 项目简介

家庭菜单是一款基于微信小程序的菜谱浏览应用，采用左右分栏的交互设计：
- **左侧**：一级分类菜单（炒菜、炖菜、油炸、烧烤、主食）
- **右侧**：对应的菜品列表
- **详情页**：展示菜品图片、用料和详细做法

## 🛠️ 技术栈

- **框架**：微信小程序
- **开发语言**：TypeScript
- **样式预处理**：LESS
- **渲染引擎**：Skyline（高性能渲染）
- **组件框架**：glass-easel
- **编译工具**：esbuild + SWC

## 📁 项目结构

```
FamilyMenu/
├── miniprogram/                 # 小程序主目录
│   ├── app.json                 # 全局配置文件（页面路由、窗口配置、Skyline设置）
│   ├── app.less                 # 全局样式文件
│   ├── app.ts                   # 应用入口文件
│   ├── sitemap.json             # 微信爬虫地图配置文件
│   │
│   ├── components/              # 公共组件目录
│   │   └── navigation-bar/      # 自定义导航栏组件
│   │       ├── navigation-bar.json      # 组件配置
│   │       ├── navigation-bar.less      # 组件样式
│   │       ├── navigation-bar.ts        # 组件逻辑
│   │       └── navigation-bar.wxml      # 组件模板
│   │
│   ├── pages/                   # 页面目录
│   │   ├── index/              # 首页（主菜单页面）
│   │   │   ├── index.json      # 页面配置
│   │   │   ├── index.less      # 页面样式
│   │   │   ├── index.ts        # 页面逻辑（分类切换、菜品列表）
│   │   │   └── index.wxml      # 页面模板（左右分栏布局）
│   │   │
│   │   ├── dish-detail/        # 菜品详情页
│   │   │   ├── dish-detail.json       # 页面配置
│   │   │   ├── dish-detail.less       # 页面样式
│   │   │   ├── dish-detail.ts         # 页面逻辑（菜品数据、用料做法）
│   │   │   └── dish-detail.wxml       # 页面模板（图片+内容）
│   │   │
│   │   └── logs/              # 日志页面（模板自带）
│   │       ├── logs.json
│   │       ├── logs.less
│   │       ├── logs.ts
│   │       └── logs.wxml
│   │
│   ├── images/                 # 图片资源目录
│   │   ├── 炒菜-*.jpg         # 炒菜类菜品图片（宫保鸡丁、鱼香肉丝等）
│   │   ├── 炖菜-*.jpg         # 炖菜类菜品图片（红烧肉、清炖鸡汤等）
│   │   ├── 油炸-*.jpg         # 油炸类菜品图片（炸鸡腿、炸薯条等）
│   │   ├── 烧烤-*.jpg          # 烧烤类菜品图片（烤羊肉串、烤牛排等）
│   │   └── 主食-*.jpg          # 主食类菜品图片（蛋炒饭、兰州拉面等）
│   │
│   └── utils/                  # 工具函数目录
│       └── util.ts             # 工具函数（时间格式化等）
│
├── typings/                     # TypeScript 类型定义目录
│   ├── index.d.ts              # 入口类型定义
│   └── types/                   # 类型定义子目录
│       ├── index.d.ts          # 内部类型定义
│       └── wx/                 # 微信API类型定义
│           ├── lib.wx.*.d.ts   # 各类微信API类型
│
├── package.json                # npm 包配置文件
├── tsconfig.json               # TypeScript 编译配置
├── project.config.json         # 微信开发者工具项目配置
└── README.md                   # 项目说明文档
```

## 📄 核心文件说明

### 全局配置

#### `miniprogram/app.json`
- **作用**：定义小程序的全局配置
- **内容**：
  - `pages`：页面路由配置
  - `window`：窗口样式（导航栏、背景色等）
  - `rendererOptions`：Skyline 渲染引擎配置
  - `componentFramework`：组件框架设置（glass-easel）

#### `miniprogram/app.ts`
- **作用**：小程序入口文件
- **功能**：
  - 管理全局数据（`globalData`）
  - 处理应用生命周期（`onLaunch`、`onShow`、`onHide`）
  - 微信登录逻辑
  - 日志存储

#### `miniprogram/app.less`
- **作用**：全局样式文件
- **内容**：定义全局样式变量和通用样式

### 页面文件

#### 1. 首页（`pages/index/`）
- **功能**：主菜单界面，采用左右分栏布局
  - **左侧**：5个一级分类（炒菜、炖菜、油炸、烧烤、主食）
  - **右侧**：当前分类下的菜品列表
- **交互**：
  - 点击左侧分类切换菜品列表
  - 点击菜品跳转详情页

#### 2. 菜品详情页（`pages/dish-detail/`）
- **功能**：展示单个菜品的详细信息
- **内容**：
  - 菜品图片（渐变背景）
  - 用料清单
  - 详细做法步骤
- **交互**：点击返回按钮返回首页

#### 3. 日志页面（`pages/logs/`）
- **功能**：查看应用日志（模板自带页面）

### 组件文件

#### 导航栏组件（`components/navigation-bar/`）
- **作用**：自定义可复用的导航栏组件
- **功能**：
  - 支持返回按钮
  - 自定义标题
  - 自定义颜色和背景

### 图片资源

#### `miniprogram/images/`
- **内容**：30道菜品的渐变背景图片
- **分类**：
  - 🍳 **炒菜**（6张）：宫保鸡丁、鱼香肉丝、红烧茄子、番茄炒蛋、蒜蓉西兰花、干煸四季豆
  - 🍲 **炖菜**（6张）：红烧肉、糖醋排骨、清炖鸡汤、冬瓜排骨汤、番茄牛肉汤、萝卜炖牛腩
  - 🍗 **油炸**（6张）：炸鸡腿、炸薯条、炸丸子、糖醋里脊、香煎带鱼、炸鸡米花
  - 🍖 **烧烤**（6张）：烤羊肉串、烤牛排、烤鸡翅、烤茄子、烤玉米、烤五花肉
  - 🍚 **主食**（6张）：蛋炒饭、兰州拉面、肉包子、馒头、水饺、扬州炒饭
- **格式**：JPG，每张约8-9KB

### 配置文件

#### `project.config.json`
- **作用**：微信开发者工具项目配置
- **关键配置**：
  - `miniprogramRoot`：小程序代码目录
  - `compileType`：编译类型（miniprogram）
  - `setting`：编译选项（TypeScript、LESS编译等）
  - `libVersion`：微信基础库版本

#### `tsconfig.json`
- **作用**：TypeScript 编译器配置

#### `package.json`
- **作用**：npm 包管理配置
- **开发依赖**：
  - `miniprogram-api-typings`：微信 API 类型定义

## 🚀 快速开始

### 环境要求

- Node.js >= 14.0.0
- 微信开发者工具 >= 1.05.0
- 微信基础库 >= 2.32.3

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd FamilyMenu
   ```

2. **安装依赖**（如需要）
   ```bash
   npm install
   ```

3. **打开项目**
   - 打开微信开发者工具
   - 点击"导入项目"
   - 选择项目根目录
   - AppID: `wx561b7d973571e803`（或使用测试号）

4. **编译运行**
   - 在微信开发者工具中点击"编译"
   - 点击"预览"生成二维码
   - 使用微信扫描二维码预览

### 目录规范

```
文件命名规范：
- 页面文件：index、dish-detail、logs（小写+中划线）
- 组件文件：navigation-bar（小写+中划线）
- 图片文件：分类-菜名.jpg（如：炒菜-宫保鸡丁.jpg）
```

## 🎨 功能特点

1. **左右分栏设计**：分类导航在左，菜品列表在右，操作便捷
2. **清晰的分类体系**：5大分类，覆盖常见家常菜
3. **详细的菜品信息**：每道菜配有图片、用料和做法
4. **美观的视觉效果**：渐变背景、emoji图标、流畅动画
5. **优化的性能**：使用 Skyline 渲染引擎，加载快速
6. **TypeScript 支持**：类型安全，开发体验好

## 📝 数据结构

### 菜品数据（`dish-detail.ts`）

```typescript
interface DishData {
  name: string;           // 菜名
  image: string;          // 图片路径（如：/images/炒菜-宫保鸡丁.jpg）
  ingredients: string;    // 用料清单（用逗号分隔）
  steps: string[];        // 做法步骤（数组）
}
```

### 分类数据（`index.ts`）

```typescript
interface MenuItem {
  name: string;           // 菜名
  icon: string;           // emoji图标
}
```

## 🔧 开发指南

### 添加新菜品

1. **在 `index.ts` 中添加菜品数据**
   - 在对应的分类数组中添加 `{ name: '菜名', icon: '🍽️' }`

2. **在 `dish-detail.ts` 中添加详细信息**
   ```typescript
   '新菜品名': {
     image: '/images/分类-新菜品名.jpg',
     ingredients: '原料1、原料2...',
     steps: [
       '步骤1',
       '步骤2',
       '...'
     ]
   }
   ```

3. **添加菜品图片**
   - 在 `miniprogram/images/` 目录下添加图片
   - 文件命名：`分类-菜名.jpg`
   - 推荐尺寸：800×600px
   - 推荐大小：< 100KB

### 修改样式

- 全局样式：`app.less`
- 页面样式：`pages/*/页面名.less`
- 组件样式：`components/*/组件名.less`

### 组件使用

项目中使用了自定义导航栏组件：

```html
<navigation-bar 
  title="页面标题" 
  back="{{true}}" 
  color="black" 
  background="#FFF">
</navigation-bar>
```

## 📚 相关文档

- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [Skyline 渲染引擎](https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/)
- [glass-easel 组件框架](https://github.com/wechat-miniprogram/glass-easel)
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [LESS 官方文档](http://lesscss.org/)

## ⚠️ 注意事项

1. **图片大小限制**：微信小程序对代码包有 2MB 限制，请确保图片资源精简
2. **中文路径**：微信开发者工具对中文路径支持良好，但建议避免过长的文件名
3. **API 兼容**：部分 API 需要在真机上测试，模拟器可能不支持
4. **登录凭证**：生产环境请妥善处理微信登录和用户凭证

## 📄 许可证

本项目仅供学习交流使用。

## 🙏 致谢

- 微信小程序团队提供的开发框架和工具
- glass-easel 组件框架的开发者
- 所有开源项目的贡献者

---

**🍳 祝您烹饪愉快！**
