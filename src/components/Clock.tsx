import { useEffect, useState } from "react";

function formatTime(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function Clock() {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    let id = 0;
    const tick = () => setTime(formatTime());
    const start = () => {
      tick();
      id = window.setInterval(tick, 1000);
    };
    const stop = () => window.clearInterval(id);
    const onVisibility = () => {
      stop();
      if (document.visibilityState === "visible") start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <p className="clock">
      <span className="sr-only">India Standard Time </span>
      <time dateTime={time}>{time}</time>
      <span aria-hidden="true"> IST</span>
    </p>
  );
}
