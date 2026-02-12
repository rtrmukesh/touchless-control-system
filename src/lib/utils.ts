import { MutableRefObject, RefCallback } from 'react';

/**
 * Merges multiple refs into one.
 * Useful when you need to expose a ref to a parent (forwardRef) 
 * but also use it internally.
 */
export function mergeRefs<T = any>(
  refs: Array<MutableRefObject<T> | RefCallback<T> | null | undefined>
): RefCallback<T> {
  return (value) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(value);
      } else if (ref != null) {
        (ref as MutableRefObject<T | null>).current = value;
      }
    });
  };
}
