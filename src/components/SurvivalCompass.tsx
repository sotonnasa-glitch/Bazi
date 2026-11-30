import type { CompassSnapshot } from '../game/compass';
import { toPersianDigits } from '../game/utils';

interface SurvivalCompassProps {
  compass: CompassSnapshot;
  onCyclePin: () => void;
}

export function SurvivalCompass({ compass, onCyclePin }: SurvivalCompassProps) {
  const target = compass.activeTarget;

  return (
    <button
      type="button"
      onClick={onCyclePin}
      data-testid="survival-compass"
      title={`قطب‌نما (${compass.pinMode === 'auto' ? 'خودکار' : 'سنجاق‌شده'}): برای تغییر هدف کلیک کنید`}
      aria-label={`قطب‌نما ${compass.cardinalFa}، ${target.labelFa} ${toPersianDigits(target.distanceM)} متر`}
      className="pointer-events-auto group flex flex-col items-center gap-1 transition-transform active:scale-95 cursor-pointer select-none"
    >
      {/* Minimal Circular Compass Dial */}
      <div className="relative w-12 h-12 sm:w-[50px] sm:h-[50px] rounded-full bg-[#0b1f30]/88 border border-white/25 shadow-[0_4px_12px_rgba(4,14,28,0.34)] flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>

        {/* English Cardinal Letters */}
        <span className="absolute top-[2px] left-1/2 -translate-x-1/2 text-[7.5px] font-black text-[#ff7b6b] leading-none">
          N
        </span>
        <span className="absolute bottom-[2px] left-1/2 -translate-x-1/2 text-[7px] font-bold text-white/65 leading-none">
          S
        </span>
        <span className="absolute right-[3px] top-1/2 -translate-y-1/2 text-[7px] font-bold text-white/65 leading-none">
          E
        </span>
        <span className="absolute left-[3px] top-1/2 -translate-y-1/2 text-[7px] font-bold text-white/65 leading-none">
          W
        </span>

        {/* Destination Rim Pointer */}
        <div
          className="absolute inset-0 transition-transform duration-150"
          style={{ transform: `rotate(${target.bearingDeg}deg)` }}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <path d="M32 6.5 L35.5 14.5 L28.5 14.5 Z" fill={target.colorHex} />
          </svg>
        </div>

        {/* Minimal Heading Needle */}
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{ transform: `rotate(${compass.headingDeg}deg)` }}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <path d="M32 18 L34.8 32 L29.2 32 Z" fill="#f8fafc" />
            <path d="M32 45 L34.2 32 L29.8 32 Z" fill="#64748b" />
          </svg>
        </div>

        {/* Center Pivot Dot */}
        <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
      </div>

      {/* Minimal Persian Direction & Target Pill */}
      <div
        dir="rtl"
        className="px-2 py-0.5 rounded-full bg-[#0b1f30]/88 border border-white/20 shadow-sm flex items-center gap-1 text-[9.5px] font-bold text-white/95 whitespace-nowrap tabular-nums"
      >
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: target.colorHex }}
          aria-hidden="true"
        />
        <span className="text-white/75">{compass.cardinalFa}</span>
        <span className="text-white/35">·</span>
        <span data-testid="compass-target-label" style={{ color: target.colorHex }}>
          {target.labelFa}
        </span>
        <span className="text-white/80">{toPersianDigits(target.distanceM)}م</span>
      </div>
    </button>
  );
}
