export function StopWatch({ seconds, setSeconds, isRunning, setIsRunning }) {
  const formatStopwatch = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <section className="card">
      <h2>Stopwatch</h2>
      <div className="time-display">{formatStopwatch(seconds)}</div>
      <div className="controls">
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button onClick={() => setSeconds(0)}>Reset</button>
      </div>
    </section>
  );
}
