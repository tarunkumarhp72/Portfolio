import * as React from "react";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function useLocalTime() {
  const [time, setTime] = React.useState(() =>
    timeFormatter.format(new Date()),
  );

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setTime(timeFormatter.format(new Date()));
    }, 30_000);

    return () => window.clearInterval(id);
  }, []);

  return time;
}
