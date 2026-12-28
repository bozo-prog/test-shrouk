import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Volume2,
  VolumeX,
  Sliders,
  X,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  Copy,
  Check,
  Upload,
  Plus,
  Trash2,
  Play,
  Heart,
  Gift,
  Flame,
  Film,
  Calendar
} from 'lucide-react';

/**
 * ============================================================================
 * CENTRALIZED BIRTHDAY CONFIGURATION (Personalization System)
 * ============================================================================
 */
export const DEFAULT_BIRTHDAY_CONFIG = {
  recipientName: 'SHROUK',
  senderName: 'Ahmed',
  coupleMonogram: 'A ♥ S',
  birthdayDate: '2026-12-18',
  recipientInitial: 'S',
  theme: 'dark-cinematic',

  openingLineOne: 'بعض الأشخاص يجعلون الحياة أجمل بكثير.',
  openingLineTwo: 'والليلة.. كل الحكاية تدور حولكِ وحدكِ.',

  invitationMessage: 'هذا العالم الصغير صُنع خصيصاً لأجلكِ أنتِ.',
  invitationSubtext: 'كل تفصيلة هنا تحمل نبضاً من القلب لعيد ميلاد لا يُنسى.',

  memories: [
    {
      id: 'mem-1',
      image:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=85',
      caption: 'بداية الحكاية الأجمل',
      date: 'الفصل الأول',
      description:
        'منذ اللحظة الأولى التي التقينا فيها، تغيّر لون الأيام وأصبح لكل لحظة معكِ معنى مختلف.'
    },
    {
      id: 'mem-2',
      image:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=85',
      caption: 'ضحكتكِ التي تضيء العالم',
      date: 'الفصل الثاني',
      description:
        'في كل مرة تبتسمين فيها، أشعر أن الدنيا بأكملها تتوقف لتحتفل بجمال روحكِ.'
    },
    {
      id: 'mem-3',
      image:
        'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=85',
      caption: 'لحظات لا تُنسى معاً',
      date: 'الفصل الثالث',
      description:
        'أبسط الأوقات بجانبكِ تتحول إلى ذكريات دافئة أحتفظ بها في قلبي للأبد.'
    },
    {
      id: 'mem-4',
      image:
        'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85',
      caption: 'وعدٌ لكل الأعوام القادمة',
      date: 'الفصل الرابع',
      description:
        'مع كل عام جديد، يزداد يقيني بأن وجودكِ في حياتي هو أجمل هدية منحني إياها القدر.'
    }
  ],

  gifts: [
    {
      id: 'gift-1',
      title: 'ذكرى صغيرة من القلب',
      subtitle: 'التذكار الأول',
      message:
        'كل صورة تجمعنا هي شاهد على أجمل أيام عمري.. دمتِ لي السند والفرحة التي لا تنتهي.',
      image:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=85'
    },
    {
      id: 'gift-2',
      title: 'رسالة خاصة لكِ',
      subtitle: 'التذكار الثاني',
      message:
        'أنتِ لستِ مجرد شخص مميز في حياتي، أنتِ الطمأنينة والبهجة والسبب في كل ابتسامة أبتسمها.'
    },
    {
      id: 'gift-3',
      title: 'شيء من أعماق قلبي',
      subtitle: 'التذكار الثالث',
      message:
        'أتمنى لكِ عاماً يشبه نقاء قلبكِ وجمال روحكِ، وأن أبقى بجانبكِ أحتفل بكِ في كل أعوامكِ القادمة.',
      image:
        'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=900&q=85'
    }
  ],

  finaleHeadline: 'أتمنى أن يكون فصلكِ القادم من الحياة أكثر جمالاً وإشراقاً.',

  finalMessage:
    'في ليلة ميلادكِ، أردت أن أصنع لكِ مساحة صغيرة تشبهكِ.. دافئة، صادقة، ومليئة بالحب.\n\nشكراً لوجودكِ في حياتي، لطيبة قلبكِ، ولكل التفاصيل الصغيرة التي تجعلني أحبكِ أكثر يوماً بعد يوم.\n\nكل عام وأنتِ بخير وسعادة لا تنتهي يا أجمل من رأت عيني.',
  signature: 'بكل الحب دائماً،',
  finalPhoto:
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=85',

  loveCredits: [
    'ضحكتكِ الصافية التي تسرق قلبي في كل مرة',
    'طيبة قلبكِ وحنانكِ الذي يغمر من حولكِ',
    'تفاصيلكِ الصغيرة التي تجعلكِ استثنائية في كل شيء',
    'نظرة عينيكِ حين تفرحين كالأطفال',
    'وجودكِ الذي يحوّل أي يوم عادي إلى عيد'
  ],

  musicEnabled: true,
  fireworksEnabled: true
};

const SCENE_META = [
  { id: 0, code: 'I', label: 'البداية' },
  { id: 1, code: 'II', label: 'الدعوة' },
  { id: 2, code: 'III', label: 'الذكريات' },
  { id: 3, code: 'IV', label: 'المفاجآت' },
  { id: 4, code: 'V', label: 'الأمنية' },
  { id: 5, code: 'VI', label: 'الاحتفال' },
  { id: 6, code: 'VII', label: 'الرسالة' },
  { id: 7, code: 'VIII', label: 'النهاية' }
];

/**
 * ============================================================================
 * WEB AUDIO SYNTHESIZER (Zero External Audio Dependencies)
 * ============================================================================
 */
class CinematicSoundEngine {
  constructor() {
    this.ctx = null;
    this.isEnabled = false;
    this.padNodes = [];
    this.masterGain = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.22;
    this.masterGain.connect(this.ctx.destination);
  }

  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isEnabled = !this.isEnabled;
    if (this.isEnabled) {
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
    }
    return this.isEnabled;
  }

  startAmbientPad() {
    if (!this.ctx || !this.isEnabled || this.padNodes.length > 0) return;
    const now = this.ctx.currentTime;
    const freqs = [130.81, 196.0, 246.94, 293.66]; // Cmaj9 warm cinematic chord
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 2.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      this.padNodes.push({ osc, gain });
    });
  }

  stopAmbientPad() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.padNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.setTargetAtTime(0.0001, now, 0.3);
        osc.stop(now + 0.8);
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.padNodes = [];
  }

  playChime(freq = 523.25, duration = 1.4) {
    if (!this.isEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration);
  }

  playSealBreak() {
    this.playChime(392.0, 0.9);
    setTimeout(() => this.playChime(587.33, 1.3), 130);
    setTimeout(() => this.playChime(783.99, 1.6), 260);
  }

  playHeartbeat() {
    if (!this.isEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.18].forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 72 : 56, now + offset);
      osc.frequency.exponentialRampToValueAtTime(32, now + offset + 0.14);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.25 : 0.18, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    });
  }

  playBlowCandles() {
    if (!this.isEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.65;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, now);
    filter.Q.value = 1.4;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  playFireworkPop() {
    if (!this.isEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140 + Math.random() * 80, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }
}

/**
 * ============================================================================
 * AMBIENT GOLDEN PARTICLES CANVAS
 * ============================================================================
 */
const ParticleBackground = ({ intensity = 1, warmGlow = false }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const baseCount = width < 768 ? 28 : 55;
    const count = Math.max(12, Math.floor(baseCount * intensity));

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.32 + 0.08),
      alpha: Math.random() * 0.65 + 0.15,
      phase: Math.random() * Math.PI * 2
    }));

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.phase += 0.018;
          p.x += p.vx + Math.sin(p.phase) * 0.15;
          p.y += p.vy;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
        const currentAlpha = p.alpha * twinkle;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
        grad.addColorStop(0, warmGlow ? `rgba(255, 224, 150, ${currentAlpha})` : `rgba(213, 174, 112, ${currentAlpha})`);
        grad.addColorStop(1, 'rgba(213, 174, 112, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity, warmGlow]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
};

/**
 * ============================================================================
 * FALLING VELVET ROSE PETALS OVERLAY
 * ============================================================================
 */
const RosePetalsOverlay = ({ count = 18 }) => {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 100) / count + ((i * 13) % 7)}%`,
        delay: `${(i * 0.65) % 9}s`,
        duration: `${10 + (i % 6) * 2.1}s`,
        size: 13 + (i % 4) * 4,
        opacity: 0.42 + (i % 4) * 0.1
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[2] overflow-hidden select-none"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            opacity: petal.opacity
          }}
          className="absolute -top-10 animate-petal-fall"
        >
          <svg viewBox="0 0 24 30" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.65)]">
            <defs>
              <linearGradient id={`petalGrad-${petal.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9C2346" />
                <stop offset="55%" stopColor="#6E142F" />
                <stop offset="100%" stopColor="#3B0817" />
              </linearGradient>
            </defs>
            <path
              d="M12 1 C20 6, 23 15, 19 23 C16 28, 8 28, 5 23 C1 15, 4 6, 12 1 Z"
              fill={`url(#petalGrad-${petal.id})`}
            />
          </svg>
        </span>
      ))}
    </div>
  );
};

/**
 * ============================================================================
 * SAFE LUXURY IMAGE COMPONENT (With Ornate Romantic Fallback)
 * ============================================================================
 */
const SafeLuxuryImage = ({ src, alt, className = '', fallbackText = '' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2C111C] via-[#1A0D13] to-[#0E080B] text-[#D5AE70] p-4 text-center ${className}`}
      >
        <Heart className="w-7 h-7 mb-2 text-[#D5AE70]/75 fill-[#741F39]/60" />
        <span className="font-cinematic italic text-xs text-[#F2E9E0]/75">
          {fallbackText || alt || 'ذكرى خالدة'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/**
 * ============================================================================
 * BOTANICAL LUXURY HELPERS: True Multi-Petal Velvet Rose SVG + Landscape Wordmark
 * ============================================================================
 */
const VelvetRoseSVG = ({ idPrefix = 'rose', shade = 0, withLeaves = true, className = 'w-full h-full' }) => {
  const outerPalette = [
    ['#C91E48', '#870F2D', '#4A0617'],
    ['#B3173D', '#730B25', '#3B0412'],
    ['#9E1335', '#61081E', '#30030E']
  ][shade % 3];

  const innerPalette = [
    ['#E02856', '#9E1436'],
    ['#C71F48', '#850E2B'],
    ['#B0193E', '#6E0A22']
  ][shade % 3];

  return (
    <svg viewBox="0 0 80 80" className={`${className} overflow-visible`}>
      <defs>
        <radialGradient id={`${idPrefix}-outer`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor={outerPalette[0]} />
          <stop offset="65%" stopColor={outerPalette[1]} />
          <stop offset="100%" stopColor={outerPalette[2]} />
        </radialGradient>
        <radialGradient id={`${idPrefix}-inner`} cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor={innerPalette[0]} />
          <stop offset="100%" stopColor={innerPalette[1]} />
        </radialGradient>
      </defs>

      {/* Serrated Rose Foliage Leaves */}
      {withLeaves && (
        <g>
          <path
            d="M22 25 C8 14, 4 24, 18 33 C12 25, 16 20, 22 25 Z"
            fill="#1D3D27"
            stroke="#2E593B"
            strokeWidth="0.6"
          />
          <path
            d="M17 24 L9 18"
            stroke="#3B6E4A"
            strokeWidth="0.6"
            opacity="0.75"
          />
          <path
            d="M58 55 C72 66, 76 56, 62 47 C68 55, 64 60, 58 55 Z"
            fill="#16301E"
            stroke="#294F35"
            strokeWidth="0.6"
          />
          <path
            d="M61 24 C73 14, 76 24, 62 32 Z"
            fill="#193622"
          />
        </g>
      )}

      {/* Ring 1: 5 Broad Outer Heart-Shaped Rose Petals */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={`outer-${deg}`}
          transform={`rotate(${deg} 40 40)`}
          d="M40 40 C26 28, 22 13, 33 9 C37 8, 39 10, 40 12 C41 10, 43 8, 47 9 C58 13, 54 28, 40 40 Z"
          fill={`url(#${idPrefix}-outer)`}
          stroke="rgba(255, 195, 210, 0.22)"
          strokeWidth="0.7"
        />
      ))}

      {/* Ring 2: 5 Offset Cupped Mid-Layer Rose Petals */}
      {[36, 108, 180, 252, 324].map((deg) => (
        <path
          key={`mid-${deg}`}
          transform={`rotate(${deg} 40 40)`}
          d="M40 40 C28 31, 26 18, 35 15 C38 14, 40 16, 40 17 C40 16, 42 14, 45 15 C54 18, 52 31, 40 40 Z"
          fill={`url(#${idPrefix}-inner)`}
          stroke="rgba(255, 215, 225, 0.28)"
          strokeWidth="0.7"
        />
      ))}

      {/* Ring 3: 4 Tightly Folded Inner Petals */}
      {[18, 108, 198, 288].map((deg) => (
        <path
          key={`inner-${deg}`}
          transform={`rotate(${deg} 40 40)`}
          d="M40 40 C32 34, 31 24, 40 22 C49 24, 48 34, 40 40 Z"
          fill={outerPalette[1]}
          stroke="rgba(213, 174, 112, 0.35)"
          strokeWidth="0.65"
        />
      ))}

      {/* Tightly Furled Rose Center Spiral */}
      <path
        d="M40 31 C45 31, 48 35, 47 40 C46 44, 42 47, 37 46 C33 45, 31 41, 33 37 C34 34, 37 33, 40 34 C42 35, 43 38, 41 40 C40 41, 38 40, 39 38"
        fill="#3B0311"
        stroke="#F4A8BC"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
    </svg>
  );
};

const OpeningRoseRain = () => {
  const fallingBlooms = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const isFullRose = i % 2 === 0;
        return {
          id: i,
          left: `${((i * 100) / 34 + (i % 5) * 1.8) % 98}%`,
          delay: `${-(i * 0.55) % 11}s`,
          duration: `${8.5 + (i % 6) * 1.8}s`,
          size: isFullRose ? 30 + (i % 4) * 6 : 16 + (i % 3) * 4,
          isFullRose,
          shade: i % 3
        };
      }),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[4] overflow-hidden select-none"
    >
      {fallingBlooms.map((item) => (
        <span
          key={item.id}
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDelay: item.delay,
            animationDuration: item.duration
          }}
          className="absolute -top-12 animate-petal-fall"
        >
          {item.isFullRose ? (
            <VelvetRoseSVG
              idPrefix={`rainRose-${item.id}`}
              shade={item.shade}
              withLeaves={true}
              className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
            />
          ) : (
            <svg viewBox="0 0 32 36" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.75)]">
              <path
                d="M16 3 C22 2, 30 9, 28 20 C26 29, 19 33, 16 34 C13 33, 6 29, 4 20 C2 9, 10 2, 16 3 Z"
                fill={item.shade === 0 ? '#A3173A' : '#730B25'}
                stroke="rgba(255,195,210,0.2)"
                strokeWidth="0.6"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
};

const RoseFloorBed = () => {
  const floorItems = useMemo(() => {
    const items = [];
    for (let i = 0; i < 64; i++) {
      const progress = i / 63;
      const x = progress * 104 - 2 + Math.sin(i * 17.3) * 2.5;
      const depth = Math.pow(((i * 37) % 100) / 100, 0.72);
      const y = 76 + depth * 23;
      const isFullRose = i % 2 === 0;
      const size = isFullRose ? 34 + (i % 5) * 6 : 16 + (i % 4) * 4;
      const rotate = (i * 53) % 360;
      const shade = i % 3;
      items.push({ id: i, x, y, isFullRose, size, rotate, shade, depth });
    }
    return items.sort((a, b) => a.y - b.y);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 h-[34vh] pointer-events-none z-[3] overflow-hidden select-none"
    >
      {/* Velvet Floor Shadow & Crimson Ambient Reflection */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(22, 4, 10, 0.96) 0%, rgba(56, 10, 24, 0.55) 45%, transparent 100%)'
        }}
      />

      {floorItems.map((item) => (
        <div
          key={item.id}
          style={{
            left: `${item.x}%`,
            top: `${((item.y - 74) / 26) * 100}%`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            transform: `translate(-50%, -50%) rotate(${item.rotate}deg)`
          }}
          className="absolute drop-shadow-[0_6px_12px_rgba(0,0,0,0.88)]"
        >
          {item.isFullRose ? (
            <VelvetRoseSVG
              idPrefix={`floorRose-${item.id}`}
              shade={item.shade}
              withLeaves={true}
            />
          ) : (
            <svg viewBox="0 0 32 36" className="w-full h-full">
              <path
                d="M16 3 C22 2, 30 9, 28 20 C26 29, 19 33, 16 34 C13 33, 6 29, 4 20 C2 9, 10 2, 16 3 Z"
                fill={item.shade === 0 ? '#961536' : item.shade === 1 ? '#6E0B24' : '#4A0617'}
                stroke="rgba(255,195,210,0.18)"
                strokeWidth="0.6"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * Renders the recipient's name crafted as a dense, organic botanical rose-bush
 * landscape sculpture using multi-petal velvet roses and foliage.
 */
const RoseLetterWordmark = ({ name = 'SHROUK' }) => {
  const cleanName = (name || 'SHROUK').toUpperCase();
  const letters = cleanName.split('');

  // Dense 7x9 botanical rosebush grid for lush overlapping floral strokes
  const GLYPHS = {
    A: [
      '0011100',
      '0110110',
      '1100011',
      '1100011',
      '1111111',
      '1100011',
      '1100011',
      '1100011',
      '1100011'
    ],
    B: [
      '1111100',
      '1100110',
      '1100110',
      '1100110',
      '1111100',
      '1100110',
      '1100110',
      '1100110',
      '1111100'
    ],
    C: [
      '0111110',
      '1100011',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100011',
      '0111110'
    ],
    D: [
      '1111100',
      '1100110',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100110',
      '1111100'
    ],
    E: [
      '1111111',
      '1100000',
      '1100000',
      '1100000',
      '1111110',
      '1100000',
      '1100000',
      '1100000',
      '1111111'
    ],
    F: [
      '1111111',
      '1100000',
      '1100000',
      '1100000',
      '1111110',
      '1100000',
      '1100000',
      '1100000',
      '1100000'
    ],
    G: [
      '0111110',
      '1100011',
      '1100000',
      '1100000',
      '1101111',
      '1100011',
      '1100011',
      '1100011',
      '0111110'
    ],
    H: [
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1111111',
      '1100011',
      '1100011',
      '1100011',
      '1100011'
    ],
    I: [
      '1111111',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '1111111'
    ],
    J: [
      '0011111',
      '0000110',
      '0000110',
      '0000110',
      '0000110',
      '1100110',
      '1100110',
      '1100110',
      '0111100'
    ],
    K: [
      '1100011',
      '1100110',
      '1101100',
      '1111000',
      '1110000',
      '1111000',
      '1101100',
      '1100110',
      '1100011'
    ],
    L: [
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1100000',
      '1111111'
    ],
    M: [
      '1100011',
      '1110111',
      '1111111',
      '1101011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011'
    ],
    N: [
      '1100011',
      '1110011',
      '1111011',
      '1101111',
      '1100111',
      '1100011',
      '1100011',
      '1100011',
      '1100011'
    ],
    O: [
      '0111110',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '0111110'
    ],
    P: [
      '1111100',
      '1100110',
      '1100110',
      '1100110',
      '1111100',
      '1100000',
      '1100000',
      '1100000',
      '1100000'
    ],
    Q: [
      '0111110',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1101011',
      '1100111',
      '0111110',
      '0000011'
    ],
    R: [
      '1111100',
      '1100110',
      '1100110',
      '1100110',
      '1111100',
      '1101100',
      '1100110',
      '1100011',
      '1100011'
    ],
    S: [
      '0111110',
      '1100011',
      '1100000',
      '0111000',
      '0011110',
      '0000011',
      '0000011',
      '1100011',
      '0111110'
    ],
    T: [
      '1111111',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100'
    ],
    U: [
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '0111110'
    ],
    V: [
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '0110110',
      '0110110',
      '0011100',
      '0001000'
    ],
    W: [
      '1100011',
      '1100011',
      '1100011',
      '1100011',
      '1101011',
      '1101011',
      '1111111',
      '1110111',
      '1100011'
    ],
    X: [
      '1100011',
      '1100011',
      '0110110',
      '0011100',
      '0011100',
      '0011100',
      '0110110',
      '1100011',
      '1100011'
    ],
    Y: [
      '1100011',
      '1100011',
      '0110110',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100',
      '0011100'
    ],
    Z: [
      '1111111',
      '0000011',
      '0000110',
      '0001100',
      '0011000',
      '0110000',
      '1100000',
      '1100000',
      '1111111'
    ]
  };

  const hasGlyphs = letters.every((ch) => GLYPHS[ch]);
  if (!hasGlyphs) {
    return (
      <h1
        dir="auto"
        className="font-cinematic font-semibold text-5xl sm:text-7xl md:text-8xl tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-b from-[#FF8FA8] via-[#9E1938] to-[#4A0818] drop-shadow-[0_6px_30px_rgba(158,25,56,0.65)]"
      >
        {name}
      </h1>
    );
  }

  return (
    <div
      dir="ltr"
      aria-label={cleanName}
      className="relative flex flex-nowrap items-center justify-center gap-2 sm:gap-3.5 md:gap-5 px-2 py-1 max-w-full overflow-visible"
    >
      {/* Subtle Botanical Moss & Vine Bed Under Letters */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 bottom-0 h-4 rounded-full pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 50% 60%, rgba(24,52,33,0.85) 0%, rgba(94,10,31,0.45) 55%, transparent 80%)',
          filter: 'blur(6px)'
        }}
      />

      {letters.map((char, charIdx) => {
        const grid = GLYPHS[char];
        return (
          <div
            key={`${char}-${charIdx}`}
            className="relative grid grid-cols-7 gap-[0.5px] sm:gap-[1px] p-0.5 shrink-0"
          >
            {grid.map((row, rIdx) =>
              row.split('').map((cell, cIdx) => {
                const active = cell === '1';
                const seed = (charIdx * 37 + rIdx * 11 + cIdx * 17) % 12;
                if (!active) {
                  return (
                    <span
                      key={`${rIdx}-${cIdx}`}
                      className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 block"
                    />
                  );
                }

                const offsetX = ((seed % 3) - 1) * 1.1;
                const offsetY = (((seed + 1) % 3) - 1) * 1.1;
                const bloomScale = 1.5 + (seed % 4) * 0.12;

                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    style={{
                      transform: `translate(${offsetX}px, ${offsetY}px) rotate(${(seed * 30) % 360}deg) scale(${bloomScale})`,
                      zIndex: seed % 5
                    }}
                    className="relative w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 flex items-center justify-center"
                  >
                    <VelvetRoseSVG
                      idPrefix={`ltr-${charIdx}-${rIdx}-${cIdx}`}
                      shade={seed % 3}
                      withLeaves={seed % 2 === 0}
                      className="w-full h-full drop-shadow-[0_3px_6px_rgba(0,0,0,0.92)]"
                    />
                  </span>
                );
              })
            )}
          </div>
        );
      })}
    </div>
  );
};

/**
 * ============================================================================
 * SCENE 01 — THE OPENING
 * ============================================================================
 */
const OpeningScene = ({ config, onStart }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 450);
    const t2 = setTimeout(() => setStage(2), 2100);
    const t3 = setTimeout(() => setStage(3), 3700);
    const t4 = setTimeout(() => setStage(4), 4800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center select-none overflow-hidden">
      {/* Dense Falling Full Roses & Velvet Petals */}
      <OpeningRoseRain />

      {/* Dense Dark Crimson Rose Bed Scattered Across the Floor */}
      <RoseFloorBed />

      {/* Subtle Crimson & Gold Spotlight Halo */}
      <div
        className="absolute w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] rounded-full pointer-events-none transition-opacity duration-1000"
        style={{
          opacity: stage >= 3 ? 0.65 : 0.25,
          background:
            'radial-gradient(circle, rgba(138,20,48,0.38) 0%, rgba(213,174,112,0.09) 48%, transparent 74%)',
          filter: 'blur(38px)'
        }}
      />

      {/* Film Production Header */}
      <div
        className={`relative z-10 transition-all duration-1000 mb-4 sm:mb-6 ${
          stage >= 1 ? 'opacity-80 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <p dir="rtl" className="text-xs sm:text-sm tracking-wide text-[#D5AE70]/90 font-light">
          إصدار سينمائي خاص · {config.birthdayDate}
        </p>
      </div>

      {/* Line 1 & Line 2 */}
      <div className="relative z-10 max-w-2xl space-y-2.5 sm:space-y-3.5">
        <p
          dir="rtl"
          className={`font-cinematic text-2xl sm:text-4xl md:text-5xl text-[#F2E9E0]/95 leading-relaxed transition-all duration-1000 ease-out ${
            stage >= 1 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-4 blur-[3px]'
          }`}
        >
          «{config.openingLineOne}»
        </p>

        <p
          dir="rtl"
          className={`font-cinematic text-xl sm:text-3xl md:text-4xl text-[#D5AE70]/95 leading-relaxed transition-all duration-1000 ease-out ${
            stage >= 2 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-4 blur-[3px]'
          }`}
        >
          {config.openingLineTwo}
        </p>
      </div>

      {/* Ornamental Gold Divider */}
      <div
        className={`relative z-10 my-5 sm:my-7 flex items-center gap-3 transition-all duration-1000 ${
          stage >= 3 ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
        }`}
      >
        <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#D5AE70]/70" />
        <span className="w-1.5 h-1.5 rotate-45 bg-[#D5AE70]" />
        <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#D5AE70]/70" />
      </div>

      {/* Recipient Name Sculpted From Dark Red Roses */}
      <div
        className={`relative z-10 transition-all duration-1000 ease-out ${
          stage >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
        }`}
      >
        <span className="block text-[10px] sm:text-xs tracking-[0.45em] uppercase text-[#D5AE70]/70 mb-2">
          STARRING
        </span>
        <RoseLetterWordmark name={config.recipientName || 'SHROUK'} />
      </div>

      {/* CTA Button */}
      <div
        className={`relative z-20 mt-7 sm:mt-9 mb-10 sm:mb-12 transition-all duration-1000 ${
          stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#D5AE70]/70 bg-[#1B1016]/90 hover:bg-[#741F39]/75 text-[#F2E9E0] transition-all duration-500 shadow-[0_0_40px_rgba(138,20,48,0.45)] hover:shadow-[0_0_50px_rgba(213,174,112,0.45)] active:scale-95 cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D5AE70]/0 via-[#D5AE70]/15 to-[#D5AE70]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Play className="w-3.5 h-3.5 text-[#D5AE70] fill-[#D5AE70] transition-transform duration-300 group-hover:scale-110" />
          <span dir="rtl" className="text-sm sm:text-base tracking-wide font-medium">
            ابدئي التجربة السينمائية
          </span>
        </button>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 02 — THE INVITATION (Burgundy Envelope + Gold Wax Seal + Falling Petals)
 * ============================================================================
 */
const InvitationScene = ({ config, onNext, soundEngine }) => {
  const [status, setStatus] = useState('sealed'); // 'sealed' | 'breaking' | 'opened'

  const handleOpenEnvelope = () => {
    if (status !== 'sealed') return;
    soundEngine?.playSealBreak();
    setStatus('breaking');
    setTimeout(() => {
      setStatus('opened');
    }, 650);
  };

  const initial = (config.recipientInitial || config.recipientName?.[0] || '★').toUpperCase();

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center px-5 select-none">
      {/* Falling Velvet Rose Petals */}
      <RosePetalsOverlay count={20} />

      {/* Scene Title */}
      <div
        className={`text-center mb-6 sm:mb-8 transition-all duration-700 ${
          status === 'opened' ? 'opacity-60 -translate-y-2' : 'opacity-100'
        }`}
      >
        <p dir="rtl" className="text-xs sm:text-sm tracking-wide text-[#D5AE70]/85">
          المشهد الثاني · الدعوة الخاصة
        </p>
        <h2 dir="rtl" className="font-cinematic text-2xl sm:text-4xl text-[#F2E9E0]/95 mt-1">
          {status === 'sealed' ? 'المسي الختم الذهبي لفتح الرسالة' : 'رسالة خاصة لعينيكِ وحدكِ'}
        </h2>
      </div>

      {/* Interactive Luxury Envelope Container */}
      <div className="relative w-full max-w-[360px] sm:max-w-[440px] h-[250px] sm:h-[290px] flex items-center justify-center perspective-[1200px]">
        {/* Ambient Golden Glow Behind Envelope */}
        <div
          className={`absolute inset-0 rounded-2xl transition-all duration-1000 pointer-events-none ${
            status === 'opened' ? 'opacity-85 scale-110' : 'opacity-40 scale-95'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(213,174,112,0.28) 0%, rgba(116,31,57,0.22) 55%, transparent 75%)',
            filter: 'blur(26px)'
          }}
        />

        {/* Envelope Body */}
        <div
          onClick={handleOpenEnvelope}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleOpenEnvelope()}
          aria-label="Open burgundy invitation envelope"
          className={`relative w-full h-full rounded-xl shadow-[0_28px_70px_rgba(0,0,0,0.85)] transition-transform duration-700 ${
            status === 'sealed' ? 'animate-float-slow cursor-pointer hover:scale-[1.02]' : ''
          }`}
          style={{
            background: 'linear-gradient(145deg, #5E162C 0%, #3E0D1C 60%, #2B0813 100%)',
            border: '1px solid rgba(213, 174, 112, 0.35)'
          }}
        >
          {/* Subtle Paper Grain Texture */}
          <div
            className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(242,233,224,0.18) 1px, transparent 0)',
              backgroundSize: '14px 14px'
            }}
          />

          {/* Gold Inner Foil Frame */}
          <div className="absolute inset-2.5 rounded-lg border border-[#D5AE70]/25 pointer-events-none" />

          {/* Sliding Ivory Invitation Card */}
          <div
            className={`absolute left-4 right-4 sm:left-6 sm:right-6 rounded-lg p-5 sm:p-7 text-center shadow-[0_18px_50px_rgba(0,0,0,0.75)] transition-all duration-1000 ease-out z-20 ${
              status === 'opened'
                ? '-top-24 sm:-top-28 opacity-100 scale-100'
                : 'top-6 opacity-0 scale-95 pointer-events-none'
            }`}
            style={{
              background: 'linear-gradient(180deg, #F7F1EA 0%, #EDE2D5 100%)',
              border: '1px solid #D5AE70'
            }}
          >
            <div dir="rtl" className="border border-[#D5AE70]/50 rounded p-4 sm:p-5">
              <p className="text-xs tracking-wide text-[#741F39] font-semibold mb-2">
                دعوة خاصة · {config.recipientName}
              </p>
              <p className="font-cinematic font-semibold text-xl sm:text-2xl text-[#1B1016] leading-relaxed">
                «{config.invitationMessage}»
              </p>
              <div className="w-10 h-[1px] bg-[#D5AE70] mx-auto my-3" />
              <p className="text-xs sm:text-sm text-[#3E2731]/90 leading-relaxed font-normal">
                {config.invitationSubtext}
              </p>
            </div>
          </div>

          {/* Envelope Bottom & Side Fold Flaps (SVG for crisp geometry) */}
          <svg
            viewBox="0 0 440 290"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full rounded-xl pointer-events-none z-10"
          >
            <defs>
              <linearGradient id="leftFlap" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#691932" />
                <stop offset="100%" stopColor="#420E1E" />
              </linearGradient>
              <linearGradient id="bottomFlap" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#4C1023" />
                <stop offset="100%" stopColor="#6E1B35" />
              </linearGradient>
            </defs>
            {/* Left Fold */}
            <polygon points="0,0 215,155 0,290" fill="url(#leftFlap)" opacity="0.95" />
            {/* Right Fold */}
            <polygon points="440,0 225,155 440,290" fill="url(#leftFlap)" opacity="0.95" />
            {/* Bottom Fold */}
            <polygon
              points="0,290 220,138 440,290"
              fill="url(#bottomFlap)"
              stroke="rgba(213,174,112,0.3)"
              strokeWidth="1"
            />
          </svg>

          {/* Top Flap (3D Hinged) */}
          <div
            className="absolute top-0 left-0 right-0 h-[58%] origin-top transition-transform duration-700 ease-in-out pointer-events-none"
            style={{
              transform: status === 'opened' ? 'rotateX(180deg)' : 'rotateX(0deg)',
              zIndex: status === 'opened' ? 5 : 25
            }}
          >
            <svg viewBox="0 0 440 170" preserveAspectRatio="none" className="w-full h-full drop-shadow-xl">
              <defs>
                <linearGradient id="topFlapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C223E" />
                  <stop offset="100%" stopColor="#4D1023" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 220,164 440,0"
                fill="url(#topFlapGrad)"
                stroke="rgba(213,174,112,0.45)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Embossed Gold Wax Seal */}
          <div
            className={`absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-700 ${
              status === 'sealed'
                ? 'opacity-100 scale-100'
                : status === 'breaking'
                ? 'opacity-0 scale-150 rotate-12'
                : 'opacity-0 scale-50 pointer-events-none'
            }`}
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.75)] bg-gradient-to-br from-[#F3D79B] via-[#D5AE70] to-[#8C652B] p-1.5">
              {/* Outer Wax Rim */}
              <div className="w-full h-full rounded-full border-2 border-[#FFF1D0]/60 bg-gradient-to-tl from-[#9C7334] via-[#CFA462] to-[#F5DCAA] flex items-center justify-center shadow-inner">
                <span className="font-cinematic font-bold text-3xl sm:text-4xl text-[#2E1A08] drop-shadow-[0_1px_1px_rgba(255,245,220,0.7)]">
                  {initial}
                </span>
              </div>
              {/* Subtle Shimmer Ring */}
              <span className="absolute -inset-1.5 rounded-full border border-[#D5AE70]/50 animate-ping opacity-30" />
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button After Envelope Opens */}
      <div
        className={`mt-16 sm:mt-20 transition-all duration-700 ${
          status === 'opened'
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={onNext}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D5AE70]/60 bg-[#1B1016]/90 hover:bg-[#741F39]/60 text-[#F2E9E0] text-sm tracking-wide transition-all duration-300 shadow-[0_0_28px_rgba(213,174,112,0.2)] cursor-pointer active:scale-95"
        >
          <span dir="rtl">ادخلي إلى عالم ذكرياتنا</span>
          <ChevronRight className="w-4 h-4 text-[#D5AE70]" />
        </button>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 03 — THE MEMORIES (Cinematic Floating Polaroid Gallery)
 * ============================================================================
 */
const MemoriesScene = ({ config, onNext, soundEngine }) => {
  const memories = config.memories?.length ? config.memories : DEFAULT_BIRTHDAY_CONFIG.memories;
  const [revealedCount, setRevealedCount] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState(null);

  useEffect(() => {
    const timers = memories.map((_, index) =>
      setTimeout(() => {
        setRevealedCount((prev) => Math.max(prev, index + 1));
      }, 320 + index * 380)
    );
    return () => timers.forEach(clearTimeout);
  }, [memories]);

  const cardRotations = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-3'];
  const cardOffsets = ['sm:-translate-y-2', 'sm:translate-y-4', 'sm:-translate-y-1', 'sm:translate-y-3'];

  const handleSelectMemory = (mem) => {
    soundEngine?.playChime(659.25, 1.1);
    setSelectedMemory(mem);
  };

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-between py-14 sm:py-16 px-4 sm:px-8 select-none overflow-y-auto overflow-x-hidden">
      {/* Header */}
      <div dir="rtl" className="text-center mt-2">
        <p className="text-xs sm:text-sm tracking-wide text-[#D5AE70]/85">
          المشهد الثالث · لحظات من القلب
        </p>
        <h2 className="font-cinematic text-2xl sm:text-4xl text-[#F2E9E0] mt-1">
          أجمل لقطات {config.recipientName}
        </h2>
        <p className="text-xs sm:text-sm text-[#F2E9E0]/65 mt-1">
          اضغطي على أي صورة لقراءة الذكرى المكتوبة خلفها
        </p>
      </div>

      {/* Staggered Floating Polaroid Gallery */}
      <div className="w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 my-auto py-4">
        {memories.map((mem, idx) => {
          const isVisible = idx < revealedCount;
          return (
            <button
              key={mem.id || idx}
              onClick={() => handleSelectMemory(mem)}
              style={{ animationDelay: `${idx * 0.7}s` }}
              className={`group relative text-left bg-[#F4ECE2] p-2.5 sm:p-3 pb-5 sm:pb-6 rounded-sm shadow-[0_22px_50px_rgba(0,0,0,0.85)] border border-[#D5AE70]/40 transition-all duration-700 ease-out cursor-pointer hover:z-20 hover:scale-105 hover:rotate-0 focus:outline-none focus:ring-2 focus:ring-[#D5AE70] ${
                cardRotations[idx % cardRotations.length]
              } ${cardOffsets[idx % cardOffsets.length]} ${
                isVisible
                  ? 'opacity-100 translate-y-0 scale-100 animate-float-slow'
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              {/* Subtle Gold Corner Pin */}
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F6DFAF] to-[#9E7537] shadow-md z-10" />

              {/* Photo Frame with Film Vignette */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#160D12]">
                <SafeLuxuryImage
                  src={mem.image}
                  alt={mem.caption}
                  fallbackText={mem.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 28px rgba(9,8,9,0.55)'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090809]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
                  <span dir="rtl" className="text-xs text-[#F2E9E0] bg-[#090809]/75 px-3 py-1 rounded-full border border-[#D5AE70]/40">
                    اقرئي الذكرى
                  </span>
                </div>
              </div>

              {/* Handwritten-Style Editorial Caption */}
              <div dir="rtl" className="mt-2.5 px-1 text-right">
                <p className="text-[10px] sm:text-xs text-[#741F39] font-semibold">
                  {mem.date || `لقطة 0${idx + 1}`}
                </p>
                <p className="font-cinematic font-semibold text-base sm:text-lg text-[#1B1016] truncate mt-0.5">
                  {mem.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Next Scene CTA */}
      <div className="mb-1">
        <button
          onClick={onNext}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D5AE70]/60 bg-[#1B1016]/90 hover:bg-[#741F39]/60 text-[#F2E9E0] text-sm tracking-wide transition-all duration-300 shadow-[0_0_28px_rgba(213,174,112,0.2)] cursor-pointer active:scale-95"
        >
          <span dir="rtl">انتقلي إلى المفاجآت</span>
          <ChevronRight className="w-4 h-4 text-[#D5AE70]" />
        </button>
      </div>

      {/* Memory Spotlight Lightbox Modal */}
      {selectedMemory && (
        <div
          onClick={() => setSelectedMemory(null)}
          className="fixed inset-0 z-50 bg-[#090809]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-[#D5AE70]/50 bg-[#1B1016] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          >
            <button
              onClick={() => setSelectedMemory(null)}
              aria-label="Close memory detail"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#090809]/75 border border-[#D5AE70]/40 text-[#F2E9E0] flex items-center justify-center hover:bg-[#741F39] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/11] w-full bg-[#090809] relative">
              <SafeLuxuryImage
                src={selectedMemory.image}
                alt={selectedMemory.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1016] via-transparent to-transparent" />
            </div>

            <div dir="rtl" className="p-6 sm:p-8 text-center -mt-6 relative z-10">
              <span className="text-xs text-[#D5AE70]">
                {selectedMemory.date || 'ذكرى محفورة في القلب'}
              </span>
              <h3 className="font-cinematic text-2xl sm:text-3xl text-[#F2E9E0] mt-1">
                {selectedMemory.caption}
              </h3>
              <div className="w-10 h-[1px] bg-[#D5AE70]/50 mx-auto my-3.5" />
              <p className="text-sm sm:text-base text-[#F2E9E0]/90 leading-relaxed font-light">
                {selectedMemory.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 04 — THE LITTLE SURPRISES (Museum-Grade Velvet & Gold Glass Cloche Keepsakes)
 * ============================================================================
 */
const KeepsakeRelicArt = ({ index, isUnlocking, isOpened }) => {
  if (index === 0) {
    // Gift I: Antique Gold Cameo Locket with Filigree Border & Inner Halo
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible">
        <defs>
          <radialGradient id="locketGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#D5AE70" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#741F39" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="antiqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C8" />
            <stop offset="45%" stopColor="#D5AE70" />
            <stop offset="100%" stopColor="#855D24" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="62" r="44" fill="url(#locketGlow)" opacity={isOpened || isUnlocking ? 0.95 : 0.45} />
        {/* Bail Ring */}
        <circle cx="60" cy="18" r="6" fill="none" stroke="url(#antiqueGold)" strokeWidth="2.5" />
        <rect x="56" y="22" width="8" height="7" rx="2" fill="url(#antiqueGold)" />
        {/* Outer Filigree Halo */}
        <ellipse
          cx="60"
          cy="66"
          rx="30"
          ry="36"
          fill="none"
          stroke="url(#antiqueGold)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        {/* Main Oval Locket */}
        <ellipse
          cx="60"
          cy="66"
          rx="25"
          ry="31"
          fill="#4A1123"
          stroke="url(#antiqueGold)"
          strokeWidth="3.2"
        />
        <ellipse
          cx="60"
          cy="66"
          rx="19"
          ry="24"
          fill="none"
          stroke="#F5DCAA"
          strokeWidth="0.9"
          opacity="0.75"
        />
        {/* Central Cameo Rose / Heart Motif */}
        <path
          d="M60 77 C60 77 48 69 48 61.5 C48 57.8 50.8 55 54.4 55 C56.7 55 58.7 56.2 60 58.1 C61.3 56.2 63.3 55 65.6 55 C69.2 55 72 57.8 72 61.5 C72 69 60 77 60 77 Z"
          fill="url(#antiqueGold)"
        />
      </svg>
    );
  }

  if (index === 1) {
    // Gift II: Gilded Wax-Sealed Velvet Scroll & Diamond Starburst Brooch
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible">
        <defs>
          <linearGradient id="scrollParchment" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF1E4" />
            <stop offset="60%" stopColor="#E4D1B9" />
            <stop offset="100%" stopColor="#B89B78" />
          </linearGradient>
          <linearGradient id="broochGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="50%" stopColor="#D5AE70" />
            <stop offset="100%" stopColor="#8A6125" />
          </linearGradient>
        </defs>
        {/* Scroll Body */}
        <g transform="rotate(-14 60 62)">
          <rect
            x="24"
            y="44"
            width="72"
            height="34"
            rx="5"
            fill="url(#scrollParchment)"
            stroke="url(#broochGold)"
            strokeWidth="2"
          />
          {/* Top & Bottom Rolled Ends */}
          <rect x="20" y="40" width="80" height="7" rx="3.5" fill="url(#broochGold)" />
          <rect x="20" y="75" width="80" height="7" rx="3.5" fill="url(#broochGold)" />
          {/* Burgundy Silk Ribbon */}
          <rect x="53" y="42" width="14" height="38" fill="#741F39" />
        </g>
        {/* Starburst Diamond & Gold Brooch */}
        <g transform="translate(60, 62)">
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-20"
              x2="0"
              y2="20"
              stroke="#FFF2CE"
              strokeWidth="1.6"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="11" fill="url(#broochGold)" stroke="#FFF6DF" strokeWidth="1.4" />
          <polygon points="0,-6 5,0 0,6 -5,0" fill="#FFFDF8" />
        </g>
      </svg>
    );
  }

  // Gift III: Radiant Faceted Ruby & Champagne-Diamond Heart Medallion in Gold Filigree Cage
  return (
    <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible">
      <defs>
        <radialGradient id="rubyCore" cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FF8FA8" />
          <stop offset="35%" stopColor="#B8234C" />
          <stop offset="80%" stopColor="#69122B" />
          <stop offset="100%" stopColor="#380614" />
        </radialGradient>
        <linearGradient id="cageGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="50%" stopColor="#D5AE70" />
          <stop offset="100%" stopColor="#855C22" />
        </linearGradient>
      </defs>
      {/* Crown Loop */}
      <circle cx="60" cy="20" r="5.5" fill="none" stroke="url(#cageGold)" strokeWidth="2.2" />
      {/* Outer Filigree Cage */}
      <circle
        cx="60"
        cy="63"
        r="34"
        fill="none"
        stroke="url(#cageGold)"
        strokeWidth="1.5"
        strokeDasharray="4 2.5"
      />
      <circle cx="60" cy="63" r="29" fill="#1F0A12" stroke="url(#cageGold)" strokeWidth="2.4" />
      {/* Diamond Halo Dots */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={60 + Math.cos(rad) * 29}
            cy={63 + Math.sin(rad) * 29}
            r="1.7"
            fill="#FFF7E2"
          />
        );
      })}
      {/* Faceted Ruby Heart */}
      <path
        d="M60 80 C60 80 41 67.5 41 55.5 C41 49.5 45.6 45 51.4 45 C55 45 58.2 46.9 60 49.8 C61.8 46.9 65 45 68.6 45 C74.4 45 79 49.5 79 55.5 C79 67.5 60 80 60 80 Z"
        fill="url(#rubyCore)"
        stroke="url(#cageGold)"
        strokeWidth="2.2"
      />
      {/* Specular Facet Highlight */}
      <polygon points="50,51 56,51 53,58" fill="#FFD6E0" opacity="0.7" />
    </svg>
  );
};

const GiftsScene = ({ config, onNext, soundEngine }) => {
  const gifts = config.gifts?.length ? config.gifts : DEFAULT_BIRTHDAY_CONFIG.gifts;
  const [openedBoxes, setOpenedBoxes] = useState(() => new Set());
  const [unlockingIdx, setUnlockingIdx] = useState(null);
  const [activeGiftIdx, setActiveGiftIdx] = useState(null);

  const romanNumerals = ['I', 'II', 'III'];

  const handleOpenGift = (idx) => {
    if (unlockingIdx !== null) return;

    // If already opened once, open theater modal immediately with chime
    if (openedBoxes.has(idx)) {
      soundEngine?.playChime(587.33 + idx * 90, 1.3);
      setActiveGiftIdx(idx);
      return;
    }

    // Multi-stage theatrical unlock sequence
    setUnlockingIdx(idx);
    soundEngine?.playSealBreak();

    setTimeout(() => {
      soundEngine?.playChime(659.25 + idx * 110, 1.8);
    }, 340);

    setTimeout(() => {
      setOpenedBoxes((prev) => new Set(prev).add(idx));
      setUnlockingIdx(null);
      setActiveGiftIdx(idx);
    }, 760);
  };

  const totalCount = Math.min(3, gifts.length);
  const allOpened = openedBoxes.size >= totalCount;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-between py-12 sm:py-16 px-4 sm:px-8 select-none overflow-y-auto overflow-x-hidden">
      {/* Ambient Stage Spotlight */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(213,174,112,0.13) 0%, rgba(116,31,57,0.18) 42%, transparent 74%)'
        }}
      />

      {/* Scene Header */}
      <div dir="rtl" className="relative z-10 text-center mt-2">
        <p className="text-xs sm:text-sm text-[#D5AE70]/85">
          المشهد الرابع · تذكارات من القلب
        </p>
        <h2 className="font-cinematic text-2xl sm:text-4xl md:text-5xl text-[#F2E9E0] mt-1">
          ثلاث مفاجآت صغيرة لأجلكِ
        </h2>
        <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D5AE70]/30 bg-[#1B1016]/75">
          <Sparkles className="w-3 h-3 text-[#D5AE70]" />
          <span className="text-xs text-[#F2E9E0]/85">
            تم فتح {openedBoxes.size} من {totalCount} تذكارات
          </span>
        </div>
      </div>

      {/* Three Museum-Grade Glass Cloche & Velvet Pedestal Vitrines */}
      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7 my-auto py-3">
        {gifts.slice(0, 3).map((gift, idx) => {
          const isOpened = openedBoxes.has(idx);
          const isUnlocking = unlockingIdx === idx;

          return (
            <button
              key={gift.id || idx}
              onClick={() => handleOpenGift(idx)}
              className={`group relative flex flex-col items-center pt-5 pb-5 px-4 rounded-2xl transition-all duration-700 cursor-pointer focus:outline-none ${
                isOpened
                  ? 'bg-gradient-to-b from-[#26121B]/95 via-[#170C12]/95 to-[#0D080B]/95 border border-[#D5AE70]/75 shadow-[0_0_50px_rgba(213,174,112,0.22)]'
                  : 'bg-gradient-to-b from-[#1D1016]/90 via-[#120A0E]/95 to-[#0B080A]/95 border border-[#D5AE70]/30 hover:border-[#D5AE70]/80 shadow-[0_24px_60px_rgba(0,0,0,0.9)] hover:-translate-y-1.5'
              }`}
            >
              {/* Expanding Golden Portal Ring During Unlock */}
              {isUnlocking && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                  <span className="w-24 h-24 rounded-full border-2 border-[#FFF1CE] animate-ping opacity-90" />
                  <div
                    className="absolute inset-0 rounded-2xl animate-pulse"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,242,206,0.55) 0%, rgba(213,174,112,0.2) 55%, transparent 80%)'
                    }}
                  />
                </div>
              )}

              {/* Engraved Roman Numeral Crest */}
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-5 bg-gradient-to-r from-transparent to-[#D5AE70]/60" />
                <span className="font-cinematic text-xs tracking-[0.35em] text-[#D5AE70]">
                  NO. {romanNumerals[idx]}
                </span>
                <span className="h-[1px] w-5 bg-gradient-to-l from-transparent to-[#D5AE70]/60" />
              </div>

              {/* Glass Bell-Jar Cloche & Orbital Rings Vitrine */}
              <div className="relative w-36 h-40 sm:w-40 sm:h-44 flex flex-col items-center justify-end mb-3">
                {/* 3D Orbital Champagne-Gold Rings */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-2 rounded-full border border-[#D5AE70]/35 pointer-events-none transition-all duration-1000 ${
                    isOpened || isUnlocking
                      ? 'scale-110 border-[#D5AE70]/75 animate-spin-slow'
                      : 'group-hover:scale-105 group-hover:border-[#D5AE70]/65'
                  }`}
                  style={{ transform: 'rotateX(66deg)' }}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-4 rounded-full border border-dashed border-[#F3D79B]/30 pointer-events-none transition-all duration-1000 ${
                    isOpened ? 'opacity-90' : 'opacity-40 group-hover:opacity-80'
                  }`}
                  style={{ transform: 'rotateX(66deg) rotateZ(35deg)' }}
                />

                {/* Glass Bell-Jar Cloche Dome (Lifts & dissolves upward on unlock) */}
                <div
                  className={`absolute inset-x-3 top-0 bottom-5 rounded-t-full border transition-all duration-700 ease-out overflow-hidden pointer-events-none z-20 ${
                    isUnlocking
                      ? '-translate-y-12 scale-110 opacity-0 border-[#FFF3DC]'
                      : isOpened
                      ? '-translate-y-3 opacity-35 border-[#D5AE70]/45'
                      : 'translate-y-0 opacity-100 border-[#D5AE70]/50 group-hover:-translate-y-1.5 group-hover:border-[#F3D79B]/85'
                  }`}
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,250,240,0.14) 0%, rgba(213,174,112,0.04) 45%, rgba(116,31,57,0.12) 100%)',
                    boxShadow:
                      'inset 0 8px 22px rgba(255,248,231,0.16), inset 0 -10px 20px rgba(0,0,0,0.55)'
                  }}
                >
                  {/* Finial Gold Crown Knob on Top of Cloche */}
                  <div className="w-3 h-3 mx-auto mt-1.5 rounded-full bg-gradient-to-b from-[#FFF3D6] to-[#B68942] shadow-[0_0_10px_rgba(213,174,112,0.8)]" />
                  {/* Diagonal Glass Light Refraction Sweep */}
                  <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 translate-x-[-60%] group-hover:translate-x-[60%] transition-transform duration-1000" />
                </div>

                {/* Upward Light Rays when Unlocking or Opened */}
                {(isUnlocking || isOpened) && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 top-2 bottom-6 rounded-t-full pointer-events-none z-10"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 85%, rgba(255,236,190,0.55) 0%, rgba(213,174,112,0.16) 55%, transparent 80%)'
                    }}
                  />
                )}

                {/* Suspended Heirloom Jewelry Relic */}
                <div
                  className={`relative z-10 mb-3 transition-all duration-700 ${
                    isUnlocking
                      ? 'scale-125 -translate-y-3 brightness-125'
                      : isOpened
                      ? 'scale-105 -translate-y-1 animate-float-slow'
                      : 'group-hover:scale-110 group-hover:-translate-y-1 animate-float-slow'
                  }`}
                >
                  <KeepsakeRelicArt index={idx} isUnlocking={isUnlocking} isOpened={isOpened} />
                </div>

                {/* Crushed-Burgundy Velvet Cushion & Brushed Gold Obsidian Pedestal */}
                <div className="relative w-32 sm:w-36 flex flex-col items-center z-20">
                  {/* Velvet Cushion */}
                  <div
                    className="w-24 sm:w-28 h-3 rounded-t-full border-t border-[#D5AE70]/50"
                    style={{
                      background: 'radial-gradient(ellipse at 50% 20%, #8A2443 0%, #3E0B1B 100%)'
                    }}
                  />
                  {/* Brushed Champagne-Gold Rim */}
                  <div className="w-32 sm:w-36 h-2 rounded-full bg-gradient-to-r from-[#7C5620] via-[#F5DCAA] to-[#7C5620] shadow-[0_2px_12px_rgba(213,174,112,0.45)]" />
                  {/* Obsidian Base Plinth */}
                  <div className="w-28 sm:w-32 h-3 rounded-b-lg bg-gradient-to-b from-[#1E1419] to-[#080607] border-x border-b border-[#D5AE70]/35 flex items-center justify-center">
                    {/* Rotating Filigree Clasp Lock */}
                    <span
                      className={`w-2.5 h-2.5 rotate-45 border border-[#FFF2CE] transition-transform duration-700 ${
                        isUnlocking || isOpened
                          ? 'rotate-[225deg] bg-[#FFF2CE] shadow-[0_0_10px_#FFF2CE]'
                          : 'bg-[#D5AE70] group-hover:rotate-90'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Keepsake Title & Status Pill */}
              <span dir="rtl" className="text-xs text-[#D5AE70]/85">
                {gift.subtitle || `تذكار ${romanNumerals[idx]}`}
              </span>
              <h3
                dir="rtl"
                className="font-cinematic text-xl sm:text-2xl text-[#F2E9E0] mt-0.5 text-center leading-snug"
              >
                {gift.title}
              </h3>

              <div
                dir="rtl"
                className={`mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs border transition-all duration-500 ${
                  isOpened
                    ? 'border-[#D5AE70]/70 bg-[#D5AE70]/15 text-[#FFF2CE]'
                    : 'border-[#D5AE70]/30 bg-black/40 text-[#D5AE70] group-hover:border-[#D5AE70] group-hover:bg-[#741F39]/45'
                }`}
              >
                {isOpened ? (
                  <>
                    <Heart className="w-3 h-3 fill-[#D5AE70] text-[#D5AE70]" />
                    <span>تم الفتح · اقرئي مجدداً</span>
                  </>
                ) : (
                  <span>افتحي التذكار</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Cinematic Transition Prompt */}
      <div className="relative z-10 mt-2 mb-1 min-h-[54px] flex items-center justify-center">
        {allOpened ? (
          <button
            onClick={onNext}
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#F3D79B] bg-gradient-to-r from-[#5E162C] via-[#882342] to-[#5E162C] text-[#FFF8EB] text-sm shadow-[0_0_45px_rgba(213,174,112,0.48)] hover:scale-105 transition-all duration-300 cursor-pointer animate-fade-in"
          >
            <Sparkles className="w-4 h-4 text-[#FFF1CE] animate-pulse" />
            <span dir="rtl">اكتملت المفاجآت · حان وقت الأمنية</span>
            <ChevronRight className="w-4 h-4 text-[#FFF1CE] transition-transform group-hover:translate-x-1" />
          </button>
        ) : (
          <p dir="rtl" className="text-xs sm:text-sm text-[#F2E9E0]/60 text-center">
            افتحي التذكارات الثلاثة للمتابعة إلى لحظة الأمنية
          </p>
        )}
      </div>

      {/* Heirloom Velvet Presentation Case Modal */}
      {activeGiftIdx !== null && gifts[activeGiftIdx] && (
        <div
          onClick={() => setActiveGiftIdx(null)}
          className="fixed inset-0 z-50 bg-[#060506]/92 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-[#D5AE70]/65 bg-gradient-to-b from-[#28121B] via-[#170B11] to-[#0D070A] p-1.5 shadow-[0_35px_100px_rgba(0,0,0,0.98)] overflow-hidden"
          >
            {/* Dramatic Overhead Spotlight Cone */}
            <div
              aria-hidden="true"
              className="absolute -top-16 left-1/2 -translate-x-1/2 w-[380px] h-[260px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(255,241,206,0.28) 0%, rgba(213,174,112,0.08) 50%, transparent 75%)'
              }}
            />

            {/* Inner Velvet Lining with Corner Filigree Brackets */}
            <div className="relative rounded-xl border border-[#D5AE70]/35 px-5 py-7 sm:px-9 sm:py-9 text-center">
              {/* Ornate Gold Corner Brackets */}
              <span className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#D5AE70]/80" />
              <span className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#D5AE70]/80" />
              <span className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#D5AE70]/80" />
              <span className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#D5AE70]/80" />

              {/* Close Button */}
              <button
                onClick={() => setActiveGiftIdx(null)}
                aria-label="Close keepsake case"
                className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-black/50 border border-[#D5AE70]/40 text-[#F2E9E0] flex items-center justify-center hover:bg-[#741F39] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Gilded Chapter Badge */}
              <div dir="rtl" className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D5AE70]/45 bg-[#090809]/60 mb-3">
                <Sparkles className="w-3 h-3 text-[#D5AE70]" />
                <span className="text-xs text-[#D5AE70]">
                  التذكار {activeGiftIdx + 1} من {totalCount}
                </span>
              </div>

              {/* Cormorant Garamond Title */}
              <h3
                dir="rtl"
                className="font-cinematic text-3xl sm:text-4xl text-[#FFF7EA] drop-shadow-[0_2px_14px_rgba(213,174,112,0.3)]"
              >
                {gifts[activeGiftIdx].title}
              </h3>

              {/* Framed Romantic Photograph (if configured) */}
              {gifts[activeGiftIdx].image && (
                <div className="relative my-5 mx-auto w-full max-w-xs aspect-[4/3] rounded-lg p-1 bg-gradient-to-br from-[#F3D79B] via-[#D5AE70] to-[#7C5620] shadow-[0_18px_45px_rgba(0,0,0,0.85)] animate-fade-in">
                  <div className="w-full h-full rounded overflow-hidden bg-[#12090D]">
                    <SafeLuxuryImage
                      src={gifts[activeGiftIdx].image}
                      alt={gifts[activeGiftIdx].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Ornamental Gold Divider */}
              <div className="my-4 flex items-center justify-center gap-2.5">
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D5AE70]/70" />
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D5AE70]" />
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D5AE70]/70" />
              </div>

              {/* Heartfelt Message */}
              <p
                dir="rtl"
                className="font-cinematic text-xl sm:text-2xl text-[#F2E9E0]/95 leading-relaxed max-w-md mx-auto animate-fade-in"
              >
                «{gifts[activeGiftIdx].message}»
              </p>

              {/* Close / Treasure Action */}
              <button
                onClick={() => setActiveGiftIdx(null)}
                className="mt-7 inline-flex items-center gap-2 px-8 py-3 rounded-full border border-[#D5AE70]/75 bg-gradient-to-r from-[#6B1A33] to-[#4A1022] hover:from-[#852140] hover:to-[#6B1A33] text-sm text-[#FFF6E8] shadow-[0_0_25px_rgba(213,174,112,0.25)] transition-all cursor-pointer active:scale-95"
              >
                <Heart className="w-3.5 h-3.5 text-[#D5AE70] fill-[#D5AE70]" />
                <span dir="rtl">احتفظي بها في قلبكِ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 05 — THE CELEBRATION (Heartbeat Hold Ritual + Luxury Cake + Candle Blow)
 * ============================================================================
 */
const CakeScene = ({ config, onComplete, soundEngine }) => {
  const [heartbeatUnlocked, setHeartbeatUnlocked] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const smokeCanvasRef = useRef(null);
  const holdTimerRef = useRef(null);
  const beatTimerRef = useRef(null);

  // Hold-to-Feel-Heartbeat Interaction Logic
  useEffect(() => {
    if (heartbeatUnlocked) return;

    if (isHolding) {
      soundEngine?.playHeartbeat();
      beatTimerRef.current = setInterval(() => {
        soundEngine?.playHeartbeat();
      }, 650);

      holdTimerRef.current = setInterval(() => {
        setHoldProgress((prev) => {
          const next = prev + 4;
          if (next >= 100) {
            clearInterval(holdTimerRef.current);
            clearInterval(beatTimerRef.current);
            soundEngine?.playSealBreak();
            setHeartbeatUnlocked(true);
            return 100;
          }
          return next;
        });
      }, 75);
    } else {
      clearInterval(holdTimerRef.current);
      clearInterval(beatTimerRef.current);
      setHoldProgress((prev) => (prev >= 100 ? 100 : Math.max(0, prev - 8)));
    }

    return () => {
      clearInterval(holdTimerRef.current);
      clearInterval(beatTimerRef.current);
    };
  }, [isHolding, heartbeatUnlocked, soundEngine]);

  // Canvas Smoke Wisp Simulation after blowing candles
  useEffect(() => {
    if (candlesLit) return;
    const canvas = smokeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = (canvas.width = 320);
    const height = (canvas.height = 220);

    const wicks = [118, 160, 202];
    const wisps = [];

    for (let w = 0; w < wicks.length; w++) {
      for (let i = 0; i < 16; i++) {
        wisps.push({
          x: wicks[w] + (Math.random() - 0.5) * 4,
          y: 165 - i * 4,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -(Math.random() * 0.9 + 0.55),
          radius: Math.random() * 5 + 3,
          alpha: 0.42 - i * 0.02,
          wave: Math.random() * Math.PI * 2
        });
      }
    }

    let animId;
    const renderSmoke = () => {
      ctx.clearRect(0, 0, width, height);
      let active = false;

      for (let i = 0; i < wisps.length; i++) {
        const p = wisps[i];
        if (p.alpha <= 0.005) continue;
        active = true;
        p.wave += 0.05;
        p.x += p.vx + Math.sin(p.wave) * 0.45;
        p.y += p.vy;
        p.radius += 0.14;
        p.alpha *= 0.982;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(242, 233, 224, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(242, 233, 224, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (active) {
        animId = requestAnimationFrame(renderSmoke);
      }
    };

    renderSmoke();
    return () => cancelAnimationFrame(animId);
  }, [candlesLit]);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    soundEngine?.playBlowCandles();
    setCandlesLit(false);
    setWishMade(true);

    // Smooth cinematic transition into Grand Finale fireworks
    setTimeout(() => {
      onComplete();
    }, 2800);
  };

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center px-5 text-center select-none">
      {/* Warm Golden Candlelight & Heartbeat Pulse Atmosphere */}
      <div
        className={`absolute w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] rounded-full pointer-events-none transition-all duration-700 ${
          isHolding
            ? 'opacity-95 scale-110'
            : candlesLit
            ? 'opacity-85 scale-100'
            : 'opacity-25 scale-90'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,204,112,0.36) 0%, rgba(180,45,82,0.22) 45%, rgba(116,31,57,0.12) 68%, transparent 80%)',
          filter: 'blur(34px)'
        }}
      />

      {!heartbeatUnlocked ? (
        /* STAGE A: HOLD TO FEEL MY HEARTBEAT RITUAL */
        <div dir="rtl" className="relative z-10 flex flex-col items-center max-w-md animate-fade-in">
          <p className="text-xs sm:text-sm text-[#D5AE70]/85 mb-2">
            المشهد الخامس · نبضة قلب
          </p>
          <h2 className="font-cinematic text-3xl sm:text-4xl text-[#F2E9E0] leading-snug mb-3">
            ضعي إصبعكِ هنا لتشعري بنبض قلبي قبل إضاءة الشموع
          </h2>
          <p className="text-xs sm:text-sm text-[#F2E9E0]/65 mb-8">
            اضغطي مع الاستمرار لثانيتين حتى يكتمل النبض
          </p>

          {/* Interactive Circular Progress Heart Crest */}
          <button
            type="button"
            onMouseDown={() => setIsHolding(true)}
            onMouseUp={() => setIsHolding(false)}
            onMouseLeave={() => setIsHolding(false)}
            onTouchStart={(e) => {
              e.preventDefault();
              setIsHolding(true);
            }}
            onTouchEnd={() => setIsHolding(false)}
            aria-label="اضغطي مع الاستمرار للشعور بنبض القلب"
            className={`relative w-36 h-36 sm:w-40 sm:h-40 rounded-full flex items-center justify-center transition-transform duration-300 cursor-pointer touch-none ${
              isHolding ? 'scale-110' : 'hover:scale-105'
            }`}
          >
            {/* Outer Pulsing Aura */}
            <span
              className={`absolute inset-0 rounded-full border border-[#D5AE70]/50 ${
                isHolding ? 'animate-ping opacity-60' : 'opacity-25'
              }`}
            />

            {/* SVG Circular Progress Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="rgba(27, 16, 22, 0.85)"
                stroke="rgba(213, 174, 112, 0.25)"
                strokeWidth="3"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#D5AE70"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={339.29}
                strokeDashoffset={339.29 - (339.29 * holdProgress) / 100}
              />
            </svg>

            {/* Center Beating Heart Icon */}
            <div className="relative z-10 flex flex-col items-center">
              <Heart
                className={`w-12 h-12 sm:w-14 sm:h-14 text-[#D5AE70] fill-[#741F39] transition-transform duration-200 ${
                  isHolding ? 'animate-heartbeat-fast scale-110' : 'animate-pulse'
                }`}
              />
              <span className="text-xs text-[#F2E9E0]/90 mt-2 font-medium">
                {isHolding ? `${holdProgress}%` : 'اضغطي مطولاً'}
              </span>
            </div>
          </button>
        </div>
      ) : (
        /* STAGE B: LUXURY CAKE & CANDLE WISH */
        <div className="relative z-10 flex flex-col items-center animate-fade-in">
          {/* Top Prompt Typography */}
          <div dir="rtl" className="mb-3 sm:mb-5">
            <p className="text-xs sm:text-sm text-[#D5AE70]/85 mb-2">
              المشهد الخامس · لحظة الأمنية
            </p>
            <h2 className="font-cinematic text-3xl sm:text-5xl text-[#F2E9E0] transition-all duration-700">
              {wishMade ? 'صعدت أمنيتكِ إلى السماء بين النجوم...' : 'أغمضي عينيكِ.. وتمنّي أمنية.'}
            </h2>
          </div>

          {/* Bespoke Multi-Tier Luxury Cake & Animated Candles */}
          <div className="relative w-[300px] sm:w-[340px] h-[290px] sm:h-[320px] flex items-end justify-center my-1">
            {/* Smoke Canvas Overlay */}
            <canvas
              ref={smokeCanvasRef}
              aria-hidden="true"
              className="absolute -top-8 left-1/2 -translate-x-1/2 w-[320px] h-[220px] pointer-events-none z-30"
            />

            {/* High-Detail Luxury Cake SVG Illustration */}
            <svg viewBox="0 0 340 320" className="w-full h-full overflow-visible drop-shadow-[0_25px_45px_rgba(0,0,0,0.9)]">
              <defs>
                <linearGradient id="cakeStand" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8C6429" />
                  <stop offset="35%" stopColor="#F5DCAA" />
                  <stop offset="65%" stopColor="#D5AE70" />
                  <stop offset="100%" stopColor="#7C5620" />
                </linearGradient>
                <linearGradient id="velvetTier" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B0B1A" />
                  <stop offset="35%" stopColor="#741F39" />
                  <stop offset="70%" stopColor="#5C152B" />
                  <stop offset="100%" stopColor="#2D0713" />
                </linearGradient>
                <linearGradient id="ivoryTier" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C8B9AA" />
                  <stop offset="40%" stopColor="#F6EFE7" />
                  <stop offset="75%" stopColor="#E4D6C7" />
                  <stop offset="100%" stopColor="#B8A695" />
                </linearGradient>
                <linearGradient id="candleWax" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C9A063" />
                  <stop offset="50%" stopColor="#FFF6E5" />
                  <stop offset="100%" stopColor="#B88E50" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF7" />
                  <stop offset="45%" stopColor="#FFD269" />
                  <stop offset="80%" stopColor="#FF7B1C" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FF5500" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Pedestal Cake Stand */}
              <ellipse cx="170" cy="296" rx="82" ry="11" fill="url(#cakeStand)" />
              <rect x="158" y="264" width="24" height="32" rx="4" fill="url(#cakeStand)" />
              <ellipse cx="170" cy="264" rx="134" ry="16" fill="url(#cakeStand)" />
              <ellipse cx="170" cy="261" rx="128" ry="13" fill="#231219" />

              {/* Bottom Tier — Deep Burgundy Velvet */}
              <path d="M 64 202 L 64 256 A 106 14 0 0 0 276 256 L 276 202 Z" fill="url(#velvetTier)" />
              <ellipse cx="170" cy="202" rx="106" ry="14" fill="#8A2644" />
              {/* Gold Leaf Trim Band */}
              <path
                d="M 64 248 A 106 14 0 0 0 276 248"
                fill="none"
                stroke="#E7C687"
                strokeWidth="3.5"
              />
              {/* Draped Gold Pearl Garlands */}
              <path
                d="M 68 208 Q 102 232 136 208 Q 170 232 204 208 Q 238 232 272 208"
                fill="none"
                stroke="#D5AE70"
                strokeWidth="2"
                strokeDasharray="3 4"
              />

              {/* Top Tier — Champagne Ivory */}
              <path d="M 96 142 L 96 198 A 74 11 0 0 0 244 198 L 244 142 Z" fill="url(#ivoryTier)" />
              <ellipse cx="170" cy="142" rx="74" ry="11" fill="#FAF4ED" />
              {/* Gold Rim on Top Tier */}
              <path
                d="M 96 193 A 74 11 0 0 0 244 193"
                fill="none"
                stroke="#D5AE70"
                strokeWidth="3"
              />
              {/* Monogram Medallion on Cake Front */}
              <circle cx="170" cy="171" r="14" fill="#741F39" stroke="#D5AE70" strokeWidth="1.8" />
              <text
                x="170"
                y="176"
                textAnchor="middle"
                fill="#F5DCAA"
                fontSize="14"
                fontFamily="Cormorant Garamond, serif"
                fontWeight="700"
              >
                {(config.recipientInitial || config.recipientName?.[0] || '★').toUpperCase()}
              </text>

              {/* Three Slender Gold-Dipped Candles */}
              {[128, 170, 212].map((cx, idx) => (
                <g key={cx}>
                  {/* Candle Body */}
                  <rect x={cx - 4.5} y="92" width="9" height="48" rx="3" fill="url(#candleWax)" />
                  <line x1={cx - 4.5} y1="106" x2={cx + 4.5} y2="110" stroke="#D5AE70" strokeWidth="1.5" />
                  <line x1={cx - 4.5} y1="122" x2={cx + 4.5} y2="126" stroke="#D5AE70" strokeWidth="1.5" />
                  {/* Wick */}
                  <line x1={cx} y1="85" x2={cx} y2="92" stroke="#2B1B12" strokeWidth="1.8" />

                  {/* Animated Candle Flame */}
                  {candlesLit && (
                    <g
                      className="animate-candle-flicker"
                      style={{
                        transformOrigin: `${cx}px 85px`,
                        animationDelay: `${idx * 0.22}s`
                      }}
                    >
                      {/* Ambient Halo */}
                      <circle cx={cx} cy="72" r="22" fill="url(#flameGlow)" opacity="0.7" />
                      {/* Outer Tear Flame */}
                      <path
                        d={`M ${cx} 54 C ${cx + 9} 68, ${cx + 7} 83, ${cx} 85 C ${cx - 7} 83, ${cx - 9} 68, ${cx} 54 Z`}
                        fill="#FFAE38"
                      />
                      {/* Inner Bright Core */}
                      <path
                        d={`M ${cx} 63 C ${cx + 4.5} 71, ${cx + 3.5} 81, ${cx} 83 C ${cx - 3.5} 81, ${cx - 4.5} 71, ${cx} 63 Z`}
                        fill="#FFFDF5"
                      />
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Blow Candles Button */}
          <div className="mt-4 sm:mt-6 min-h-[56px] flex items-center justify-center">
            {candlesLit ? (
              <button
                onClick={handleBlowCandles}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#D5AE70]/75 bg-gradient-to-r from-[#24131B] via-[#3A1725] to-[#24131B] hover:from-[#741F39] hover:to-[#741F39] text-[#F2E9E0] transition-all duration-500 shadow-[0_0_35px_rgba(213,174,112,0.28)] hover:shadow-[0_0_50px_rgba(213,174,112,0.5)] cursor-pointer active:scale-95"
              >
                <Flame className="w-4 h-4 text-[#FFD269] group-hover:scale-110 transition-transform" />
                <span dir="rtl" className="text-sm sm:text-base font-medium">
                  أطفئي الشموع
                </span>
              </button>
            ) : (
              <p dir="rtl" className="text-sm text-[#D5AE70] animate-pulse">
                نستعد للاحتفال الكبير...
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 06 — THE GRAND FINALE (Constellation Heart & A ♥ S Fireworks Spectacle)
 * ============================================================================
 */
const FireworksScene = ({ config, onNext, soundEngine }) => {
  const canvasRef = useRef(null);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTextRevealed(true), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Luxury Palette: Champagne Gold, Warm Ivory, Deep Rose Burgundy
    const palettes = [
      ['#FFF4D6', '#D5AE70', '#B3843E'],
      ['#F2E9E0', '#E5C384', '#9E3152'],
      ['#FFE7B3', '#D5AE70', '#741F39'],
      ['#FFFFFF', '#F3D79B', '#C49A56']
    ];

    const rockets = [];
    const sparks = [];
    const constellationNodes = [];

    // Spawn a Heart & Monogram Constellation in the upper night sky
    const createHeartConstellation = (cx, cy) => {
      soundEngine?.playChime(659.25, 2.2);
      const isMobile = width < 768;
      const scale = isMobile ? 4.2 : 6.4;
      const totalPts = 56;

      for (let i = 0; i < totalPts; i++) {
        const t = (Math.PI * 2 * i) / totalPts;
        // Parametric Heart Curve
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const tx = cx + hx * scale;
        const ty = cy + hy * scale;

        sparks.push({
          x: cx,
          y: cy,
          vx: (tx - cx) * 0.055,
          vy: (ty - cy) * 0.055,
          color: i % 2 === 0 ? '#FFF4D6' : '#E87A98',
          alpha: 1,
          decay: 0.0055,
          gravity: 0.003,
          drag: 0.945,
          size: isMobile ? 2.1 : 2.6,
          trail: []
        });
      }

      constellationNodes.push({
        x: cx,
        y: cy + scale * 1.2,
        text: config.coupleMonogram || 'A ♥ S',
        alpha: 1,
        scale: 0.85
      });
    };

    const createBurst = (x, y, forceHeart = false) => {
      if (forceHeart) {
        createHeartConstellation(x, y);
        return;
      }
      soundEngine?.playFireworkPop();
      const palette = palettes[Math.floor(Math.random() * palettes.length)];
      const isMobile = width < 768;
      const count = prefersReducedMotion ? 36 : isMobile ? 95 : 155;
      const isWillow = Math.random() > 0.38;
      const hasDoubleRing = Math.random() > 0.45;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (Math.random() * 5.6 + 1.8) * (isMobile ? 0.82 : 1.08);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          decay: isWillow ? Math.random() * 0.0095 + 0.007 : Math.random() * 0.014 + 0.01,
          gravity: isWillow ? 0.044 : 0.028,
          drag: isWillow ? 0.968 : 0.975,
          size: Math.random() * 2.4 + 1.1,
          trail: []
        });
      }

      if (hasDoubleRing && !prefersReducedMotion) {
        const innerCount = isMobile ? 36 : 56;
        for (let j = 0; j < innerCount; j++) {
          const angle = (Math.PI * 2 * j) / innerCount;
          const innerSpeed = (isMobile ? 2.1 : 2.9);
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * innerSpeed,
            vy: Math.sin(angle) * innerSpeed,
            color: '#FFF6DE',
            alpha: 1,
            decay: 0.013,
            gravity: 0.022,
            drag: 0.965,
            size: 1.8,
            trail: []
          });
        }
      }
    };

    const launchRocket = (targetX, isHeart = false) => {
      const startX = targetX ?? width * (0.12 + Math.random() * 0.76);
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(Math.random() * 4.8 + height * 0.012),
        targetY: isHeart ? height * 0.21 : height * (0.12 + Math.random() * 0.34),
        isHeart,
        trail: []
      });
    };

    // Dense Grand Opening Barrage
    launchRocket(width * 0.5, true);
    setTimeout(() => launchRocket(width * 0.2, false), 220);
    setTimeout(() => launchRocket(width * 0.8, false), 380);
    setTimeout(() => launchRocket(width * 0.35, false), 560);
    setTimeout(() => launchRocket(width * 0.65, false), 740);
    setTimeout(() => launchRocket(width * 0.5, false), 950);

    let volleyCount = 0;
    const interval = setInterval(() => {
      if (document.hidden) return;
      volleyCount++;
      const spawnHeart = volleyCount % 2 === 0;
      launchRocket(spawnHeart ? width * (0.3 + Math.random() * 0.4) : undefined, spawnHeart);
      setTimeout(() => launchRocket(), 180);
      setTimeout(() => launchRocket(), 390);
      if (Math.random() > 0.25) {
        setTimeout(() => launchRocket(), 620);
      }
    }, 820);

    // Allow user taps to launch Heart Constellation fireworks anywhere
    const handleCanvasClick = (e) => {
      createHeartConstellation(e.clientX, e.clientY);
    };
    canvas.addEventListener('click', handleCanvasClick);

    let animId;
    const render = () => {
      // Motion trail fade
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Update & draw ascending rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.988;

        ctx.beginPath();
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = 'rgba(243, 215, 155, 0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          createBurst(r.x, r.y, r.isHeart);
          rockets.splice(i, 1);
        }
      }

      // Update & draw firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();

        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.beginPath();
        for (let t = 0; t < s.trail.length; t++) {
          const pt = s.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.stroke();

        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Render Luminous Couple Constellation Monogram (A ♥ S) inside Heart Bursts
      for (let i = constellationNodes.length - 1; i >= 0; i--) {
        const node = constellationNodes[i];
        node.alpha -= 0.0055;
        node.scale = Math.min(1.06, node.scale + 0.002);
        if (node.alpha <= 0.02) {
          constellationNodes.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, node.alpha);
        ctx.translate(node.x, node.y);
        ctx.scale(node.scale, node.scale);
        ctx.font = `600 ${width < 768 ? 22 : 30}px "Cormorant Garamond", serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#D5AE70';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#FFF7E4';
        ctx.fillText(node.text, 0, 0);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('click', handleCanvasClick);
    };
  }, [soundEngine, config.coupleMonogram]);

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center px-5 text-center select-none overflow-hidden">
      {/* Interactive Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-[3] cursor-crosshair"
      />

      {/* Monumental Typography Overlay */}
      <div
        className={`relative z-10 max-w-4xl pointer-events-none transition-all duration-1000 ease-out ${
          textRevealed ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-5'
        }`}
      >
        <p dir="rtl" className="text-xs sm:text-sm text-[#F2E9E0]/85 mb-3">
          نحتفل بكِ الليلة تحت سماء النجوم · {config.coupleMonogram || 'A ♥ S'}
        </p>

        <h1
          dir="auto"
          className="font-cinematic font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.12em] leading-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFF8EA] via-[#E5C180] to-[#A67B38] drop-shadow-[0_8px_40px_rgba(0,0,0,0.95)]"
        >
          HAPPY BIRTHDAY,
          <span className="block mt-1 sm:mt-2">{config.recipientName}</span>
        </h1>

        <div className="my-5 sm:my-7 flex items-center justify-center gap-3">
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#D5AE70]" />
          <Sparkles className="w-4 h-4 text-[#D5AE70]" />
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#D5AE70]" />
        </div>

        <p
          dir="rtl"
          className="font-cinematic text-xl sm:text-3xl md:text-4xl text-[#F2E9E0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] leading-relaxed"
        >
          {config.finaleHeadline}
        </p>

        <p dir="rtl" className="text-xs text-[#D5AE70]/85 mt-4">
          المسي أي مكان في السماء لإطلاق قلب مضيء باسميكما
        </p>
      </div>

      {/* Continue to Final Letter */}
      <div className="relative z-10 mt-10 sm:mt-12">
        <button
          onClick={onNext}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D5AE70]/70 bg-[#090809]/75 backdrop-blur-md hover:bg-[#741F39]/75 text-[#F2E9E0] text-sm transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.85)] cursor-pointer active:scale-95"
        >
          <span dir="rtl">اقرئي الرسالة الأخيرة</span>
          <ChevronRight className="w-4 h-4 text-[#D5AE70]" />
        </button>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 07 — THE LAST SCENE (Intimate Candlelit Arabic Stationery Letter)
 * ============================================================================
 */
const FinalMessageScene = ({ config, onNext }) => {
  return (
    <section className="relative w-full h-full flex flex-col items-center justify-between px-4 sm:px-6 py-12 sm:py-14 select-none overflow-y-auto">
      {/* Falling Velvet Rose Petals */}
      <RosePetalsOverlay count={20} />

      {/* Soft Warm Candlelit Radial Glow */}
      <div
        className="absolute w-[360px] h-[360px] sm:w-[620px] sm:h-[620px] rounded-full pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(116,31,57,0.35) 0%, rgba(213,174,112,0.12) 45%, transparent 72%)',
          filter: 'blur(40px)'
        }}
      />

      {/* Luxury Arabic Stationery Letter Card */}
      <article
        dir="rtl"
        className="relative z-10 w-full max-w-2xl my-auto rounded-2xl border border-[#D5AE70]/45 bg-gradient-to-b from-[#1D1117]/95 via-[#150C11]/95 to-[#0F090C]/95 p-5 sm:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.92)] backdrop-blur-md animate-fade-in text-right"
      >
        {/* Inner Hairline Gold Border */}
        <div className="border border-[#D5AE70]/25 rounded-xl p-5 sm:p-8">
          {/* Top Header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#D5AE70]/20 pb-4 mb-6">
            <div>
              <p className="text-xs text-[#D5AE70]">
                المشهد السابع · رسالة من القلب
              </p>
              <h2 className="font-cinematic text-2xl sm:text-3xl text-[#F2E9E0] mt-1">
                حبيبتي الغالية {config.recipientName}،
              </h2>
            </div>

            {config.finalPhoto && (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-[#D5AE70]/60 shrink-0 shadow-lg">
                <SafeLuxuryImage
                  src={config.finalPhoto}
                  alt={config.recipientName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Personalized Arabic Letter Body */}
          <div className="space-y-5 font-cinematic text-xl sm:text-2xl text-[#F2E9E0]/95 leading-relaxed whitespace-pre-line">
            {config.finalMessage}
          </div>

          {/* Sender Signature */}
          <div className="mt-8 pt-5 border-t border-[#D5AE70]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-cinematic text-lg sm:text-xl text-[#D5AE70]/90">
                {config.signature}
              </p>
              <p
                dir="ltr"
                className="font-cinematic font-semibold text-2xl sm:text-3xl tracking-[0.14em] text-[#F2E9E0] mt-1 text-right"
              >
                {config.senderName}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#D5AE70]/75">
              <Heart className="w-3.5 h-3.5 text-[#741F39] fill-[#741F39]" />
              <span>{config.birthdayDate}</span>
            </div>
          </div>
        </div>
      </article>

      {/* Proceed to Dedicated Series End Credits Scene */}
      <div className="relative z-10 mt-6">
        <button
          onClick={onNext}
          className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-[#D5AE70]/65 bg-[#1B1016]/90 hover:bg-[#741F39]/70 text-[#F2E9E0] text-sm transition-all duration-300 shadow-[0_0_30px_rgba(213,174,112,0.25)] cursor-pointer active:scale-95"
        >
          <Film className="w-4 h-4 text-[#D5AE70]" />
          <span dir="rtl">شاهدي تتر النهاية</span>
          <ChevronRight className="w-4 h-4 text-[#D5AE70]" />
        </button>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SCENE 08 — DEDICATED SERIES END CREDITS SCENE (Full-Screen Rolling Finale)
 * ============================================================================
 */
const CreditsScene = ({ config, onReplay }) => {
  const credits = config.loveCredits?.length
    ? config.loveCredits
    : DEFAULT_BIRTHDAY_CONFIG.loveCredits;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-between px-5 py-14 sm:py-16 select-none overflow-hidden bg-gradient-to-b from-[#070607] via-[#0D070A] to-[#060506]">
      {/* Falling Velvet Rose Petals */}
      <RosePetalsOverlay count={16} />

      {/* Top & Bottom Cinema Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#070607] via-[#070607]/85 to-transparent z-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#060506] via-[#060506]/90 to-transparent z-20"
      />

      {/* Full-Screen Vertical Series End Credits Crawl */}
      <div className="relative z-10 w-full max-w-2xl flex-1 overflow-hidden flex items-start justify-center">
        <div dir="rtl" className="w-full text-center animate-series-credits space-y-12 pt-[58vh] pb-24">
          {/* Production Main Title */}
          <div className="space-y-2">
            <p className="text-xs tracking-[0.35em] uppercase text-[#D5AE70]/80">
              THE BIRTHDAY FILM · FINAL EPISODE
            </p>
            <h2 className="font-cinematic text-4xl sm:text-6xl text-[#FFF5E1]">
              حكاية {config.recipientName}
            </h2>
            <p className="font-cinematic text-xl text-[#D5AE70]">
              {config.coupleMonogram || 'A ♥ S'}
            </p>
          </div>

          {/* Cast & Crew Credits */}
          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#D5AE70]/75 mb-1">بطولة</p>
              <p className="font-cinematic text-2xl sm:text-3xl text-[#F2E9E0]">
                {config.recipientName} — أجمل ما في هذا العالم
              </p>
            </div>
            <div>
              <p className="text-xs text-[#D5AE70]/75 mb-1">تأليف وإخراج ومشاعر</p>
              <p className="font-cinematic text-2xl sm:text-3xl text-[#F2E9E0]">
                {config.senderName}
              </p>
            </div>
          </div>

          {/* Ornamental Divider */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D5AE70]/70" />
            <Heart className="w-4 h-4 text-[#D5AE70] fill-[#741F39]" />
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#D5AE70]/70" />
          </div>

          {/* Things I Adore About You */}
          <div className="space-y-6">
            <p className="text-sm text-[#D5AE70] tracking-wide">
              ✦ أشياء أعشقها فيكِ ✦
            </p>
            {credits.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-[11px] text-[#D5AE70]/60">0{idx + 1}</span>
                <p className="font-cinematic text-2xl sm:text-3xl text-[#F2E9E0]/95 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Final Dedication */}
          <div className="pt-8 space-y-3">
            <p className="font-cinematic text-2xl sm:text-3xl text-[#D5AE70]">
              «كل عام وأنتِ أجمل أعيادي يا {config.recipientName}»
            </p>
            <p className="text-xs text-[#F2E9E0]/60">
              صُنع بكل حب · {config.birthdayDate}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Replay CTA */}
      <div className="relative z-30 mt-4">
        <button
          onClick={onReplay}
          className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-[#D5AE70]/70 bg-[#1B1016]/95 hover:bg-[#741F39]/75 text-[#F2E9E0] text-sm transition-all duration-300 shadow-[0_0_35px_rgba(213,174,112,0.28)] cursor-pointer active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#D5AE70] transition-transform duration-500 group-hover:-rotate-180" />
          <span dir="rtl">إعادة عرض الفيلم من البداية</span>
        </button>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * STUDIO CONFIG DRAWER (Live Personalization + Image Upload + Config Export)
 * ============================================================================
 */
const StudioConfigDrawer = ({ isOpen, onClose, config, setConfig, onResetDefault }) => {
  const [activeTab, setActiveTab] = useState('story'); // 'story' | 'memories' | 'gifts' | 'export'
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setConfig((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'recipientName' && value.trim()) {
        updated.recipientInitial = value.trim()[0].toUpperCase();
      }
      return updated;
    });
  };

  const updateMemory = (idx, field, value) => {
    setConfig((prev) => {
      const nextMemories = [...prev.memories];
      nextMemories[idx] = { ...nextMemories[idx], [field]: value };
      return { ...prev, memories: nextMemories };
    });
  };

  const handleImageUpload = (idx, file, target = 'memories') => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result;
      if (typeof dataUrl !== 'string') return;
      if (target === 'memories') {
        updateMemory(idx, 'image', dataUrl);
      } else if (target === 'gifts') {
        updateGift(idx, 'image', dataUrl);
      } else if (target === 'finalPhoto') {
        updateField('finalPhoto', dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const updateGift = (idx, field, value) => {
    setConfig((prev) => {
      const nextGifts = [...prev.gifts];
      nextGifts[idx] = { ...nextGifts[idx], [field]: value };
      return { ...prev, gifts: nextGifts };
    });
  };

  const exportedCode = `export const birthdayConfig = ${JSON.stringify(
    {
      ...config,
      memories: config.memories.map((m) => ({
        ...m,
        image: m.image.startsWith('data:') ? '/assets/images/memory-custom.jpg' : m.image
      })),
      gifts: config.gifts.map((g) => ({
        ...g,
        image: g.image?.startsWith('data:') ? '/assets/images/gift-custom.jpg' : g.image
      })),
      finalPhoto: config.finalPhoto?.startsWith('data:')
        ? '/assets/images/final-portrait.jpg'
        : config.finalPhoto
    },
    null,
    2
  )};`;

  const copyConfigSnippet = () => {
    navigator.clipboard?.writeText(exportedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end animate-fade-in"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#130B0F] border-l border-[#D5AE70]/35 flex flex-col text-[#F2E9E0] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#D5AE70]/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Film className="w-4 h-4 text-[#D5AE70]" />
            <div>
              <h2 className="font-cinematic text-xl tracking-wide text-[#F2E9E0]">
                Director’s Studio
              </h2>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#D5AE70]/75">
                Personalize The Birthday Film
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close studio drawer"
            className="w-8 h-8 rounded-full border border-[#D5AE70]/30 flex items-center justify-center hover:bg-[#741F39] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-4 border-b border-[#D5AE70]/20 text-[10px] tracking-[0.2em] uppercase">
          {[
            { id: 'story', label: 'Story' },
            { id: 'memories', label: 'Photos' },
            { id: 'gifts', label: 'Gifts' },
            { id: 'export', label: 'Config' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 text-center transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#741F39]/50 text-[#D5AE70] border-b-2 border-[#D5AE70]'
                  : 'text-[#F2E9E0]/60 hover:text-[#F2E9E0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          {activeTab === 'story' && (
            <>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={config.recipientName}
                    onChange={(e) => updateField('recipientName', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                    Seal Initial
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    value={config.recipientInitial}
                    onChange={(e) => updateField('recipientInitial', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] text-center uppercase focus:border-[#D5AE70] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    value={config.senderName}
                    onChange={(e) => updateField('senderName', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                    Date / Edition
                  </label>
                  <input
                    type="text"
                    value={config.birthdayDate}
                    onChange={(e) => updateField('birthdayDate', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                  Opening Quote (Scene I)
                </label>
                <input
                  type="text"
                  value={config.openingLineOne}
                  onChange={(e) => updateField('openingLineOne', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                  Envelope Invitation Card (Scene II)
                </label>
                <input
                  type="text"
                  value={config.invitationMessage}
                  onChange={(e) => updateField('invitationMessage', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                  Final Letter Message (Scene VII)
                </label>
                <textarea
                  rows={5}
                  value={config.finalMessage}
                  onChange={(e) => updateField('finalMessage', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 items-end">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#D5AE70] mb-1.5">
                    Closing Sign-Off
                  </label>
                  <input
                    type="text"
                    value={config.signature}
                    onChange={(e) => updateField('signature', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090809] border border-[#D5AE70]/30 text-[#F2E9E0] focus:border-[#D5AE70] outline-none"
                  />
                </div>
                <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#D5AE70]/40 bg-[#1B1016] hover:bg-[#741F39]/40 cursor-pointer text-[11px]">
                  <Upload className="w-3.5 h-3.5 text-[#D5AE70]" />
                  <span>Final Portrait</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(0, e.target.files?.[0], 'finalPhoto')}
                    className="hidden"
                  />
                </label>
              </div>
            </>
          )}

          {activeTab === 'memories' && (
            <div className="space-y-4">
              <p className="text-[11px] text-[#F2E9E0]/65">
                Customize the 4 floating Polaroid frames in Scene III. Upload local photos or paste image URLs.
              </p>
              {config.memories.map((mem, idx) => (
                <div
                  key={mem.id || idx}
                  className="p-3.5 rounded-xl bg-[#090809]/80 border border-[#D5AE70]/25 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-widest uppercase text-[#D5AE70]">
                      Frame 0{idx + 1}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#741F39]/50 hover:bg-[#741F39] text-[#F2E9E0] cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(idx, e.target.files?.[0], 'memories')}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    placeholder="Caption"
                    value={mem.caption}
                    onChange={(e) => updateMemory(idx, 'caption', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#150C11] border border-[#D5AE70]/20 text-[#F2E9E0]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Memory description"
                    value={mem.description}
                    onChange={(e) => updateMemory(idx, 'description', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#150C11] border border-[#D5AE70]/20 text-[#F2E9E0]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'gifts' && (
            <div className="space-y-4">
              <p className="text-[11px] text-[#F2E9E0]/65">
                Customize the three luxury gift boxes in Scene IV.
              </p>
              {config.gifts.map((gift, idx) => (
                <div
                  key={gift.id || idx}
                  className="p-3.5 rounded-xl bg-[#090809]/80 border border-[#D5AE70]/25 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-widest uppercase text-[#D5AE70]">
                      Gift Box 0{idx + 1}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#741F39]/50 hover:bg-[#741F39] text-[#F2E9E0] cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(idx, e.target.files?.[0], 'gifts')}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={gift.title}
                    onChange={(e) => updateGift(idx, 'title', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#150C11] border border-[#D5AE70]/20 text-[#F2E9E0]"
                  />
                  <textarea
                    rows={2}
                    value={gift.message}
                    onChange={(e) => updateGift(idx, 'message', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#150C11] border border-[#D5AE70]/20 text-[#F2E9E0]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'export' && (
            <div className="space-y-3">
              <p className="text-[11px] text-[#F2E9E0]/75 leading-relaxed">
                Copy this centralized <code className="text-[#D5AE70]">birthdayConfig.js</code> object to deploy your customized edition to Cloudflare Pages or Vercel.
              </p>
              <button
                onClick={copyConfigSnippet}
                className="w-full py-2.5 rounded-lg bg-[#741F39] hover:bg-[#8E2646] border border-[#D5AE70]/50 text-[#F2E9E0] flex items-center justify-center gap-2 text-xs tracking-widest uppercase cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#D5AE70]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied birthdayConfig.js' : 'Copy Config Snippet'}</span>
              </button>
              <pre className="p-3 rounded-lg bg-[#090809] border border-[#D5AE70]/20 text-[10px] text-[#D5AE70]/90 overflow-x-auto max-h-72">
                {exportedCode}
              </pre>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#D5AE70]/25 flex items-center justify-between gap-3">
          <button
            onClick={onResetDefault}
            className="px-3.5 py-2 rounded-lg border border-white/15 text-[11px] text-[#F2E9E0]/70 hover:text-white cursor-pointer"
          >
            Reset Defaults
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#D5AE70] text-[#090809] font-semibold text-xs tracking-wider uppercase cursor-pointer"
          >
            Apply & Watch
          </button>
        </div>
      </aside>
    </div>
  );
};

/**
 * ============================================================================
 * MAIN APPLICATION: THE BIRTHDAY FILM
 * ============================================================================
 */
export default function App() {
  const [config, setConfig] = useState(DEFAULT_BIRTHDAY_CONFIG);
  const [currentScene, setCurrentScene] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const soundEngineRef = useRef(null);
  if (!soundEngineRef.current) {
    soundEngineRef.current = new CinematicSoundEngine();
  }

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      soundEngineRef.current?.stopAmbientPad();
    };
  }, []);

  const handleToggleSound = () => {
    const active = soundEngineRef.current.toggle();
    setSoundEnabled(active);
  };

  const goToScene = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= SCENE_META.length || isTransitioning) return;
      setIsTransitioning(true);
      soundEngineRef.current?.playChime(440 + targetIdx * 45, 0.9);
      setTimeout(() => {
        setCurrentScene(targetIdx);
        setIsTransitioning(false);
      }, 460);
    },
    [isTransitioning]
  );

  const handleReplay = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setReplayNonce((n) => n + 1);
      setCurrentScene(0);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#090809] text-[#F2E9E0] font-sans-clean">
      {/* Google Fonts & Custom Cinematic Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Montserrat:wght@300;400;500;600&display=swap');

        .font-cinematic {
          font-family: 'Cormorant Garamond', 'Alexandria', Georgia, serif;
        }
        .font-sans-clean {
          font-family: 'Montserrat', 'Alexandria', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        .animate-float-slow {
          animation: floatSlow 5.5s ease-in-out infinite;
        }

        @keyframes candleFlicker {
          0%, 100% { transform: scale(1) rotate(-1.5deg); opacity: 0.96; }
          25% { transform: scale(1.04, 0.96) rotate(1.8deg); opacity: 1; }
          50% { transform: scale(0.97, 1.05) rotate(-1deg); opacity: 0.92; }
          75% { transform: scale(1.03, 0.98) rotate(2deg); opacity: 1; }
        }
        .animate-candle-flicker {
          animation: candleFlicker 1.4s ease-in-out infinite;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.55s ease-out forwards;
        }

        @keyframes spinSlow {
          from { transform: rotateX(66deg) rotateZ(0deg); }
          to { transform: rotateX(66deg) rotateZ(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 14s linear infinite;
        }

        @keyframes petalFall {
          0% {
            transform: translate3d(0, -40px, 0) rotate(0deg) scale(0.95);
          }
          50% {
            transform: translate3d(28px, 50vh, 0) rotate(175deg) scale(1.02);
          }
          100% {
            transform: translate3d(-18px, 108vh, 0) rotate(350deg) scale(0.92);
          }
        }
        .animate-petal-fall {
          animation-name: petalFall;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        @keyframes heartbeatFast {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.22); }
          45% { transform: scale(0.98); }
          65% { transform: scale(1.16); }
        }
        .animate-heartbeat-fast {
          animation: heartbeatFast 0.65s ease-in-out infinite;
        }
        @keyframes seriesCredits {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-78%); }
        }
        .animate-series-credits {
          animation: seriesCredits 28s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float-slow,
          .animate-candle-flicker,
          .animate-spin-slow,
          .animate-petal-fall,
          .animate-heartbeat-fast,
          .animate-credits-scroll,
          .animate-series-credits {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient Atmospheric Volumetric Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(42, 16, 28, 0.55) 0%, rgba(16, 10, 14, 0.88) 55%, #090809 100%)'
        }}
      />

      {/* Floating Golden Dust Motes Canvas */}
      <ParticleBackground
        intensity={currentScene === 5 ? 0.5 : 1}
        warmGlow={currentScene === 4 || currentScene === 6}
      />

      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[4] opacity-[0.038]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Subtle Cinematic Letterbox Bars */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-2 sm:h-3 bg-black/90 z-30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed bottom-0 inset-x-0 h-2 sm:h-3 bg-black/90 z-30 pointer-events-none"
      />

      {/* Minimal Top HUD: Film Title + Sound Toggle + Studio Customize */}
      <header className="fixed top-3 sm:top-4 inset-x-4 sm:inset-x-7 z-40 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D5AE70] animate-pulse" />
          <span className="font-cinematic tracking-[0.32em] text-xs sm:text-sm uppercase text-[#F2E9E0]/80">
            THE BIRTHDAY FILM
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* User-Activated Ambient Score & SFX Toggle */}
          <button
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Mute cinematic audio' : 'Enable cinematic audio'}
            title={soundEnabled ? 'Sound On' : 'Enable Cinematic Audio'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] tracking-[0.22em] uppercase transition-all cursor-pointer ${
              soundEnabled
                ? 'border-[#D5AE70]/70 bg-[#741F39]/55 text-[#F2E9E0]'
                : 'border-white/15 bg-[#1B1016]/70 text-[#F2E9E0]/65 hover:border-[#D5AE70]/50 hover:text-[#F2E9E0]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#D5AE70]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound'}</span>
          </button>

          {/* Discreet Studio Personalization Drawer Trigger */}
          <button
            onClick={() => setStudioOpen(true)}
            aria-label="Customize film details"
            title="Customize Recipient, Photos & Messages"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-[#1B1016]/70 hover:border-[#D5AE70]/60 text-[#F2E9E0]/75 hover:text-[#D5AE70] text-[10px] tracking-[0.22em] uppercase transition-all cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        </div>
      </header>

      {/* Main Cinematic Stage (Smooth Fade Transition Between Scenes) */}
      <main
        key={`${currentScene}-${replayNonce}`}
        className={`relative z-10 w-full h-full transition-all duration-500 ease-out ${
          isTransitioning ? 'opacity-0 scale-[0.985]' : 'opacity-100 scale-100'
        }`}
      >
        {currentScene === 0 && (
          <OpeningScene config={config} onStart={() => goToScene(1)} />
        )}
        {currentScene === 1 && (
          <InvitationScene
            config={config}
            onNext={() => goToScene(2)}
            soundEngine={soundEngineRef.current}
          />
        )}
        {currentScene === 2 && (
          <MemoriesScene
            config={config}
            onNext={() => goToScene(3)}
            soundEngine={soundEngineRef.current}
          />
        )}
        {currentScene === 3 && (
          <GiftsScene
            config={config}
            onNext={() => goToScene(4)}
            soundEngine={soundEngineRef.current}
          />
        )}
        {currentScene === 4 && (
          <CakeScene
            config={config}
            onComplete={() => goToScene(5)}
            soundEngine={soundEngineRef.current}
          />
        )}
        {currentScene === 5 && (
          <FireworksScene
            config={config}
            onNext={() => goToScene(6)}
            soundEngine={soundEngineRef.current}
          />
        )}
        {currentScene === 6 && (
          <FinalMessageScene config={config} onNext={() => goToScene(7)} />
        )}
        {currentScene === 7 && (
          <CreditsScene config={config} onReplay={handleReplay} />
        )}
      </main>

      {/* Minimal Bottom Film Reel Progress & Scene Skip Controls */}
      <footer className="fixed bottom-3 sm:bottom-4 inset-x-4 sm:inset-x-7 z-40 flex items-center justify-between pointer-events-none">
        {/* Back Control */}
        <div className="pointer-events-auto w-20">
          {currentScene > 0 && (
            <button
              onClick={() => goToScene(currentScene - 1)}
              aria-label="Previous scene"
              className="inline-flex items-center gap-1 text-[10px] tracking-[0.24em] uppercase text-[#F2E9E0]/50 hover:text-[#D5AE70] py-1.5 px-2 rounded transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
          )}
        </div>

        {/* Scene Chapter Dots */}
        <nav
          aria-label="Film chapters"
          className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full bg-[#090809]/60 backdrop-blur-sm border border-white/10"
        >
          {SCENE_META.map((scene) => {
            const active = scene.id === currentScene;
            return (
              <button
                key={scene.id}
                onClick={() => goToScene(scene.id)}
                aria-label={`Jump to Scene ${scene.code}: ${scene.label}`}
                title={`Scene ${scene.code}: ${scene.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'w-6 bg-[#D5AE70] shadow-[0_0_10px_rgba(213,174,112,0.8)]'
                    : 'w-1.5 bg-[#F2E9E0]/25 hover:bg-[#D5AE70]/60'
                }`}
              />
            );
          })}
        </nav>

        {/* Skip / Next Control */}
        <div className="pointer-events-auto w-20 flex justify-end">
          {currentScene < SCENE_META.length - 1 && (
            <button
              onClick={() => goToScene(currentScene + 1)}
              aria-label="Skip to next scene"
              className="inline-flex items-center gap-1 text-[10px] tracking-[0.24em] uppercase text-[#F2E9E0]/50 hover:text-[#D5AE70] py-1.5 px-2 rounded transition-colors cursor-pointer"
            >
              <span>Skip</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </footer>

      {/* Director's Studio Personalization Drawer */}
      <StudioConfigDrawer
        isOpen={studioOpen}
        onClose={() => setStudioOpen(false)}
        config={config}
        setConfig={setConfig}
        onResetDefault={() => setConfig(DEFAULT_BIRTHDAY_CONFIG)}
      />
    </div>
  );
}