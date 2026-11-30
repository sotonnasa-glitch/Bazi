import type { CompassSnapshot } from '../game/compass';
import { toPersianDigits } from '../game/utils';

interface SurvivalCompassProps {
  compass: CompassSnapshot;
  onCyclePin: () => void;
}

export function SurvivalCompass({ compass, onCyclePin }: SurvivalCompassProps) {
  const target = compass.activeTarget;
  const threat = compass.threat;

  return (
    <button
      type="button"
      onClick={onCyclePin}
      data-testid="survival-compass"
      title="تغییر مقصد قطب‌نما (کلیک کنید)"
      aria-label={`قطب‌نما: جهت ${compass.cardinalFa}، مسیر ${target.labelFa} در فاصله ${toPersianDigits(target.distanceM)} متر`}
      className="pointer-events-auto group flex items-center gap-1.5 rounded-2xl bg-[#0b2033]/82 hover:bg-[#0f2940]/92 border border-[#f5c45e]/55 px-1.5 py-1 shadow-[0_6px_16px_rgba(4,14,28,0.42)] transition-transform active:scale-95 cursor-pointer"
    >
      {/* Brass Nautical Dial */}
      <div className="relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full p-[2.5px] bg-gradient-to-b from-[#fce08b] via-[#d99b32] to-[#7c4a0d] shadow-inner shrink-0">
        <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#13314a] to-[#081726] border border-[#fde68a]/35 overflow-hidden flex items-center justify-center">
          {/* Subtle Degree Ticks */}
          <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <circle cx="32" cy="32" r="27.5" fill="none" stroke="rgba(253,230,138,0.18)" strokeWidth="1" />
            <circle cx="32" cy="32" r="19" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="0.8" strokeDasharray="2 3" />
            <path d="M32 3V8 M32 56V61 M3 32H8 M56 32H61" stroke="rgba(253,230,138,0.45)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M12 12L15 15 M52 12L49 15 M12 52L15 49 M52 52L49 49" stroke="rgba(253,230,138,0.28)" strokeWidth="1" strokeLinecap="round" />
          </svg>

          {/* Cardinal Markers */}
          <span className="absolute top-[1.5px] left-1/2 -translate-x-1/2 text-[7.5px] font-black text-[#ff7666] leading-none">
            ش
          </span>
          <span className="absolute bottom-[1.5px] left-1/2 -translate-x-1/2 text-[7px] font-extrabold text-[#cbd5e1] leading-none">
            ج
          </span>
          <span className="absolute right-[2.5px] top-1/2 -translate-y-1/2 text-[7px] font-extrabold text-[#cbd5e1] leading-none">
            ق
          </span>
          <span className="absolute left-[2.5px] top-1/2 -translate-y-1/2 text-[7px] font-extrabold text-[#cbd5e1] leading-none">
            غ
          </span>

          {/* Threat Danger Rim Pip (Stalker / Predator) */}
          {threat && (
            <div
              className="absolute inset-0 transition-transform duration-150"
              style={{ transform: `rotate(${threat.bearingDeg}deg)` }}
            >
              <span
                className={`absolute top-[2px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                  threat.isStalker
                    ? 'bg-[#ff2e43] ring-2 ring-[#ff99a4]/80 animate-ping'
                    : 'bg-[#fb7185] ring-1 ring-white/70'
                }`}
              />
              <span className="absolute top-[2px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#ff2e43] border border-white" />
            </div>
          )}

          {/* Target Destination Beacon Pointer */}
          <div
            className="absolute inset-0 transition-transform duration-150"
            style={{ transform: `rotate(${target.bearingDeg}deg)` }}
          >
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <path
                d="M32 6 L36.5 18 L32 15.5 L27.5 18 Z"
                fill={target.colorHex}
                stroke="#ffffff"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Player Heading Compass Needle */}
          <div
            className="absolute inset-0 transition-transform duration-100"
            style={{ transform: `rotate(${compass.headingDeg}deg)` }}
          >
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <path d="M32 16 L35.2 32 L32 30.2 L28.8 32 Z" fill="#ffcf5c" />
              <path d="M32 45 L34.4 32 L32 33.4 L29.6 32 Z" fill="#64748b" />
            </svg>
          </div>

          {/* Center Brass Pivot Pin */}
          <span className="relative z-10 w-2 h-2 rounded-full bg-gradient-to-b from-[#fff3b0] to-[#d99b32] border border-[#5a3208] shadow-sm" />
        </div>
      </div>

      {/* Target Readout & Heading */}
      <div className="flex flex-col items-start pl-1 text-right leading-tight min-w-[78px] max-w-[116px]">
        <div className="flex items-center gap-1 w-full justify-between">
          <span className="text-[9px] font-black text-[#fde68a]">
            {compass.cardinalFa}
          </span>
          <span className="text-[8.5px] font-bold text-[#94a3b8] tabular-nums">
            {compass.pinMode === 'auto' ? 'خودکار' : 'قفل'}
          </span>
        </div>

        <span
          className="text-[10px] font-extrabold text-[#f8fafc] truncate max-w-full mt-0.5"
          style={{ color: target.colorHex }}
          data-testid="compass-target-label"
        >
          {target.labelFa}
        </span>

        <div className="flex items-center gap-1 mt-0.5 text-[9px] font-bold text-[#cbd5e1] tabular-nums">
          <span>{toPersianDigits(target.distanceM)} متر</span>
          {threat && (
            <span
              className="px-1 rounded bg-[#991b1b]/90 text-[#fecaca] text-[8px] font-black"
              data-testid="compass-threat-badge"
            >
              خطر {toPersianDigits(threat.distanceM)}م
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
