export function Timer({
  timeInput,
  setTimeInput,
  secondsLeft,
  setSecondsLeft,
  isRunning,
  setIsRunning,
  parseTime,
  formatTime,
}) {
  return (
    <section className="card">
      <h2>Timer</h2>
      <form className="timer-setup" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          className="time-input"
          placeholder="MM:SS"
          value={timeInput}
          onChange={(e) => setTimeInput(e.target.value)}
        />
      </form>
      <div className="time-display">{formatTime(secondsLeft)}</div>
      <div className="controls">
        <button
          onClick={() => {
            setSecondsLeft(parseTime(timeInput));
            setIsRunning(true);
          }}
        >
          Start
        </button>
        <button onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setSecondsLeft(parseTime(timeInput));
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
