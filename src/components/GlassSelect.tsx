import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface GlassSelectOption {
  value: string;
  label: string;
}

interface GlassSelectProps {
  id: string;
  labelId?: string;
  value: string;
  options: GlassSelectOption[];
  onChange: (value: string) => void;
}

export function GlassSelect({ id, labelId, value, options, onChange }: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-zinc-950 bg-white/60 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 transition-all flex items-center justify-between gap-2 text-left cursor-pointer focus:outline-none ${
          open
            ? 'bg-white/85 border-[#01875F]/50 ring-4 ring-[#01875F]/12'
            : 'border-zinc-900/10'
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#01875F]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 right-0 z-30 mt-2 rounded-xl bg-white/75 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.08] shadow-[0_20px_50px_-12px_rgba(9,9,11,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] p-1.5 max-h-64 overflow-auto"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#01875F]/12 text-[#016E4D] font-semibold'
                    : 'text-zinc-800 hover:bg-zinc-900/[0.05]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 text-[#01875F] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
