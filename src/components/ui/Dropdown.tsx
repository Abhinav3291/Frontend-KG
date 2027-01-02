import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

interface BaseProps {
  id?: string;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  ariaLabel?: string;
}

interface SelectProps extends BaseProps {
  value: string;
  onChange: (value: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
  searchable?: boolean;
}

interface PanelPosition {
  left: number;
  width: number;
  maxHeight: number;
  top?: number;
  bottom?: number;
}

function useDropdownPosition(
  open: boolean,
  triggerRef: React.RefObject<HTMLElement | null>
) {
  const [pos, setPos] = useState<PanelPosition>({
    left: 0,
    width: 280,
    maxHeight: 220,
    top: 0,
  });

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const header = document.querySelector('header');
    const navbarHeight = header ? header.getBoundingClientRect().height : 76;

    const safeTop = navbarHeight + 8;
    const safeBottom = window.innerHeight - 12;
    const spaceBelow = safeBottom - (rect.bottom + 6);
    const spaceAbove = rect.top - 6 - safeTop;

    const width = Math.min(rect.width, window.innerWidth - 16);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

    const openUpward = spaceBelow < 200 && spaceAbove > spaceBelow;

    if (openUpward) {
      setPos({
        left,
        width,
        maxHeight: Math.max(80, Math.min(220, spaceAbove)),
        bottom: window.innerHeight - (rect.top - 6),
      });
    } else {
      setPos({
        left,
        width,
        maxHeight: Math.max(80, Math.min(220, spaceBelow)),
        top: rect.bottom + 6,
      });
    }
  }, [triggerRef]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();

    const header = document.querySelector('header');
    window.addEventListener('resize', updatePosition);
    header?.addEventListener('transitionend', updatePosition);

    return () => {
      window.removeEventListener('resize', updatePosition);
      header?.removeEventListener('transitionend', updatePosition);
    };
  }, [open, updatePosition]);

  return pos;
}

function useOutsideScrollClose(
  open: boolean,
  panelRef: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!open) return;

    const handleOutsideGesture = (e: Event) => {
      const target = e.target as Node | null;
      if (panelRef.current && target && panelRef.current.contains(target)) {
        return;
      }
      if (
        panelRef.current &&
        document.activeElement instanceof HTMLElement &&
        panelRef.current.contains(document.activeElement)
      ) {
        document.activeElement.blur();
      }
      document.body.dispatchEvent(
        new PointerEvent('pointerdown', { bubbles: true, cancelable: true })
      );
      document.body.dispatchEvent(
        new MouseEvent('mousedown', { bubbles: true, cancelable: true })
      );
    };

    window.addEventListener('wheel', handleOutsideGesture, { passive: true, capture: true });
    window.addEventListener('touchmove', handleOutsideGesture, { passive: true, capture: true });
    window.addEventListener('scroll', handleOutsideGesture, { passive: true, capture: true });

    return () => {
      window.removeEventListener('wheel', handleOutsideGesture, { capture: true });
      window.removeEventListener('touchmove', handleOutsideGesture, { capture: true });
      window.removeEventListener('scroll', handleOutsideGesture, { capture: true });
    };
  }, [open, panelRef]);
}

function useScrollSelectedIntoList(
  open: boolean,
  listRef: React.RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      const container = listRef.current;
      if (!container) return;
      const selectedEl = container.querySelector('[aria-selected="true"]') as HTMLElement | null;
      if (!selectedEl) return;

      const cTop = container.scrollTop;
      const cBottom = cTop + container.clientHeight;
      const elTop = selectedEl.offsetTop;
      const elBottom = elTop + selectedEl.offsetHeight;

      if (elTop < cTop) {
        container.scrollTop = elTop - 6;
      } else if (elBottom > cBottom) {
        container.scrollTop = elBottom - container.clientHeight + 6;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [open, listRef]);
}

function DropdownPanel({
  open,
  triggerRef,
  listRef,
  headerSlot,
  children,
}: {
  open: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  listRef: React.RefObject<HTMLDivElement | null>;
  headerSlot?: React.ReactNode;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pos = useDropdownPosition(open, triggerRef);
  useOutsideScrollClose(open, panelRef);
  useScrollSelectedIntoList(open, listRef);

  return (
    <ListboxOptions
      ref={panelRef}
      portal
      modal={false}
      style={{
        position: 'fixed',
        left: `${pos.left}px`,
        width: `${pos.width}px`,
        maxHeight: `${pos.maxHeight}px`,
        ...(pos.top !== undefined ? { top: `${pos.top}px` } : {}),
        ...(pos.bottom !== undefined ? { bottom: `${pos.bottom}px` } : {}),
      }}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      className="z-50 flex flex-col overflow-hidden rounded-[16px] border border-brand/20 bg-white shadow-[0_12px_32px_rgba(11,13,18,0.12)] focus:outline-none"
    >
      {headerSlot}
      <div
        ref={listRef}
        className="kg-dropdown-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5"
      >
        {children}
      </div>
    </ListboxOptions>
  );
}

export function Select({
  id,
  value,
  onChange,
  options,
  groups,
  placeholder = 'Select an option',
  disabled = false,
  hasError = false,
  searchable = false,
  ariaLabel,
}: SelectProps) {
  const [query, setQuery] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allOptions = useMemo(() => {
    if (options) return options;
    if (groups) return groups.flatMap((g) => g.options);
    return [];
  }, [options, groups]);

  const selectedOption = allOptions.find((o) => o.value === value);

  const filteredGroups = useMemo(() => {
    if (!groups) return null;
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        options: g.options.filter((o) => o.label.toLowerCase().includes(q)),
      }))
      .filter((g) => g.options.length > 0);
  }, [groups, query]);

  const filteredOptions = useMemo(() => {
    if (!options) return [];
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const triggerBorder = disabled
    ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500'
    : hasError
    ? 'border-rose-400 bg-rose-50/40 text-ink focus:border-rose-500'
    : 'border-slate-200 bg-soft/40 text-ink hover:border-brand/50 focus:border-brand focus:bg-white';

  const searchBox = searchable ? (
    <div className="flex-shrink-0 border-b border-slate-100 bg-white p-1.5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === ' ') e.stopPropagation();
          }}
          placeholder="Search..."
          aria-label="Search options"
          className="h-10 w-full rounded-[10px] border border-slate-200 bg-soft/40 pl-9 pr-3 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none"
        />
      </div>
    </div>
  ) : undefined;

  return (
    <Listbox
      value={value}
      onChange={(val) => {
        onChange(val);
        setQuery('');
      }}
      disabled={disabled}
    >
      {({ open }) => (
        <div className="relative mt-1.5">
          <ListboxButton
            ref={triggerRef}
            id={id}
            aria-label={ariaLabel}
            className={`flex min-h-[52px] w-full items-center justify-between gap-2 rounded-[14px] border px-4 py-2.5 text-left text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand/25 ${triggerBorder}`}
          >
            <span className={selectedOption ? 'truncate text-ink' : 'truncate text-slate-400'}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 text-slate-500 transition-transform duration-200 ${
                open ? 'rotate-180 text-brand' : ''
              }`}
            />
          </ListboxButton>

          <DropdownPanel
            open={open}
            triggerRef={triggerRef}
            listRef={listRef}
            headerSlot={searchBox}
          >
            {filteredGroups ? (
              filteredGroups.length > 0 ? (
                filteredGroups.map((group) => (
                  <div key={group.label} className="mb-1 last:mb-0">
                    <div className="flex h-[28px] items-center px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {group.label}
                    </div>
                    {group.options.map((opt) => (
                      <ListboxOption
                        key={opt.value}
                        value={opt.value}
                        className="group flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3 py-1.5 text-[14px] text-ink transition-colors data-[focus]:bg-[#f3f6ff] data-[selected]:bg-[#f3f6ff] data-[selected]:font-bold data-[selected]:text-brand"
                      >
                        <span>{opt.label}</span>
                        <Check className="h-4 w-4 flex-shrink-0 text-brand opacity-0 group-data-[selected]:opacity-100" />
                      </ListboxOption>
                    ))}
                  </div>
                ))
              ) : (
                <div className="px-3 py-3 text-center text-[14px] text-slate-500">
                  No matching options
                </div>
              )
            ) : filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <ListboxOption
                  key={opt.value}
                  value={opt.value}
                  className="group flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3 py-1.5 text-[14px] text-ink transition-colors data-[focus]:bg-[#f3f6ff] data-[selected]:bg-[#f3f6ff] data-[selected]:font-bold data-[selected]:text-brand"
                >
                  <span>{opt.label}</span>
                  <Check className="h-4 w-4 flex-shrink-0 text-brand opacity-0 group-data-[selected]:opacity-100" />
                </ListboxOption>
              ))
            ) : (
              <div className="px-3 py-3 text-center text-[14px] text-slate-500">
                No matching options
              </div>
            )}
          </DropdownPanel>
        </div>
      )}
    </Listbox>
  );
}

interface MultiSelectProps extends BaseProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: SelectOption[];
}

export function MultiSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select options',
  disabled = false,
  hasError = false,
  ariaLabel,
}: MultiSelectProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const removeItem = (e: React.MouseEvent, item: string) => {
    e.preventDefault();
    e.stopPropagation();
    onChange(value.filter((v) => v !== item));
  };

  const triggerBorder = disabled
    ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500'
    : hasError
    ? 'border-rose-400 bg-rose-50/40 text-ink focus:border-rose-500'
    : 'border-slate-200 bg-soft/40 text-ink hover:border-brand/50 focus:border-brand focus:bg-white';

  return (
    <Listbox value={value} onChange={onChange} multiple disabled={disabled}>
      {({ open }) => (
        <div className="relative mt-1.5">
          <ListboxButton
            ref={triggerRef}
            id={id}
            aria-label={ariaLabel}
            className={`flex min-h-[52px] w-full items-center justify-between gap-2 rounded-[14px] border px-3.5 py-2 text-left text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand/25 ${triggerBorder}`}
          >
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
              {value.length > 0 ? (
                value.map((val) => {
                  const label = options.find((o) => o.value === val)?.label ?? val;
                  return (
                    <span
                      key={val}
                      className="inline-flex max-w-full items-center gap-1 rounded-full bg-soft px-2.5 py-1 text-xs font-bold text-brand"
                    >
                      <span className="truncate">{label}</span>
                      <span
                        role="button"
                        tabIndex={-1}
                        aria-label={`Remove ${label}`}
                        onClick={(e) => removeItem(e, val)}
                        className="rounded-full p-0.5 hover:bg-brand/15"
                      >
                        <X className="h-3 w-3" />
                      </span>
                    </span>
                  );
                })
              ) : (
                <span className="px-0.5 text-slate-400">{placeholder}</span>
              )}
            </div>
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 text-slate-500 transition-transform duration-200 ${
                open ? 'rotate-180 text-brand' : ''
              }`}
            />
          </ListboxButton>

          <DropdownPanel open={open} triggerRef={triggerRef} listRef={listRef}>
            {options.map((opt) => (
              <ListboxOption
                key={opt.value}
                value={opt.value}
                className="group flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3 py-1.5 text-[14px] text-ink transition-colors data-[focus]:bg-[#f3f6ff] data-[selected]:bg-[#f3f6ff] data-[selected]:font-bold data-[selected]:text-brand"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border border-slate-300 bg-white group-data-[selected]:border-brand group-data-[selected]:bg-brand">
                    <Check className="h-3 w-3 text-white opacity-0 group-data-[selected]:opacity-100" />
                  </span>
                  <span>{opt.label}</span>
                </div>
                <Check className="h-4 w-4 flex-shrink-0 text-brand opacity-0 group-data-[selected]:opacity-100" />
              </ListboxOption>
            ))}
          </DropdownPanel>
        </div>
      )}
    </Listbox>
  );
}
