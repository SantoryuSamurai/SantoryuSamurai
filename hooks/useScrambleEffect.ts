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

    elements.forEach((element) => {
      // Store original text if not already stored
      if (!element.dataset.value) {
        element.dataset.value = element.innerText;
      }

      // If this is the specific text "I build things for the web.", trigger scramble immediately on page load
      if (element.innerText === 'I build things for the web.') {
        handleScramble(element);
      }

      // Trigger scramble effect on hover for all elements
      const mouseOverHandler = () => handleScramble(element);
      element.addEventListener('mouseover', mouseOverHandler);

      // Cleanup
      return () => {
        element.removeEventListener('mouseover', mouseOverHandler);
        if (element.dataset.interval) {
          clearInterval(Number(element.dataset.interval));
        }
      };
    });
  }, [handleScramble]);
};
