import { WifiOff } from 'lucide-react';
import type { Language } from '../data/curriculum';
import { UI_COPY } from '../data/translations';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineBannerProps {
  language: Language;
}

export function OfflineBanner({ language }: OfflineBannerProps) {
  const isOnline = useOnlineStatus();
  const copy = UI_COPY[language];

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="border-b border-[#C5A059]/40 bg-[#FDF8EC] dark:bg-[#231D0E] px-4 py-2 text-center text-xs font-medium text-[#705419] dark:text-[#DFBE72]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{copy.offlineNotice}</span>
      </div>
    </div>
  );
}
