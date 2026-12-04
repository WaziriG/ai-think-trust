// Single source of truth for the AI Think Trust session schedule.
//
// Sept 9 and Oct 15 ran as listed. Nov 18 and Dec 9 times are not locked yet
// (Oct 20 2026); their iso is set late in the day so they stay "upcoming"
// through the date. Mirror every change in public/dive/index.html (WEBINARS).
//
// WEBINAR is derived, not typed in. It always resolves to the next upcoming
// session, so the site cannot go stale the way the hardcoded July 8 entry did.
// To add a session, append to SESSIONS and keep the list in date order.

export type Session = {
  /** ISO start, with the correct UTC offset for that date (CDT -05:00, CST -06:00). */
  iso: string;
  dateLabel: string;
  time: string;
  title: string;
  /** One line on what the session covers. Optional. */
  blurb?: string;
  /** Public registration page. Never point this at an internal Meet invite. */
  registrationUrl: string;
};

export const SESSIONS: Session[] = [
  {
    iso: "2026-09-09T11:00:00-05:00",
    dateLabel: "September 9",
    time: "11:00 AM CT",
    title: "Watch Your Inbox Sort Itself",
    blurb:
      "Waziri builds a working email triage live in n8n, so you can see exactly where your data goes and what moves it.",
    // Announced on LinkedIn until a registration page exists.
    registrationUrl: "https://www.linkedin.com/company/ai-think-trust/",
  },
  {
    iso: "2026-10-15T10:00:00-05:00",
    dateLabel: "October 15",
    time: "10:00 AM CT",
    title: "October Session",
    registrationUrl: "",
  },
  {
    iso: "2026-11-18T23:00:00-06:00",
    dateLabel: "November 18",
    time: "Time to be confirmed",
    title: "November Session",
    registrationUrl: "",
  },
  {
    // Locked Dec 4 2026: noon to 1 PM CT. iso is the END time so the session
    // stays "next" while it is running.
    iso: "2026-12-09T13:00:00-06:00",
    dateLabel: "December 9",
    time: "12:00 PM CT",
    title: "Your Q1 AI Plan: Pick Three, Build One, Measure It",
    blurb:
      "Leave with three places AI can save you time next quarter, one built out step by step, and a simple way to tell whether it paid off.",
    registrationUrl: "https://us02web.zoom.us/meeting/register/BDv8xWm2RQKXapcRJ5aL_A",
  },
];

export function nextSession(now: Date = new Date()): Session {
  return (
    SESSIONS.find((s) => new Date(s.iso).getTime() > now.getTime()) ??
    SESSIONS[SESSIONS.length - 1]
  );
}

/** The next upcoming session. Read by the home page and the quiz result page. */
export const WEBINAR = nextSession();
