
import React, { useState, useRef } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState([]);
  const timer = useRef(null);

  function start() {
    if (timer.current) return;

    timer.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(timer.current);
    timer.current = null;
  }

  function reset() {
    stop();
    setTime(0);
    setLaps([]);
  }

  function lap() {
    setLaps([...laps, time]);
  }

  return (
    <div>
      <h2> Ex 12 : Create a Stopwatch — start, stop, reset, lap times array display</h2>

      <h1>{time}s</h1>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
      <button onClick={lap}>Lap</button>

      <h3>Laps</h3>

      {laps.map((lap, index) => (
        <p key={index}>
          Lap {index + 1}: {lap}s
        </p>
      ))}
    </div>
  );
}
