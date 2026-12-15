import { useEffect } from 'react';

interface UseQuizKeyboardOptions {
  optionCount: number;
  isAnswered: boolean;
  onSelect: (index: number) => void;
  onNext: () => void;
}

/**
 * Raccourcis clavier pour enchaîner les QCM rapidement :
 * - Touches 1–4 ou A–D : choisir une réponse
 * - Entrée, Espace ou Flèche droite : passer à la question suivante
 */
export function useQuizKeyboard({
  optionCount,
  isAnswered,
  onSelect,
  onNext,
}: UseQuizKeyboardOptions) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!isAnswered) {
        const key = e.key.toLowerCase();
        const numIdx = ['1', '2', '3', '4'].indexOf(key);
        if (numIdx !== -1 && numIdx < optionCount) {
          e.preventDefault();
          onSelect(numIdx);
          return;
        }
        const letterIdx = ['a', 'b', 'c', 'd'].indexOf(key);
        if (letterIdx !== -1 && letterIdx < optionCount) {
          e.preventDefault();
          onSelect(letterIdx);
          return;
        }
      } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [optionCount, isAnswered, onSelect, onNext]);
}
