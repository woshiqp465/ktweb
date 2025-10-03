# KT智能拓客翻译 - 网站复刻版

这是KT智能拓客翻译网站（kttuoke.com）的完整复刻版本，适用于内网部署。

## 项目结构

```
kttuoke-clone/
├── index.html              # 首页
├── css/
│   ├── style.css          # 主样式文件
│   └── pages.css          # 页面专用样式
├── js/
│   ├── main.js            # 主JavaScript文件
│   └── faq.js             # FAQ页面交互脚本
├── images/                # 图片资源目录
│   └── logo.png          # Logo图片
├── pages/
│   ├── download.html      # 软件下载页面
│   ├── pricing.html       # 套餐价格页面
│   ├── news.html          # 出海资讯页面
│   └── faq.html           # 常见问题页面
└── README.md              # 项目说明文件
```

## 功能特性

### 已实现的页面
1. **首页** - 产品介绍、核心功能、支持平台、套餐预览、用户评价
2. **软件下载** - 下载链接、软件特性、系统要求、安装步骤、安全提示
3. **套餐价格** - 详细价格方案、功能对比表、价格FAQ
4. **出海资讯** - 行业资讯文章列表、分页功能、邮件订阅
5. **常见问题** - 分类FAQ、展开/收起交互、分类筛选

### 主要功能
- ✅ 完整的响应式设计（支持移动端）
- ✅ 现代化的UI/UX设计
- ✅ 平滑滚动和动画效果
- ✅ FAQ交互式展开/收起
- ✅ 分类筛选功能
- ✅ 复制邀请码功能
- ✅ 所有原网站的核心内容

## 部署说明

### 方法1: 使用Python内置服务器（推荐）

```bash
# 进入项目目录
cd kttuoke-clone

# Python 3
python3 -m http.server 8000

# 或使用 Python 2
python -m SimpleHTTPServer 8000
```

访问地址：`http://localhost:8000` 或 `http://您的IP地址:8000`

### 方法2: 使用Node.js http-server

```bash
# 安装http-server（如果未安装）
npm install -g http-server

# 进入项目目录并启动
cd kttuoke-clone
http-server -p 8000
```

### 方法3: 使用Nginx

将整个 `kttuoke-clone` 目录复制到Nginx的网站根目录，例如：

```bash
# 复制到Nginx目录
sudo cp -r kttuoke-clone /var/www/html/

# 配置Nginx虚拟主机
sudo nano /etc/nginx/sites-available/kttuoke
```

Nginx配置示例：
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html/kttuoke-clone;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

### 方法4: 使用Apache

```bash
# 复制到Apache目录
sudo cp -r kttuoke-clone /var/www/html/

# 重启Apache
sudo service apache2 restart
```

## 内网访问配置

### 获取本机IP地址

**Windows:**
```cmd
ipconfig
```

**macOS/Linux:**
```bash
ifconfig
# 或
ip addr show
```

### 允许内网访问

启动服务器后，其他同事可以通过以下地址访问：

```
http://您的IP地址:8000
```

例如：`http://192.168.1.100:8000`

### 防火墙配置

如果无法访问，需要开放端口：

**Windows防火墙:**
1. 控制面板 → Windows Defender 防火墙 → 高级设置
2. 入站规则 → 新建规则 → 端口 → TCP → 8000
3. 允许连接

**Linux防火墙（ufw）:**
```bash
sudo ufw allow 8000/tcp
sudo ufw reload
```

**macOS防火墙:**
系统偏好设置 → 安全性与隐私 → 防火墙 → 防火墙选项 → 添加应用程序

## 技术栈

- **HTML5** - 语义化标签
- **CSS3** - 现代化样式、Grid、Flexbox、动画
- **JavaScript (ES6+)** - 交互功能、动画效果
- **响应式设计** - 支持各种屏幕尺寸

## 浏览器兼容性

- ✅ Chrome/Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ IE 11及以下不支持

## 自定义修改

### 修改颜色主题

编辑 `css/style.css` 文件中的CSS变量：

```css
:root {
    --primary-color: #1a73e8;      /* 主色调 */
    --secondary-color: #34a853;    /* 辅助色 */
    --dark-color: #202124;         /* 深色 */
    --light-color: #f8f9fa;        /* 浅色 */
}
```

### 添加Logo图片

将您的logo图片放入 `images/` 目录，并命名为 `logo.png`，或修改HTML文件中的图片路径。

### 修改联系方式

在所有HTML文件中搜索并替换：
- Telegram: `@KTtuoke`
- WhatsApp: `+85268123063`
- Email: `mail@kttuoke.com`

## 注意事项

1. **图片资源**: 当前使用emoji作为图标占位符，您可以替换为实际图片
2. **下载链接**: 软件下载链接指向原网站，请根据需要修改
3. **外部链接**: Telegram、WhatsApp等链接仍指向原网站的联系方式
4. **内容更新**: 可以随时编辑HTML文件更新内容

## 常见问题

### Q: 其他同事无法访问？
A: 检查防火墙设置，确保端口已开放，并确认使用正确的IP地址。

### Q: 页面显示异常？
A: 清除浏览器缓存，使用Ctrl+F5强制刷新。

### Q: 如何修改内容？
A: 直接编辑对应的HTML文件，保存后刷新浏览器即可看到更改。

### Q: 如何添加新页面？
A: 在 `pages/` 目录创建新的HTML文件，并在导航菜单中添加链接。

## 维护和更新

- 定期备份网站文件
- 更新内容时先在本地测试
- 保持文件结构的一致性
- 使用版本控制（如Git）管理代码

## 联系支持

如有技术问题或需要定制开发，请联系技术支持团队。

## 版权声明

本项目仅用于内部学习和测试，请勿用于商业用途。所有内容版权归原网站所有。

---

**最后更新**: 2024-10-03
**版本**: 1.0.0
