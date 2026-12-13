'use client';

import { useEffect, useRef, useState } from 'react';

type ObserverCallback = (entry: IntersectionObserverEntry) => void;

const observerCallbacks = new WeakMap<Element, ObserverCallback>();
const sharedObservers = new Map<string, IntersectionObserver>();

function getSharedObserver(rootMargin: string, threshold: number): IntersectionObserver {
  const key = `${rootMargin}|${threshold}`;
  let obs = sharedObservers.get(key);
  if (!obs) {
    obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = observerCallbacks.get(entry.target);
          if (cb) cb(entry);
        }
      },
      { rootMargin, threshold }
    );
    sharedObservers.set(key, obs);
  }
  return obs;
}

interface UseInViewOptions {
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
) {
  const { rootMargin = '0px', threshold = 0.1, once = false } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const obs = getSharedObserver(rootMargin, threshold);
    observerCallbacks.set(el, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) {
          obs.unobserve(el);
          observerCallbacks.delete(el);
        }
      } else if (!once) {
        setInView(false);
      }
    });
    obs.observe(el);

    return () => {
      obs.unobserve(el);
      observerCallbacks.delete(el);
    };
  }, [rootMargin, threshold, once]);

  return { ref, inView };
}
