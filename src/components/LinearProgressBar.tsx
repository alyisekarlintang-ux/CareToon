import { Check, RotateCcw } from 'lucide-react';

interface LinearProgressBarProps {
  label: string;
  completed: number;
  total: number;
  percent: number;
  isComplete: boolean;
  completedText: string;
  countText: string;
  onReset?: () => void;
  resetLabel?: string;
  compact?: boolean;
}

export function LinearProgressBar({
  label,
  completed,
  total,
  percent,
  isComplete,
  completedText,
  countText,
  onReset,
  resetLabel,
  compact = false,
}: LinearProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span
          className={`font-bold ${
            compact ? 'text-xs' : 'text-xs sm:text-sm'
          } ${isComplete ? 'text-[#14533D]' : 'text-[#2F5FB3]'} inline-flex items-center gap-1.5`}
        >
          {isComplete && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          <span>{isComplete ? completedText : label}</span>
        </span>

        <div className="flex items-center gap-2.5">
          <span
            className={`font-mono font-bold tabular-nums ${
              compact ? 'text-xs' : 'text-xs sm:text-sm'
            } ${isComplete ? 'text-[#14533D]' : 'text-[#1F3A70]'}`}
          >
            {countText} · {percent}%
          </span>

          {!compact && completed > 0 && onReset && (
            <button
              type="button"
              onClick={onReset}
              aria-label={resetLabel}
              title={resetLabel}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A628D] hover:text-[#1F3A70] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Straight linear progress bar */}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        className={`w-full ${compact ? 'h-1.5' : 'h-2'} bg-[#DCEBFA] overflow-hidden`}
      >
        <div
          className={`h-full transition-all duration-300 ease-out ${
            isComplete ? 'bg-[#1B6E54]' : 'bg-[#2F5FB3]'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
