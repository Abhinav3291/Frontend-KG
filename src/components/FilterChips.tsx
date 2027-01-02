import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface FilterChipsProps {
  items: string[];
  selected: string;
  onSelect: (item: string) => void;
  fadeColorClass?: string;
}

export function FilterChips({
  items,
  selected,
  onSelect,
  fadeColorClass = 'from-white',
}: FilterChipsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const handleChipClick = (item: string, btn: HTMLButtonElement) => {
    onSelect(item);
    const container = scrollerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const pad = window.innerWidth >= 768 ? 48 : 16;

    if (btnRect.left < containerRect.left + pad) {
      const delta = btnRect.left - (containerRect.left + pad);
      container.scrollTo({ left: container.scrollLeft + delta, behavior: 'smooth' });
    } else if (btnRect.right > containerRect.right - pad) {
      const delta = btnRect.right - (containerRect.right - pad);
      container.scrollTo({ left: container.scrollLeft + delta, behavior: 'smooth' });
    }
  };

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  return (
    <div className="relative flex items-center">
      {/* Left fade + desktop arrow */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 items-center bg-gradient-to-r ${fadeColorClass} to-transparent md:flex`}
      >
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll filters left"
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-brand/20 bg-white text-brand shadow-sm transition-colors hover:bg-soft"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Horizontal single-row scroller */}
      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label="Filter options"
        className="flex w-full flex-nowrap items-center gap-2 overflow-x-auto scroll-px-4 px-4 py-1 [scrollbar-width:none] [-ms-overflow-style:none] md:scroll-px-12 md:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const active = item === selected;
          return (
            <button
              key={item}
              type="button"
              onClick={(e) => handleChipClick(item, e.currentTarget)}
              className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                active
                  ? 'bg-brand text-white shadow-sm'
                  : 'border border-brand/15 bg-white text-ink hover:border-brand hover:text-brand'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Right fade + desktop arrow */}
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 items-center justify-end bg-gradient-to-l ${fadeColorClass} to-transparent md:flex`}
      >
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll filters right"
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-brand/20 bg-white text-brand shadow-sm transition-colors hover:bg-soft"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
