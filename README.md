# 粉笔网页端 - 隐藏解析视频脚本 🙈

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

这是一个为 [粉笔网页端](https://www.fenbi.com/)（包括 `www.fenbi.com` 与 `spa.fenbi.com`）设计的油猴用户脚本，适用于粉笔网页端各考试科目的题目解析页面，并不局限于教师端。

它的核心功能是**零闪烁自动隐藏题目解析中的视频模块**，并拦截隐藏状态下的音视频播放，帮助你专注于文字和图片解析，避免视频干扰，提升刷题与复习效率。

## ✨ 功能特点

+ **零闪烁自动隐藏**：在 `document-start` 阶段注入 CSS 规则，视频版块渲染前即完成隐藏，不破坏 SPA 前端框架托管的 DOM 结构，避免切题或切换路由时产生异常，也不会误伤文字解析、考点分析、笔记等其他模块。
+ **适配动态加载与多视频**：覆盖页面初始加载、翻页及向下滚动动态加载的多道题目；同时通过事件捕获与 `MutationObserver`，自动暂停隐藏视频版块内的音视频播放。
+ **一键临时显示/隐藏**：通过油猴扩展菜单即可随时切换显示或隐藏解析视频，并自动记住开关状态。遇到难题想看视频时，无需禁用脚本或刷新页面。
+ **轻量无依赖**：纯原生 JavaScript 编写，零构建依赖，无需高频定时器轮询，对页面性能几乎零影响。

## 🖥️ 安装与使用

### 1. 安装用户脚本管理器

首先需要在浏览器中安装一个用户脚本管理器扩展，推荐使用 **Tampermonkey**（也兼容 Violentmonkey / ScriptCat）：

+ [Chrome 安装地址](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
+ [Edge 安装地址](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
+ [Firefox 安装地址](https://addons.mozilla.org/firefox/addon/tampermonkey/)

### 2. 安装本脚本

点击以下任一链接即可一键安装（脚本已配置 `@updateURL` / `@downloadURL`，支持后续自动检测更新）：

+ [GitHub Raw 直链安装](https://raw.githubusercontent.com/TianchunGu/Fenbi-Hide-Video/main/fenbi-hide-video.user.js)
+ [jsDelivr 加速镜像安装](https://cdn.jsdelivr.net/gh/TianchunGu/Fenbi-Hide-Video@main/fenbi-hide-video.user.js)（国内网络更友好）

在脚本管理器弹出的确认页面中点击“安装”即可。

### 3. 日常使用与临时显示

+ **默认状态**：安装启用后访问粉笔网页端查看题目解析时，解析视频模块会被自动隐藏，无需额外操作。
+ **临时查看视频**：点击浏览器工具栏中的脚本管理器图标，在菜单中点击 **“🙈 解析视频：已隐藏（点击临时显示）”** 即可立即恢复显示；再次点击 **“👁️ 解析视频：已显示（点击重新隐藏）”** 即可重新隐藏并记住你的选择。

## 🖼️ 效果截图

**隐藏前：**

![隐藏前](./img/BeforeHide.png)

**隐藏后：**

![隐藏后](./img/AfterHide.png)

## ❓ 问题反馈

如果在使用过程中遇到任何问题，或有功能改进建议，欢迎在本仓库的 [**Issues**](https://github.com/TianchunGu/Fenbi-Hide-Video/issues) 页面提出。

## 📄 开源许可

本脚本基于 [MIT License](LICENSE) 开源。
