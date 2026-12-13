// ScrollWatcher.jsx —— 客户端组件，只负责加类名
'use client';
import { useEffect } from 'react';

export default function ScrollWatcher({ targetSelector, threshold = 80, className = 'solid' }) {
  useEffect(() => {
    const el = document.querySelector(targetSelector);
    if (!el) return;

    const onScroll = () => {
      el.classList.toggle(className, window.scrollY > threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // 初始化判断一次
    return () => window.removeEventListener('scroll', onScroll);
  }, [targetSelector, threshold, className]);

  return null; // 不渲染任何东西
}