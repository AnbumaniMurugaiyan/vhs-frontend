import { useEffect, useRef, useState } from 'react';

const useIdleTimer = (idleTime: number): boolean => {
  const [isIdle, setIsIdle] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const resetTimer = () => {
      setIsIdle(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setIsIdle(true), idleTime);
    };

    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };

    const events = ['mousemove', 'keydown', 'touchstart'];

    const clearTimersAndReset = () => {
      clearTimer();
      resetTimer();
    };

    events.forEach((event) => {
      window.addEventListener(event, clearTimersAndReset);
    });

    resetTimer();

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, clearTimersAndReset);
      });
      clearTimer();
    };
  }, [idleTime]);
  // it return if user is idle true otherwise false
  return isIdle;
};

export default useIdleTimer;
