<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gvogas/gvogas/main/assets/readme/banner-dark.png" />
  <img alt="George Vogas: CS student at Vanier College in Montréal, looking for a winter 2027 internship" src="https://raw.githubusercontent.com/gvogas/gvogas/main/assets/readme/banner-light.png" width="100%" />
</picture>

<p align="center">
  <a href="https://gvogas.github.io/gvogas/"><strong>Portfolio</strong></a> &nbsp; / &nbsp;
  <a href="https://gvogas.github.io/gvogas/assets/cv/George-Vogas-CV.pdf">CV</a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/georgevogas/">LinkedIn</a> &nbsp; / &nbsp;
  <a href="https://devpost.com/Terminator320">Devpost</a>
</p>

Hi, I'm George. I study computer science at Vanier College and I'm looking for an internship for winter 2027.

Most of what I know I learned by building projects. A few of them have real users: a scheduling app a company uses every day, and a student tracker some of my classmates use. I'm also finishing an iPhone budgeting app for the App Store, building a touchscreen desk display on an ESP32, and running a home lab on a Raspberry Pi.

---

## Projects

### ES Pro

<sub>Mobile app · Client project · Private repo</sub>

A service company paid me to replace their paper schedule with an app. They've used it every day since I handed it over.

- Shared appointment calendar, color-coded by employee, with separate admin and employee roles
- Client directory with search that ignores accents
- Employees can only sign up if an admin has already added their email

<code>Flutter</code> <code>Dart</code> <code>Firebase</code> <code>Google Places API</code> <code>Android</code> <code>iOS</code>

<details>
<summary>More details</summary>

- Admins see a live map of where staff are, and employees get their day's stops as a route they can open in Google Maps
- "Time to leave" reminders based on live traffic, shown as a Lock Screen Live Activity on iPhone
- Clients sync with the company's Wave accounting account in the background
- Take photos in the app; they're compressed and uploaded to Firebase Storage in the background
- Light and dark mode, text size, and language settings that are saved between sessions

The code is organized by feature. Screens never talk to Firestore directly; each feature has a
service class that does. Client sync with Wave is live. Next, finished appointments will turn
into Wave invoices and payment status will show up in the app.

</details>

---

### [Term](https://github.com/gvogas/medDashboard)

<sub>Web app · Solo · 750+ commits</sub>

Tracks courses, timetables, deadlines, grades, and study time. A small group of my classmates use it. It works offline and syncs when you reconnect. [Live site](https://rounds.termanitor07.workers.dev)

- An "Up next" list tells you what to work on and why, e.g. "Exam in 4 days · worth 30% · 8 topics left"
- Upload a course outline, school calendar, or timetable screenshot and AI fills in your data. You review it before anything is saved.
- A Study section with a study timer, a daily plan for upcoming exams, and flashcards. AI can make the cards from your PDFs, slides, or notes.

<code>TypeScript</code> <code>React</code> <code>Tailwind</code> <code>Cloudflare Workers</code> <code>D1 (SQLite)</code> <code>IndexedDB</code> <code>Workers AI</code> <code>Vitest</code>

<details>
<summary>More details</summary>

- Grade calculator with weighted categories, drop-lowest rules, "what if" scores, and GPA by semester
- Shared classes and group projects with roles, invites, and an activity feed
- Study rooms with chat, and an optional Study Buddy pet that earns coins and levels up as you study
- Flashcard reviews are scheduled with spaced repetition in the browser, so they work offline
- Calendar feed for Google or Apple Calendar, morning push notifications, undo, and JSON/CSV export
- Admin page with accounts, error logs, and switches to turn features off for maintenance

The app reads from IndexedDB in the browser and syncs with an API on Cloudflare Workers and D1.
Every push to `main` runs type checks, tests, and a build, applies database migrations, and
deploys with GitHub Actions. There's also a staging site for testing branches.

</details>

---

### [Bureau](https://github.com/Georgeos-Development-Good-Morning/Bureau)

<sub>Hardware + desktop app · Lead developer, with Matthew Pietra · 200+ commits</sub>

A 7-inch touchscreen display that sits on your desk and shows your computer and your day. It runs on an ESP32-S3 board and gets its data over Wi-Fi from a small Python app on Windows or macOS.

- The home screen shows the clock, weather, what's playing, PC load, countdowns, the next bus, smart lights, and when Claude Code needs you
- Three themes, a standby clock, and a dock of apps. Every screenshot in the repo comes from the real UI running in a simulator.

<code>C</code> <code>ESP-IDF</code> <code>LVGL</code> <code>ESP32-S3</code> <code>Python</code> <code>WebSockets</code> <code>TLS</code> <code>GitHub Actions</code>

<details>
<summary>More details</summary>

- The board and the desktop app pair once, then talk over an encrypted WebSocket
- Signed firmware updates over Wi-Fi, with a confirmation on the screen before anything installs
- Windows installer and macOS build, with CI that tests whichever side changed
- A full security review in December, with every finding fixed or written down

</details>

---

### [TicketMaestrix](https://github.com/gvogas/Ticketmaestrix)

<sub>Web app · Team of three</sub>

An event ticketing site I built with Fadwa Shalby and Lucas Coveyduck. Customers buy tickets; admins manage events and sales.

- Built with Slim (a PHP MVC framework) and Twig templates
- GitHub Actions deploys to cPanel on every push

<code>PHP</code> <code>Slim</code> <code>Twig</code> <code>MySQL</code> <code>Stripe</code> <code>GitHub Actions</code> <code>cPanel</code>

<details>
<summary>More details</summary>

- User accounts, ticket purchases with Stripe, and order history
- Admin dashboard for creating events, managing ticket stock, and viewing transactions
- English and French translations

</details>

---

### More projects

- **[Headroom](https://gvogas.github.io/Spending-Tracker-pages/)**: an iPhone app that tells you how much you can spend per day until payday. Coming to the App Store. <sub>Swift, SwiftUI · Solo</sub>
- **[Raspberry Pi home lab](https://github.com/gvogas/pi)**: my own Git server with CI, Grafana dashboards, and a traffic watcher I wrote in Python. <sub>Docker, Tailscale, Scapy · Solo</sub>
- **[Smart Self-Checkout](https://github.com/gvogas/IoT)**: a small store with RFID checkout and three fridges monitored live. I wrote the sensor, fan and alert code. <sub>Python, Flask, ESP32, MQTT · Team of three</sub>
- **[AI Study Assistant](https://github.com/gvogas/AI-Study-Assistant)**: turns notes or slides into study guides, flashcards, and quizzes. Built at the MariHacks hackathon. <sub>Python, FastAPI, Groq · Team of four</sub>
- **Hospital Nightmare**: a first-person horror game set on a hospital night shift. I built the shift timer, sanity system, and walkie-talkie. Private repo. <sub>Unity, C# · Team of five</sub>

There's more on each one in my [portfolio](https://gvogas.github.io/gvogas/).

## Skills

| Area | Tools |
| --- | --- |
| **Mobile** | Flutter, Dart, Swift, SwiftUI, Firebase |
| **Web** | TypeScript, React, Tailwind, Python, FastAPI, Flask, PHP |
| **Hardware** | ESP32, ESP-IDF, LVGL, Raspberry Pi, MQTT, RFID, C/C++ |
| **Games** | Unity, C# |
| **Databases and hosting** | Cloudflare Workers, MySQL, SQLite, Linux, Docker, Tailscale, Grafana, Prometheus, GitHub Actions |

I've also used Java, Rust, .NET, HTML, and CSS.

Outside of class I work on robotics (microcontroller firmware, PID control, sensor fusion). I also play hockey.

## Activity

<details>
<summary>Contribution graph</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gvogas/gvogas/output/github-snake-dark.svg" />
  <img alt="A snake eating my GitHub contribution graph" src="https://raw.githubusercontent.com/gvogas/gvogas/output/github-snake.svg" />
</picture>

</details>

## Contact

I'm looking for an internship for winter 2027, but I'm also happy to just talk about projects. Message me on [LinkedIn](https://www.linkedin.com/in/georgevogas/).
