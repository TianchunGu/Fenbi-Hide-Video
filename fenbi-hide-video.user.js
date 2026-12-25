// ==UserScript==
// @name         粉笔网页端 - 隐藏解析视频脚本
// @name:en      Fenbi Web - Hide Analysis Video
// @namespace    https://github.com/TianchunGu/Fenbi-Hide-Video
// @version      5.0.0
// @description  自动隐藏粉笔网页端题目解析中的视频模块，零闪烁、不破坏页面结构，支持在油猴菜单中一键切换显示/隐藏。
// @description:en Automatically hide analysis video sections on Fenbi web pages without flicker or breaking SPA DOM, with a menu toggle to temporarily show/hide them.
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

  const VIDEO_SELECTOR = 'section[id^="section-video-"]';
  const MEDIA_SELECTOR = 'video, audio';
  const STYLE_ID = 'fenbi-hide-video-style';
  const ENABLED_CLASS = 'fenbi-hide-video-enabled';
  const STORAGE_KEY = 'fenbi_hide_video_enabled';

  let hideEnabled = readEnabled();
  let menuCommandId = null;
  let menuRegisteredOnce = false;
  let observerStarted = false;

  function readEnabled() {
    if (typeof GM_getValue === 'function') {
      try {
        return Boolean(GM_getValue(STORAGE_KEY, true));
      } catch (_) {
        // Fallback to localStorage below if GM storage fails.
      }
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === null) return true;
      return saved !== 'false';
    } catch (_) {
      return true;
    }
  }

  function writeEnabled(val) {
    const enabled = Boolean(val);
    if (typeof GM_setValue === 'function') {
      try {
        GM_setValue(STORAGE_KEY, enabled);
        return;
      } catch (_) {
        // Fallback to localStorage below if GM storage fails.
      }
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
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
    style.textContent = `html.${ENABLED_CLASS} ${VIDEO_SELECTOR} { display: none !important; }`;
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

  function pauseHiddenMedia(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    root.querySelectorAll(VIDEO_SELECTOR).forEach(pauseMediaInSection);
  }

  function applyState() {
    ensureStyle();
    if (!document.documentElement) return;

    document.documentElement.classList.toggle(ENABLED_CLASS, hideEnabled);
    if (hideEnabled) {
      pauseHiddenMedia(document);
    }
  }

  function toggleEnabled() {
    hideEnabled = !hideEnabled;
    writeEnabled(hideEnabled);
    applyState();
    registerMenu();
  }

  function registerMenu() {
    if (typeof GM_registerMenuCommand !== 'function') return;

    if (typeof GM_unregisterMenuCommand === 'function') {
      if (menuCommandId !== null) {
        try {
          GM_unregisterMenuCommand(menuCommandId);
        } catch (_) {
          // Ignore if command was already removed by the userscript manager.
        }
      }
      const label = hideEnabled
        ? '🙈 解析视频：已隐藏（点击临时显示）'
        : '👁️ 解析视频：已显示（点击重新隐藏）';
      menuCommandId = GM_registerMenuCommand(label, toggleEnabled);
      return;
    }

    if (!menuRegisteredOnce) {
      menuCommandId = GM_registerMenuCommand('🙈 切换解析视频显示/隐藏', toggleEnabled);
      menuRegisteredOnce = true;
    }
  }

  function handlePlayCapture(event) {
    if (!hideEnabled) return;
    const target = event.target;
    if (
      target instanceof Element &&
      target.matches(MEDIA_SELECTOR) &&
      target.closest(VIDEO_SELECTOR)
    ) {
      pauseElement(target, true);
    }
  }

  function startObserver() {
    if (observerStarted || typeof MutationObserver !== 'function') return;
    const target = document.body || document.documentElement;
    if (!target) return;

    observerStarted = true;
    const observer = new MutationObserver((mutations) => {
      if (!hideEnabled) return;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches && node.matches(VIDEO_SELECTOR)) {
            pauseMediaInSection(node);
          } else if (node.closest && node.closest(VIDEO_SELECTOR)) {
            if (node.matches && node.matches(MEDIA_SELECTOR)) {
              pauseElement(node, false);
            }
            if (typeof node.querySelectorAll === 'function') {
              node.querySelectorAll(MEDIA_SELECTOR).forEach((media) => pauseElement(media, false));
            }
          } else if (typeof node.querySelectorAll === 'function') {
            pauseHiddenMedia(node);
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
  registerMenu();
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
