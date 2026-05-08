import React, { useEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {

  // ================= THEME =================

  const [darkMode, setDarkMode] = useState(true);

  // ================= CLOCK =================

  const [clock, setClock] = useState(new Date());

  useEffect(() => {

    const interval = setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  // ================= STOPWATCH =================

  const [stopwatch, setStopwatch] = useState(0);

  const stopwatchRef = useRef(null);

  const startStopwatch = () => {

    if (!stopwatchRef.current) {

      stopwatchRef.current = setInterval(() => {

        setStopwatch((prev) => prev + 1);

      }, 10);
    }
  };

  const pauseStopwatch = () => {

    clearInterval(stopwatchRef.current);

    stopwatchRef.current = null;
  };

  const resetStopwatch = () => {

    pauseStopwatch();

    setStopwatch(0);
  };

  // ================= TIMER =================

  const [minutes, setMinutes] = useState("");

  const [seconds, setSeconds] = useState("");

  const [timer, setTimer] = useState(0);

  const timerRef = useRef(null);

  const audioRef = useRef(
    new Audio("/alarm.mp3")
  );

  const startTimer = () => {

    if (timerRef.current) return;

    let total =
      Number(minutes) * 60 + Number(seconds);

    if (total <= 0) return;

    setTimer(total);

    timerRef.current = setInterval(() => {

      total--;

      setTimer(total);

      if (total <= 0) {

        clearInterval(timerRef.current);

        timerRef.current = null;

        audioRef.current.play();

        alert("⏰ Time Up!");
      }

    }, 1000);
  };

  const stopTimer = () => {

    clearInterval(timerRef.current);

    timerRef.current = null;
  };

  const resetTimer = () => {

    stopTimer();

    setTimer(0);

    setMinutes("");

    setSeconds("");

    audioRef.current.pause();

    audioRef.current.currentTime = 0;
  };

  // ================= FORMAT FUNCTIONS =================

  const formatTime = (time) => {

    const hrs =
      Math.floor(time / 360000);

    const mins =
      Math.floor((time % 360000) / 6000);

    const secs =
      Math.floor((time % 6000) / 100);

    const ms =
      time % 100;

    return `${String(hrs).padStart(2,"0")}
    :
    ${String(mins).padStart(2,"0")}
    :
    ${String(secs).padStart(2,"0")}
    :
    ${String(ms).padStart(2,"0")}`;
  };

  const formatTimer = (time) => {

    const mins =
      Math.floor(time / 60);

    const secs =
      time % 60;

    return `${String(mins).padStart(2,"0")}
    :
    ${String(secs).padStart(2,"0")}`;
  };

  // ================= ANALOG CLOCK =================

  const secondDeg =
    clock.getSeconds() * 6;

  const minuteDeg =
    clock.getMinutes() * 6;

  const hourDeg =
    clock.getHours() * 30 +
    clock.getMinutes() / 2;

  return (

    <div className={darkMode ? "app dark" : "app light"}>

      {/* BACKGROUND CIRCLES */}

      <div className="bg-circle one"></div>
      <div className="bg-circle two"></div>

      {/* NAVBAR */}

      <nav className="navbar">

        <h1>
          ⏰ Time Dashboard Pro
        </h1>

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "☀ Light"
            : "🌙 Dark"}
        </button>

      </nav>

      {/* HERO */}

      <div className="hero">

        <h2>
          Smart React Time Management System
        </h2>

        <p>
          Live Clock • Analog Clock • Stopwatch • Timer • Alarm
        </p>

      </div>

      {/* GRID */}

      <div className="container">

        {/* DIGITAL CLOCK */}

        <div className="card glow">

          <h2>🌍 Digital Clock</h2>

          <div className="digital-clock">
            {clock.toLocaleTimeString()}
          </div>

          <p className="date">
            {clock.toDateString()}
          </p>

        </div>

        {/* ANALOG CLOCK */}

        <div className="card glow">

          <h2>🕒 Analog Clock</h2>

          <div className="analog-clock">

            <div
              className="hand hour"
              style={{
                transform:
                `translateX(-50%)
                 rotate(${hourDeg}deg)`
              }}
            ></div>

            <div
              className="hand minute"
              style={{
                transform:
                `translateX(-50%)
                 rotate(${minuteDeg}deg)`
              }}
            ></div>

            <div
              className="hand second"
              style={{
                transform:
                `translateX(-50%)
                 rotate(${secondDeg}deg)`
              }}
            ></div>

            <div className="center-dot"></div>

          </div>

        </div>

        {/* STOPWATCH */}

        <div className="card glow">

          <h2>⏱ Stopwatch</h2>

          <div className="stopwatch">
            {formatTime(stopwatch)}
          </div>

          <div className="buttons">

            <button onClick={startStopwatch}>
              Start
            </button>

            <button onClick={pauseStopwatch}>
              Pause
            </button>

            <button onClick={resetStopwatch}>
              Reset
            </button>

          </div>

        </div>

        {/* TIMER */}

        <div className="card glow">

          <h2>⏳ Countdown Timer</h2>

          <div className="inputs">

            <input
              type="number"
              placeholder="Minutes"
              value={minutes}
              onChange={(e)=>
                setMinutes(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Seconds"
              value={seconds}
              onChange={(e)=>
                setSeconds(e.target.value)
              }
            />

          </div>

          <div className="timer">
            {formatTimer(timer)}
          </div>

          <div className="buttons">

            <button onClick={startTimer}>
              Start
            </button>

            <button onClick={stopTimer}>
              Stop
            </button>

            <button onClick={resetTimer}>
              Reset
            </button>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <footer className="footer">

        <p>
          Designed with React ⚛️
        </p>

      </footer>

    </div>
  );
}