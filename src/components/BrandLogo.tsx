import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <img
        src={BRAND.logoUrl}
        alt={BRAND.persianName}
        className={`aspect-square rounded-lg object-contain shrink-0 ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        }`}
        referrerPolicy="no-referrer"
      />

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base lg:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {compact ? BRAND.shortName : BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-medium mt-1 whitespace-nowrap ${
              isLightText ? 'text-slate-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            مد، استایل و راحتی
          </span>
        )}
      </span>
    </span>
  );
}
