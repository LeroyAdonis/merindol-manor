'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type CursorVariant = 'default' | 'hover' | 'click' | 'drag' | 'view' | 'hidden';

interface CursorContextValue {
  variant: CursorVariant;
  text: string;
  setCursorVariant: (variant: CursorVariant) => void;
  setCursorText: (text: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue | undefined>(undefined);

/**
 * CursorProvider - Global state management for custom cursor
 * 
 * Provides cursor variant and text state to all components
 * Allows any component to change cursor appearance/behavior
 * 
 * @example
 * // In layout.tsx
 * <CursorProvider>
 *   <App />
 * </CursorProvider>
 * 
 * // In component
 * const { setCursorVariant, setCursorText } = useCursor();
 * <div onMouseEnter={() => setCursorVariant('hover')}>Hover me</div>
 */
export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [text, setText] = useState<string>('');

  const setCursorVariant = useCallback((newVariant: CursorVariant) => {
    setVariant(newVariant);
  }, []);

  const setCursorText = useCallback((newText: string) => {
    setText(newText);
  }, []);

  const resetCursor = useCallback(() => {
    setVariant('default');
    setText('');
  }, []);

  const value: CursorContextValue = {
    variant,
    text,
    setCursorVariant,
    setCursorText,
    resetCursor,
  };

  return (
    <CursorContext.Provider value={value}>
      {children}
    </CursorContext.Provider>
  );
}

/**
 * useCursor - Hook to access cursor context
 * 
 * @throws Error if used outside CursorProvider
 * @returns Cursor state and control functions
 */
export function useCursor() {
  const context = useContext(CursorContext);
  
  if (context === undefined) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  
  return context;
}
