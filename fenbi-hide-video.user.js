// ==UserScript==
// @name         粉笔网页端 - 隐藏解析视频脚本
// @name:en      Fenbi Web - Hide Analysis Video
// @namespace    https://github.com/TianchunGu/Fenbi-Hide-Video
// @version      5.1.0
// @description  自动隐藏粉笔网页端题目解析中的「解析视频」与「题目讨论」模块，零闪烁、不破坏页面结构，支持在油猴菜单中分别按需开关。
// @description:en Automatically hide "Analysis Video" and "Question Discussion" sections on Fenbi web pages without flicker or breaking SPA DOM, with independent menu toggles.
// @author       TianchunGu
// @match        https://www.fenbi.com/*
// @match        https://spa.fenbi.com/*
// @icon         https://www.fenbi.com/favicon.ico
// @homepageURL  https://github.com/TianchunGu/Fenbi-Hide-Video
// @supportURL   https://github.com/TianchunGu/Fenbi-Hide-Video/issues
// @updateURL    https://raw.githubusercontent.com/TianchunGu/Fenbi-Hide-Video/main/fenbi-hide-video.user.js
// @downloadURL  https://raw.githubusercontent.com/TianchunGu/Fenbi-Hide-Video/main/fenbi-hide-video.user.js
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  const MODULES = [
    {
      key: 'video',
      label: '解析视频',
      selector: 'section[id^="section-video-"]',
      enabledClass: 'fenbi-hide-video-enabled',
      storageKey: 'fenbi_hide_video_enabled',
      defaultEnabled: true,
      pauseMedia: true,
    },
    {
      key: 'discussion',
      label: '题目讨论',
      selector: 'section[id^="section-discussion-"]',
      enabledClass: 'fenbi-hide-discussion-enabled',
      storageKey: 'fenbi_hide_discussion_enabled',
      defaultEnabled: true,
      pauseMedia: false,
    },
  ];

  const MEDIA_SELECTOR = 'video, audio';
  const STYLE_ID = 'fenbi-hide-video-style';

  const state = {};
  for (const mod of MODULES) {
    state[mod.key] = readEnabled(mod.storageKey, mod.defaultEnabled);
  }

  let menuCommandIds = [];
  let menusRegisteredOnce = false;
  let observerStarted = false;

  function readEnabled(storageKey, defaultEnabled) {
    if (typeof GM_getValue === 'function') {
      try {
        return Boolean(GM_getValue(storageKey, defaultEnabled));
      } catch (_) {
        // Fallback to localStorage below if GM storage fails.
      }
    }
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === null) return defaultEnabled;
      return saved !== 'false';
    } catch (_) {
      return defaultEnabled;
    }
  }

  function writeEnabled(storageKey, val) {
    const enabled = Boolean(val);
    if (typeof GM_setValue === 'function') {
      try {
        GM_setValue(storageKey, enabled);
        return;
      } catch (_) {
        // Fallback to localStorage below if GM storage fails.
      }
    }
    try {
      window.localStorage.setItem(storageKey, String(enabled));
    } catch (_) {
      // Ignore storage errors in restricted contexts.
    }
  }

  function ensureStyle() {
    const existing = document.getElementById(STYLE_ID);
    if (existing) return existing;

    const target = document.head || document.documentElement;
    if (!target) return null;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = MODULES.map(
      (mod) => `html.${mod.enabledClass} ${mod.selector} { display: none !important; }`
    ).join('\n');
    target.appendChild(style);
    return style;
  }

  function pauseElement(el, force = false) {
    if (!el || typeof el.pause !== 'function') return;
    if (force || !el.paused) {
      try {
        el.pause();
      } catch (_) {
        // Ignore pause errors on detached or uninitialized media elements.
      }
    }
  }

  function pauseMediaInSection(section) {
    if (!section || typeof section.querySelectorAll !== 'function') return;
    section.querySelectorAll(MEDIA_SELECTOR).forEach((media) => pauseElement(media, false));
  }

  function pauseHiddenMedia(root, selector) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    root.querySelectorAll(selector).forEach(pauseMediaInSection);
  }

  function getActiveMediaModules() {
    return MODULES.filter((mod) => mod.pauseMedia && state[mod.key]);
  }

  function applyState() {
    ensureStyle();
    if (!document.documentElement) return;

    for (const mod of MODULES) {
      const enabled = Boolean(state[mod.key]);
      document.documentElement.classList.toggle(mod.enabledClass, enabled);
      if (mod.pauseMedia && enabled) {
        pauseHiddenMedia(document, mod.selector);
      }
    }
  }

  function toggleModule(mod) {
    state[mod.key] = !state[mod.key];
    writeEnabled(mod.storageKey, state[mod.key]);
    applyState();
    registerMenus();
  }

  function registerMenus() {
    if (typeof GM_registerMenuCommand !== 'function') return;

    if (typeof GM_unregisterMenuCommand === 'function') {
      for (const id of menuCommandIds) {
        try {
          GM_unregisterMenuCommand(id);
        } catch (_) {
          // Ignore if command was already removed by the userscript manager.
        }
      }
      menuCommandIds = [];

      for (const mod of MODULES) {
        const label = state[mod.key]
          ? `🙈 ${mod.label}：已隐藏（点击显示）`
          : `👁️ ${mod.label}：已显示（点击隐藏）`;
        const id = GM_registerMenuCommand(label, () => toggleModule(mod));
        menuCommandIds.push(id);
      }
      return;
    }

    if (!menusRegisteredOnce) {
      for (const mod of MODULES) {
        const id = GM_registerMenuCommand(`🙈 切换${mod.label}显示/隐藏`, () => toggleModule(mod));
        menuCommandIds.push(id);
      }
      menusRegisteredOnce = true;
    }
  }

  function handlePlayCapture(event) {
    const activeMediaModules = getActiveMediaModules();
    if (activeMediaModules.length === 0) return;

    const target = event.target;
    if (!(target instanceof Element) || !target.matches(MEDIA_SELECTOR)) return;

    for (const mod of activeMediaModules) {
      if (target.closest(mod.selector)) {
        pauseElement(target, true);
        return;
      }
    }
  }

  function startObserver() {
    if (observerStarted || typeof MutationObserver !== 'function') return;
    const target = document.body || document.documentElement;
    if (!target) return;

    observerStarted = true;
    const observer = new MutationObserver((mutations) => {
      const activeMediaModules = getActiveMediaModules();
      if (activeMediaModules.length === 0) return;

      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType !== 1) continue;
          for (const mod of activeMediaModules) {
            if (node.matches && node.matches(mod.selector)) {
              pauseMediaInSection(node);
            } else if (node.closest && node.closest(mod.selector)) {
              if (node.matches && node.matches(MEDIA_SELECTOR)) {
                pauseElement(node, false);
              }
              if (typeof node.querySelectorAll === 'function') {
                node.querySelectorAll(MEDIA_SELECTOR).forEach((media) => pauseElement(media, false));
              }
            } else if (typeof node.querySelectorAll === 'function') {
              pauseHiddenMedia(node, mod.selector);
            }
          }
        }
      }
    });

    observer.observe(target, {
      childList: true,
      subtree: true,
    });
  }

  // Inject CSS and apply state as early as possible to avoid visual flicker.
  applyState();
  registerMenus();
  document.addEventListener('play', handlePlayCapture, true);

  if (document.body) {
    startObserver();
  } else {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        applyState();
        startObserver();
      },
      { once: true }
    );
  }
})();
