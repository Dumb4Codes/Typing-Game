import { useState, useRef, useCallback, useEffect } from "react";

export default function useCountdownTimer(seconds: number) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const intervalRef = useRef<number | null>(null);

  const startCountdown = useCallback(() => {
    console.log("Starting countdown...");

    intervalRef.current = setInterval(() => {
      setTimeLeft((timeLeft) => timeLeft - 1);
    }, 1000);
  }, [setTimeLeft]);

  //   "useCallback memoizes startCountdown and only gives a new version
  //  if any value in the dependency array changes — but since setTimeLeft
  //  never changes, startCountdown will stay the same across renders."

  //   const startCountdown = useCallback(() => {
  //     // some code...
  //   }, []); // ✅ empty array is fine

  const resetCountdown = useCallback(() => {
    console.log("resetting countdown...");
 
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setTimeLeft(seconds);
  }, [seconds]);
    
    // when the countdown reaches 0, clear the countdown interval
    useEffect(() => {
        if (!timeLeft && intervalRef.current) {
            console.log("clearing timer...");
            clearInterval(intervalRef.current);
        }
    }, [timeLeft, intervalRef]);

  return { timeLeft, startCountdown, resetCountdown };
}
