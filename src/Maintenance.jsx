/* global __DEPLOYED_AT__ */
import { useEffect, useState } from "react";
import "./styles/Global.css";
import "./styles/Maintenance.css";

const since = Date.parse(__DEPLOYED_AT__);

// Server time minus device time, so a wrong device clock doesn't matter.
let offset = 0;

const elapsed = () =>
  Math.max(0, Math.floor((Date.now() + offset - since) / 1000));

const pad = (n) => String(n).padStart(2, "0");

function Maintenance() {
  const [seconds, setSeconds] = useState(elapsed);

  useEffect(() => {
    const sent = Date.now();
    fetch("/api/now", { cache: "no-store" })
      .then((res) => res.json())
      .then(({ now }) => {
        // assume the server answered halfway through the round trip
        if (Number.isFinite(now)) offset = now - (sent + Date.now()) / 2;
      })
      .catch(() => {}); // keep using the device clock

    // checked often so every device changes second at about the same moment
    const id = setInterval(() => setSeconds(elapsed()), 200);
    return () => clearInterval(id);
  }, []);

  const units = [
    ["days", Math.floor(seconds / 86400)],
    ["hours", Math.floor(seconds / 3600) % 24],
    ["minutes", Math.floor(seconds / 60) % 60],
    ["seconds", seconds % 60],
  ];

  return (
    <main className="maintenance">
      <div className="maintenance-glow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <p className="maintenance-name">shaijo george</p>
      <h1>Site under maintenance</h1>
      <p className="maintenance-text">
        A new portfolio is taking shape. Good things are compiling.
      </p>

      <div className="maintenance-timer" role="timer">
        {units.map(([label, value]) => (
          <div className="maintenance-unit" key={label}>
            {/* the key replays the animation whenever the number changes */}
            <span className="maintenance-value" key={value}>
              {pad(value)}
            </span>
            <span className="maintenance-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="maintenance-since">
        in the works since{" "}
        {new Date(since).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </main>
  );
}

export default Maintenance;
