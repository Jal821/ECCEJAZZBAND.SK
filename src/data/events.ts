// Concerts shown in the "Kde nás uvidíte" section, on all language versions.
//
// To add a concert, copy one block below and change the values:
//   date  – "YYYY-MM-DD"
//   time  – "HH:MM" (24-hour)
//   city  – shown in capitals on the site
//   venue – name of the place or festival
// The list is sorted by date automatically. Commit the change on GitHub and the
// site redeploys within a few minutes.

export type ConcertEvent = {
  date: string;
  time: string;
  city: string;
  venue: string;
};

export const events: ConcertEvent[] = [
  {
    date: "2026-07-11",
    time: "19:00",
    city: "Kežmarok",
    venue: "Festival Európske ľudové remeslo",
  },
];
