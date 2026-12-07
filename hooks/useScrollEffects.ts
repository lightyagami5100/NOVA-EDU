import { useCallback, useEffect, useRef, useState } from 'react';

export interface WorkspaceScrollState {
  scrollTop: number;
  scrollProgress: number;
  isScrolled: boolean;
  scrollDirection: 'up' | 'down';
  showBackToTop: boolean;
}

const SCROLL_EVENT = 'nova-workspace-scroll';

export function emitWorkspaceScroll(detail: WorkspaceScrollState) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<WorkspaceScrollState>(SCROLL_EVENT, { detail }));
  }
}

export function useWorkspaceScrollListener(): WorkspaceScrollState {
  const [scrollState, setScrollState] = useState<WorkspaceScrollState>({
    scrollTop: 0,
    scrollProgress: 0,
    isScrolled: false,
    scrollDirection: 'up',
    showBackToTop: false,
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<WorkspaceScrollState>;
      if (custom.detail) {
        setScrollState(custom.detail);
      }
    };
    window.addEventListener(SCROLL_EVENT, handler);
    return () => window.removeEventListener(SCROLL_EVENT, handler);
  }, []);

  return scrollState;
}

export function useScrollContainer<T extends HTMLElement = HTMLDivElement>(
  externalRef?: React.RefObject<T | null>
) {
  const internalRef = useRef<T | null>(null);
  const containerRef = externalRef ?? internalRef;
  const lastScrollTopRef = useRef(0);

  const [state, setState] = useState<WorkspaceScrollState>({
    scrollTop: 0,
    scrollProgress: 0,
    isScrolled: false,
    scrollDirection: 'up',
    showBackToTop: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Reset navbar scroll indicator when mounting a workspace
    const initialState: WorkspaceScrollState = {
      scrollTop: el.scrollTop,
      scrollProgress: 0,
      isScrolled: el.scrollTop > 20,
      scrollDirection: 'up',
      showBackToTop: el.scrollTop > 420,
    };
    setState(initialState);
    emitWorkspaceScroll(initialState);

    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const current = containerRef.current;
        if (!current) return;

        const top = current.scrollTop;
        const maxScroll = Math.max(1, current.scrollHeight - current.clientHeight);
        const progress = Math.min(100, Math.max(0, (top / maxScroll) * 100));
        const diff = top - lastScrollTopRef.current;

        let direction: 'up' | 'down' = state.scrollDirection;
        if (top <= 16) {
          direction = 'up';
        } else if (diff > 6) {
          direction = 'down';
        } else if (diff < -6) {
          direction = 'up';
        }

        lastScrollTopRef.current = top;

        const nextState: WorkspaceScrollState = {
          scrollTop: top,
          scrollProgress: current.scrollHeight > current.clientHeight + 40 ? progress : 0,
          isScrolled: top > 20,
          scrollDirection: direction,
          showBackToTop: top > 420,
        };

        setState(nextState);
        emitWorkspaceScroll(nextState);
      });
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  const scrollToTop = useCallback(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [containerRef]);

  return {
    containerRef,
    ...state,
    scrollToTop,
  };
}

