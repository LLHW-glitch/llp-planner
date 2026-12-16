// Apple Calendar: returns one event as an .ics file. Safari / Chrome on iPhone, iPad and Mac show "Add to Calendar".
// /api/ics?t=Title&s=20270104T090000&e=20270104T093000   (floating local time, so it lands at the time they typed)
// Optional (v172): r=daily repeats it every day with an alert at the start; u=https://app.liveloveplanners.com/... links back to the page.
module.exports = (req, res) => {
  const q = req.query || {};
  const okT = (v) => /^\d{8}T\d{6}$/.test(String(v || ''));
  const s = String(q.s || ''), e = okT(q.e) ? String(q.e) : s;
  if (!okT(s)) { res.status(400).send('Missing time'); return; }
  const esc = (v) => String(v || 'Planner').slice(0, 200).replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m).replace(/\r?\n/g, '\\n');
  const daily = q.r === 'daily';
  const u = /^https:\/\/app\.liveloveplanners\.com\/[^\s"<>]*$/.test(String(q.u || '')) ? String(q.u).slice(0, 300) : '';
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Live Love Planners//2027 Planner//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:${s}-${Math.random().toString(36).slice(2)}@liveloveplanners.com`, `DTSTAMP:${now}`,
    `DTSTART:${s}`, `DTEND:${e}`, `SUMMARY:${esc(q.t)}`,
    ...(daily ? ['RRULE:FREQ=DAILY'] : []),
    ...(u ? [`URL:${u}`, `DESCRIPTION:${esc('Open my planner: ' + u)}`] : []),
    ...(daily ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(q.t)}`, 'TRIGGER:PT0M', 'END:VALARM'] : []),
    'END:VEVENT', 'END:VCALENDAR', ''
  ].join('\r\n');
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="planner-event.ics"');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(ics);
};
