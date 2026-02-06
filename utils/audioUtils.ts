
let audioCtx: AudioContext | null = null;

/**
 * 播放一个轻快的 UI 点击音效
 * 使用 Web Audio API 实时生成，避免加载外部音频文件导致的延迟
 */
export const playClickSound = () => {
  try {
    // 惰性初始化 AudioContext
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    // 处理浏览器自动播放政策，如果状态被挂起则尝试恢复
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    // 使用正弦波产生清脆的按键声
    oscillator.type = 'sine';
    
    // 设定一个快速下降的频率包络，产生“嘀嗒”的拟物感
    const now = audioCtx.currentTime;
    const duration = 0.08; // 80毫秒，极短的反馈
    
    oscillator.frequency.setValueAtTime(1200, now);
    oscillator.frequency.exponentialRampToValueAtTime(400, now + duration);

    // 设定音量包络，快速淡出避免爆音
    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(now);
    oscillator.stop(now + duration);
  } catch (e) {
    // 静默处理不支持或受限的情况，不干扰主逻辑
    console.warn('Audio feedback failed', e);
  }
};
