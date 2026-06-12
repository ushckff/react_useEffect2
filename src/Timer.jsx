import { useState, useEffect, useRef } from "React";

const Timer = () => {
  const [secs, setSecs] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecs((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [isActive]);

  function onStart() {
    setIsActive(true);
  }
  function onStop() {
    setIsActive(false);
  }
  return (
    <div>
      <h3>Timer - {secs}</h3>
      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
};

export default Timer;
