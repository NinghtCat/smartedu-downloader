# 国家中小学智慧教育平台 - 资源下载工具（Web版）

一个用于从国家中小学智慧教育平台下载教学资源（PDF教材、课件等）的Web工具，解决平台的CORS跨域和认证问题。

## ✨ 功能特性

- 🔍 **智能解析** - 自动提取资源的真实下载地址
- 📋 **一键复制** - 快速获取下载链接
- 🔐 **Token支持** - 可选配置登录凭证，提高下载成功率
- 💻 **本地运行** - 无需安装，浏览器即可使用
- 🎨 **现代化UI** - 简洁美观的界面设计

---

## 📦 安装教程

### 前置要求

- **Node.js** v14.0 或更高版本

### 方式一：使用提供的安装包（推荐Windows用户）

1. 双击运行项目中的 `nodejs-v20.11.0-x64.msi`
2. 按照安装向导完成Node.js安装
3. 重启终端/命令行窗口

### 方式二：从官网下载

1. 访问 [Node.js官网](https://nodejs.org/)
2. 下载并安装LTS版本
3. 验证安装：
   ```bash
   node --version
   npm --version
   ```

### 安装项目依赖

```bash
# 进入项目目录
cd tchMeterial

# 安装依赖包
npm install
```

---

## 🚀 使用方法

### 启动应用

#### Windows用户（推荐）

直接双击运行 `启动.bat`，脚本会自动：
- 检测Node.js是否安装
- 自动安装依赖（首次运行）
- 启动服务器

#### 所有平台

```bash
# 启动服务器
npm start

# 或使用
node server.js
```

启动成功后会显示：
```
🚀 服务器已启动！
📍 访问地址: http://localhost:3000
💡 按 Ctrl+C 停止服务器
```

### 访问应用

打开浏览器访问：**http://localhost:3000**

---

## 📖 使用指南

### 基本使用

1. **获取资源链接**
   - 访问 [国家中小学智慧教育平台](https://basic.smartedu.cn/)
   - 找到需要的教材或资源
   - 复制浏览器地址栏的URL

2. **解析链接**
   - 将URL粘贴到工具的输入框中
   - 点击「🔍 解析链接」按钮
   - 等待解析完成

3. **下载资源**
   - 解析成功后会显示真实下载地址
   - 点击「📋 复制链接」按钮
   - 将链接粘贴到浏览器或下载工具中下载

### 高级功能：设置Access Token

部分资源需要登录才能下载，配置Token可提高成功率：

#### 获取Token步骤

1. **登录平台**
   - 访问 https://auth.smartedu.cn/uias/login
   - 使用账号登录（如无账号需先注册）

2. **打开开发者工具**
   - 按 `F12` 或 `Ctrl+Shift+I`
   - 或右键 → 检查/审查元素

3. **执行代码获取Token**
   - 切换到「Console」（控制台）标签
   - 粘贴以下代码并回车：

```javascript
(function() {
    const authKey = Object.keys(localStorage).find(key => key.startsWith("ND_UC_AUTH"));
    if (!authKey) {
        console.error("未找到 Access Token，请确保已登录！");
        return;
    }
    const tokenData = JSON.parse(localStorage.getItem(authKey));
    const accessToken = JSON.parse(tokenData.value).access_token;
    console.log("%cAccess Token:", "color: green; font-weight: bold", accessToken);
})();
```

4. **复制Token**
   - 控制台会输出绿色的Access Token
   - 复制该Token字符串

5. **配置到工具**
   - 工具会自动从localStorage读取（如在同一浏览器使用）
   - 或手动在代码中配置

### 快捷键

- **Ctrl + Enter** - 快速解析（在输入框中按下）

---

## 🛠️ 技术说明

### 技术栈

- **后端**：Node.js + Express
- **前端**：纯HTML + CSS + JavaScript
- **代理**：axios（解决CORS跨域问题）
- **无需数据库**：所有数据临时处理

### 工作原理

1. 前端接收用户输入的资源URL
2. 通过本地代理服务器转发API请求（避免CORS限制）
3. 解析平台API返回的资源数据
4. 提取真实下载地址并返回给前端
5. 用户可直接下载或复制链接

### API端点

- 代理接口：`/api/proxy?url={资源URL}&token={AccessToken}`
- 静态文件：`/`（提供前端页面）

---

## ⚠️ 注意事项

1. **必须使用本地服务器运行**
   - ❌ 不能直接双击打开HTML文件
   - ✅ 必须通过 `npm start` 启动后访问

2. **Access Token时效性**
   - Token可能会过期，下载失败时需重新获取
   - 未配置Token时部分资源可能无法下载

3. **网络环境**
   - 需要能够访问智慧教育平台的API服务器
   - 如遇网络问题，请检查防火墙或代理设置

4. **资源权限**
   - 部分资源可能需要特定权限或账号等级
   - 请确保账号有权限访问目标资源

---

## 📝 常见问题

### Q: 解析失败怎么办？
A: 检查以下几点：
- URL是否正确（应包含contentId参数）
- 是否需要配置Access Token
- 网络连接是否正常

### Q: 下载的文件损坏？
A: 
- 使用浏览器直接打开链接下载
- 尝试配置Access Token
- 检查下载工具是否支持大文件下载

### Q: 如何批量下载？
A: 目前版本支持单个链接解析，可多次复制不同链接依次下载。

---

## 📄 许可证

MIT License

---

## 🙏 致谢

本项目基于 [tchMaterial-parser](https://github.com/happycola233/tchMaterial-parser) 的Web版本开发，感谢原作者的贡献！

---

**祝您使用愉快！** ✨