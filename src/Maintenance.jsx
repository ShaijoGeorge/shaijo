/* global __DEPLOYED_AT__ */
import { useEffect, useState } from "react";
import "./styles/Global.css";
import "./styles/Maintenance.css";

const since = Date.parse(__DEPLOYED_AT__);

const elapsed = () => Math.max(0, Math.floor((Date.now() - since) / 1000));

const pad = (n) => String(n).padStart(2, "0");

function Maintenance() {
  const [seconds, setSeconds] = useState(elapsed);

  useEffect(() => {
    const id = setInterval(() => setSeconds(elapsed()), 1000);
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
