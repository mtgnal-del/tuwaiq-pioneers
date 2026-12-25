import { useState } from 'react';
import { Download, Share2, X } from 'lucide-react';
import type { Language } from '../data/curriculum';
import { UI_COPY } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: Language;
}

export function PWAInstallButton({ language }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const copy = UI_COPY[language];

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#006C35] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#00562A] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{copy.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3 py-2 text-xs font-semibold text-[#006C35] dark:text-[#66D19A] transition-colors duration-150 hover:bg-[#EDF2EF] dark:hover:bg-[#182C22] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.installApp}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-heading"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="ios-install-heading"
                  className="text-base font-bold text-[#112219] dark:text-[#EDF4F0]"
                >
                  {copy.iosInstallTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={copy.close}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5F7368] dark:text-[#8FA699] hover:bg-[#EDF2EF] dark:hover:bg-[#182C22] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#43574C] dark:text-[#B7C9BF]">
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums font-bold text-[#006C35] dark:text-[#DFBE72]">1.</span>
                  <span>
                    {copy.iosInstallStep1}{' '}
                    <Share2 className="inline h-3.5 w-3.5 text-[#006C35] dark:text-[#66D19A]" aria-hidden="true" />
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums font-bold text-[#006C35] dark:text-[#DFBE72]">2.</span>
                  <span>{copy.iosInstallStep2}</span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-xl bg-[#006C35] text-sm font-semibold text-white transition-colors hover:bg-[#00562A] cursor-pointer"
              >
                {copy.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
