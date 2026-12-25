# 粉笔网页端 - 隐藏解析视频脚本 🙈

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

这是一个为 [粉笔网页端](https://www.fenbi.com/)（包括 `www.fenbi.com` 与 `spa.fenbi.com`）设计的油猴用户脚本，适用于粉笔网页端各考试科目的题目解析页面，并不局限于教师端。

它的核心功能是**零闪烁自动隐藏题目解析中的「解析视频」与「题目讨论」模块**，并拦截隐藏视频版块的音视频播放，同时支持在油猴菜单中分别按需开启或关闭，帮助你专注于文字和图片解析，提升刷题与复习效率。

## ✨ 功能特点

+ **零闪烁自动隐藏**：在 `document-start` 阶段注入 CSS 规则，精确匹配「解析视频」（`section[id^="section-video-"]`）与「题目讨论」（`section[id^="section-discussion-"]`），在渲染前即完成隐藏，不破坏 SPA 前端框架托管的 DOM 结构，也不会误伤文字解析、考点、来源、笔记等其他模块。
+ **适配动态加载与多题解析**：覆盖页面初始加载、翻页及向下滚动动态加载的多道题目；同时通过事件捕获与 `MutationObserver`，自动暂停隐藏视频版块内的音视频播放。
+ **独立按需开关**：通过油猴扩展菜单为「解析视频」和「题目讨论」提供各自独立的开关，并分别记住你的选择。遇到难题想看视频或参考讨论时，无需禁用脚本或刷新页面。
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

### 3. 日常使用与按需开关

+ **默认状态**：安装启用后访问粉笔网页端查看题目解析时，「解析视频」与「题目讨论」模块默认隐藏，无需额外操作。
+ **独立切换**：点击浏览器工具栏中的脚本管理器图标，菜单中会提供两个独立开关：
  + **解析视频**：`🙈 解析视频：已隐藏（点击显示）` / `👁️ 解析视频：已显示（点击隐藏）`
  + **题目讨论**：`🙈 题目讨论：已隐藏（点击显示）` / `👁️ 题目讨论：已显示（点击隐藏）`
+ 切换后立即生效，并自动记住各自的显示偏好。

## 🖼️ 效果截图

**隐藏前：**

![隐藏前](./img/BeforeHide.png)

**隐藏后：**

![隐藏后](./img/AfterHide.png)

## ❓ 问题反馈

如果在使用过程中遇到任何问题，或有功能改进建议，欢迎在本仓库的 [**Issues**](https://github.com/TianchunGu/Fenbi-Hide-Video/issues) 页面提出。

## 📄 开源许可

本脚本基于 [MIT License](LICENSE) 开源。
