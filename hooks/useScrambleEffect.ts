'use client';

import { useEffect, useCallback } from 'react';

export const useScrambleEffect = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const handleScramble = useCallback((target: HTMLElement) => {
    let frame = 0;
    const frameCount = 30; // Total frames for the animation
    const originalText = target.dataset.value || target.innerText;

    // Clear any existing interval
    if (target.dataset.interval) {
      clearInterval(Number(target.dataset.interval));
    }

    const interval = setInterval(() => {
      frame++;

      const progress = frame / frameCount;
      const completeLength = Math.floor(progress * originalText.length);

      target.innerText = originalText
        .split('')
        .map((letter, index) => {
          // Keep original letters for completed portion
          if (index < completeLength) {
            return originalText[index];
          }

          // Only scramble the next few characters
          if (index < completeLength + 3) {
            return letters[Math.floor(Math.random() * 26)];
          }

          // Keep remaining characters unchanged
          return originalText[index];
        })
        .join('');

      // Stop the animation when complete
      if (frame >= frameCount) {
        clearInterval(interval);
        target.innerText = originalText;
      }
    }, 20); // Adjusted timing for smoother animation

    // Store interval ID for cleanup
    target.dataset.interval = interval.toString();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.scramble-effect');

    const handlers = new Map();

    elements.forEach((element) => {
      // Store original text
      if (!element.dataset.value) {
        element.dataset.value = element.innerText;
      }

      const mouseOverHandler = () => handleScramble(element);
      handlers.set(element, mouseOverHandler);

      element.addEventListener('mouseover', mouseOverHandler);
    });

    // Cleanup
    return () => {
      elements.forEach((element) => {
        const handler = handlers.get(element);
        if (handler) {
          element.removeEventListener('mouseover', handler);
        }
        // Clear any running intervals
        if (element.dataset.interval) {
          clearInterval(Number(element.dataset.interval));
        }
      });
    };
  }, [handleScramble]);
};
