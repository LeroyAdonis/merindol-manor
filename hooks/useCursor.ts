'use client';

import { useCursor as useCursorContext } from '@/components/providers/CursorProvider';

/**
 * useCursor - Hook for components to interact with custom cursor
 * 
 * Re-exports the context hook for convenience and better DX
 * Components can import from either location
 * 
 * @example
 * import { useCursor } from '@/hooks/useCursor';
 * 
 * function MyComponent() {
 *   const { setCursorVariant, setCursorText } = useCursor();
 *   
 *   return (
 *     <div
 *       onMouseEnter={() => {
 *         setCursorVariant('hover');
 *         setCursorText('Click me');
 *       }}
 *       onMouseLeave={() => setCursorVariant('default')}
 *     >
 *       Interactive element
 *     </div>
 *   );
 * }
 */
export function useCursor() {
  return useCursorContext();
}
