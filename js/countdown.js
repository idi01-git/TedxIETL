/* ============================================================
   TEDxIETLucknow — Live Countdown
   Self-contained: just needs the 4 <span id="cd-..."> targets
   in the countdown section markup, and this script included
   anywhere before </body>.
   ============================================================ */
(function () {

  /* ============================================================
     EDIT THIS — set your event's date & time here.
     Format: "YYYY-MM-DDTHH:MM:SS+05:30"  (+05:30 = IST, keep as-is
     unless the event is in a different timezone).
     Example: 15 Nov 2026, 9:00 AM IST
     ============================================================ */
  const EVENT_DATE = new Date("2026-11-15T09:00:00+05:30");
  /* ============================================================ */

  const els = {
    days:    document.getElementById("cd-days"),
    hours:   document.getElementById("cd-hours"),
    minutes: document.getElementById("cd-minutes"),
    seconds: document.getElementById("cd-seconds")
  };

  // bail quietly if the countdown markup isn't on this page
  if (!els.days || !els.hours || !els.minutes || !els.seconds) return;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const now = new Date();
    const diff = EVENT_DATE - now;

    if (diff <= 0) {
      els.days.textContent = "00";
      els.hours.textContent = "00";
      els.minutes.textContent = "00";
      els.seconds.textContent = "00";
      clearInterval(timer);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days    = Math.floor(totalSeconds / 86400);
    const hours   = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    els.days.textContent    = pad(days);
    els.hours.textContent   = pad(hours);
    els.minutes.textContent = pad(minutes);
    els.seconds.textContent = pad(seconds);
  }

  tick();
  const timer = setInterval(tick, 1000);

})();
