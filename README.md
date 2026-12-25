# 粉笔网页端 - 解析视频与题目讨论隐藏脚本 🙈

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

一款面向 [粉笔网页端](https://www.fenbi.com/)（`www.fenbi.com` / `spa.fenbi.com`，覆盖公考、事业单位、教资、考研等全站考试科目）的轻量级油猴用户脚本。

在题目解析页面中，脚本会**零闪烁隐藏「解析视频」与「题目讨论」模块**，并在脚本管理器菜单中提供各自独立的开关，让你按需显示或隐藏，更专注于文字解析与复盘。

## 📦 支持控制的模块

| 模块 | 默认状态 | 匹配选择器 | 行为说明 |
| --- | --- | --- | --- |
| 解析视频 | 默认隐藏 | `section[id^="section-video-"]` | 零闪烁隐藏，并自动拦截隐藏状态下的音视频播放 |
| 题目讨论 | 默认隐藏 | `section[id^="section-discussion-"]` | 零闪烁隐藏，减少评论干扰，需要时随时恢复显示 |

> 其余模块（**文字解析**、**考点**、**来源**、**笔记**等）均保持原样，不受任何影响。

## ✨ 核心特性

+ **零闪烁、不破坏页面结构**：在 `document-start` 阶段注入 CSS 规则完成隐藏，避免直接删除 SPA 前端框架（Angular）托管的 DOM 节点，切题、翻页与路由切换流畅无报错。
+ **独立按需开关 & 状态记忆**：油猴菜单分别为「解析视频」与「题目讨论」提供独立开关，切换后即时生效并自动持久化偏好（`GM_setValue` / `GM_getValue`，不可用时自动回退至 `localStorage`），无需禁用脚本或刷新页面。
+ **动态加载与后台播放拦截**：天然适配多题解析与动态渲染内容；通过事件捕获与 `MutationObserver`，自动暂停隐藏视频版块内的音视频播放。
+ **轻量零依赖**：纯原生 JavaScript 编写，零构建依赖，无需高频轮询定时器，对页面性能几乎零影响。

## 🖥️ 安装与使用

### 1. 安装用户脚本管理器

推荐使用 **Tampermonkey**（同时兼容 Violentmonkey / ScriptCat）：

+ [Chrome 安装地址](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
+ [Edge 安装地址](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
+ [Firefox 安装地址](https://addons.mozilla.org/firefox/addon/tampermonkey/)

### 2. 安装本脚本

点击以下任一链接即可一键安装（脚本已配置 `@updateURL` / `@downloadURL`，支持自动检测更新）：

+ [GitHub Raw 直链安装](https://raw.githubusercontent.com/TianchunGu/Fenbi-Hide-Video/main/fenbi-hide-video.user.js)
+ [jsDelivr 加速镜像安装](https://cdn.jsdelivr.net/gh/TianchunGu/Fenbi-Hide-Video@main/fenbi-hide-video.user.js)（国内网络更友好）

在脚本管理器弹出的确认页面中点击“安装”即可。

### 3. 日常使用与按需切换

+ 安装启用后访问粉笔网页端查看题目解析时，「解析视频」与「题目讨论」默认隐藏，无需额外操作。
+ 点击浏览器工具栏中的脚本管理器图标，即可按需独立切换两个模块：
  + **解析视频**：`🙈 解析视频：已隐藏（点击显示）` / `👁️ 解析视频：已显示（点击隐藏）`
  + **题目讨论**：`🙈 题目讨论：已隐藏（点击显示）` / `👁️ 题目讨论：已显示（点击隐藏）`

## 🖼️ 效果预览

以下截图展示了隐藏解析视频前后的对比效果；「题目讨论」采用相同的零闪烁隐藏机制，可独立开关：

**隐藏前：**

![隐藏前](./img/BeforeHide.png)

**隐藏后：**

![隐藏后](./img/AfterHide.png)

## ❓ 问题反馈

如果在使用过程中遇到任何问题，或有功能改进建议，欢迎在本仓库的 [**Issues**](https://github.com/TianchunGu/Fenbi-Hide-Video/issues) 页面提出。

## 📄 开源许可

本脚本基于 [MIT License](LICENSE) 开源。
