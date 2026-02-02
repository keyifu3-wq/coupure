
# 🌍 Coupure 游戏发布：保姆级详细指南

如果你想让全世界的人通过一个网址（比如 `https://my-mow-game.vercel.app`）玩到你的游戏，请按照以下步骤操作。

---

## 🛠 第一步：把代码放到 GitHub 上 (代码仓库)

GitHub 就像是程序员的“云盘”，它是发布网址的基础。

1.  **注册账号**：访问 [GitHub.com](https://github.com/) 注册一个免费账号。
2.  **创建仓库 (New Repository)**：
    *   登录后，点击右上角的 **+** 号，选择 **New repository**。
    *   **Repository name** 输入：`mow-and-dash`。
    *   选择 **Public**（公开）。
    *   点击底部的绿按钮 **Create repository**。
3.  **上传代码**：
    *   在新建好的页面点击蓝色链接 **"uploading an existing file"**（上传现有文件）。
    *   把你电脑里所有的项目文件（`index.html`, `App.tsx`, `package.json` 等等）全部拖进去。
    *   等待进度条走完，点击底部的绿色按钮 **Commit changes**。

---

## 🚀 第二步：使用 Vercel 将仓库变成网址 (正式上线)

Vercel 会自动读取你的 GitHub 代码并把它构建成一个真正的网站。

1.  **登录 Vercel**：访问 [Vercel.com](https://vercel.com/)，点击 **Signup**，选择 **Continue with GitHub**（这步很重要，直接关联你的账号）。
2.  **导入项目**：
    *   进入 Vercel 控制台后，点击 **Add New > Project**。
    *   你会看到你刚才在 GitHub 创建的 `mow-and-dash` 仓库，点击旁边的 **Import** 按钮。
3.  **一键部署**：
    *   在接下来的配置页面中，你**不需要修改任何参数**。
    *   直接点击最下方的 **Deploy**（部署）按钮。
4.  **完成！**：
    *   屏幕上会出现撒花动画。
    *   你会看到一个预览图和链接，那个以 `.vercel.app` 结尾的链接就是你的游戏地址！

---

## 💡 进阶：如何修改网址的名字？

如果你觉得 Vercel 随机分配的名字太难记（比如 `mow-and-dash-as8d7f.vercel.app`）：

1.  在 Vercel 项目控制台，点击顶部的 **Settings**（设置）。
2.  点击左侧栏的 **Domains**（域名）。
3.  点击现有的域名旁的 **Edit**。
4.  改成你喜欢的名字（如 `my-mow-game`），点击 **Save**。只要没人占用，它就属于你了！

---

## 📱 如何在手机上玩？

1.  直接在手机浏览器（Safari, Chrome, 微信等）里输入你生成的那个网址。
2.  由于我们代码中设置了 `touch-action: none`，你可以获得非常流畅的滑动体验。
3.  **小技巧**：在手机浏览器菜单里选择 **“添加到主屏幕”**，你的游戏就会像一个真正的 App 一样出现在手机桌面上了。

---

## 🛠 如果我修改了代码怎么办？

以后你只要在 GitHub 里点击上传新文件，把改好的代码覆盖进去，**Vercel 会在 30 秒内自动帮你更新网站内容**，你不需要做任何重复操作！
