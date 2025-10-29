import { Timer } from "./components/Timer";
import { Header } from "./components/Header";
import { StopWatch } from "./components/StopWatch";
import { Footer } from "./components/Footer";
import { useStopwatch } from "./hooks/useStopWatch";
import { useCountdown } from "./hooks/useCountdown";
import { useState } from "react";

export default function App() {
  const [timeInput, setTimeInput] = useState("5:00");

  const {
    secondsLeft,
    setSecondsLeft,
    isRunning: isTimerRunning,
    setIsRunning: setIsTimerRunning,
  } = useCountdown(300);
  const {
    seconds: stopwatchSeconds,
    setSeconds: setStopwatchSeconds,
    isRunning: isStopwatchRunning,
    setIsRunning: setIsStopwatchRunning,
  } = useStopwatch();

  const parseTime = (str) => {
    const [m, s] = str.split(":").map(Number);
    return m * 60 + s;
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div>
      <Header />
      <main className="main">
        <StopWatch
          seconds={stopwatchSeconds}
          setSeconds={setStopwatchSeconds}
          isRunning={isStopwatchRunning}
          setIsRunning={setIsStopwatchRunning}
        />
        <Timer
          timeInput={timeInput}
          setTimeInput={setTimeInput}
          secondsLeft={secondsLeft}
          setSecondsLeft={setSecondsLeft}
          isRunning={isTimerRunning}
          setIsRunning={setIsTimerRunning}
          parseTime={parseTime}
          formatTime={formatTime}
        />
      </main>
      <Footer />
    </div>
  );
}
