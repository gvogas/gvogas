<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gvogas/gvogas/main/assets/readme-banner-dark.svg" />
  <img alt="George Vogas banner with a circuit-board illustration" src="https://raw.githubusercontent.com/gvogas/gvogas/main/assets/readme-banner-light.svg" width="100%" />
</picture>

<p align="center">
  <a href="https://gvogas.github.io/gvogas/"><strong>Portfolio</strong></a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/georgevogas/">LinkedIn</a> &nbsp; / &nbsp;
  <a href="https://devpost.com/Terminator320">Devpost</a>
</p>

Hi, I'm George. I study computer science at Vanier College and I'm looking for an internship.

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
- Translations for multiple languages

</details>

---

### [Headroom](https://gvogas.github.io/Spending-Tracker-pages/)

<sub>iPhone app · Solo · Coming to the App Store</sub>

Tells you how much you can spend per day until payday. You enter your balance, payday, and bills. No account or bank login, and your data stays on your phone.

- Daily amount = (balance − bills due before payday − savings) ÷ days left
- Home screen widgets and Siri support. An Apple Watch app is built and coming in version 1.1.

<code>Swift</code> <code>SwiftUI</code> <code>iOS</code> <code>WidgetKit</code> <code>Siri Shortcuts</code>

<details>
<summary>More details</summary>

- "Can I afford this?" check that tells you whether a purchase fits
- Face ID lock, an option to hide amounts, and encrypted backups
- English and French. Every feature is free, and there's no tracking.

</details>

---

### Hospital Nightmare

<sub>Game · Team of five · Private repo</sub>

A first-person horror game set on a hospital night shift, made in Unity. You finish your duties on each floor, take the lift up, and call for a rescue helicopter from the roof. A doppelgänger shows up more often the higher you go.

- I built the shift timer, pause and admin menus, the sanity system and its sound effects, the doppelgänger ending, and the walkie-talkie with its battery
- I also made the rooftop helicopters and kept the player's state and items between floors

<code>Unity</code> <code>C#</code>

---

### [Raspberry Pi home lab](https://github.com/gvogas/pi)

<sub>Self-hosting · Solo</sub>

A Raspberry Pi 5 that runs my own services, reachable only over my private Tailscale network.

- **Git server**: Forgejo (a self-hosted GitHub) with a CI runner, so Actions jobs run on the Pi
- **Dashboard**: a start page plus Grafana and Prometheus graphs for every service and the Pi itself
- **Traffic watcher**: a Python service that uses Scapy to see which container talks to which site, and flags new destinations

<code>Linux</code> <code>Docker Compose</code> <code>Tailscale</code> <code>Forgejo</code> <code>Grafana</code> <code>Prometheus</code> <code>Python</code> <code>Scapy</code>

---

### [AI Study Assistant](https://github.com/gvogas/AI-Study-Assistant)

<sub>Hackathon · MariHacks · Team of four</sub>

Turns notes, slides, or a topic into study guides, flashcards, and quizzes. You also get a plant that grows as you study. [Devpost](https://devpost.com/software/ai-study-assistant-giursf)

- Searches the web with Tavily and generates content with LLaMA 3.3 on Groq
- Builds study plans of up to 30 days and gives more time to topics you got wrong on quizzes

<code>Python</code> <code>FastAPI</code> <code>Groq</code> <code>Tavily</code> <code>SQLite</code> <code>JavaScript</code>

<details>
<summary>More details</summary>

- Accepts PDF, PowerPoint, text, and Markdown files
- Coins and upgrades; the plant heals on right answers and loses health on wrong ones
- Optional Spotify controls
- JWT login, rate limiting, encrypted Spotify tokens, and pytest tests

</details>

---

### [Smart Self-Checkout](https://github.com/gvogas/IoT)

<sub>Hardware · Team of three · School project</sub>

A small self-checkout store running on a Raspberry Pi, built with Oliver D'Avino and Arend Markies. Customers scan items with RFID and pay with a membership card. Three fridges are monitored live.

- Two fridges have an ESP32 that sends temperature and humidity over MQTT. The third has a Bluetooth sensor that also reports light and motion.
- If a fridge gets too warm, you get an email. Reply YES and the fan turns on.

<code>Python</code> <code>Flask</code> <code>Raspberry Pi</code> <code>ESP32</code> <code>MQTT</code> <code>Bluetooth LE</code> <code>RFID</code> <code>SQLite</code>

<details>
<summary>More details</summary>

- Loyalty points, emailed receipts with charts, and purchase history
- Admin pages for products, stock, and customers, with low-stock and restock emails
- Sales, profit, and tax reports for any period
- The whole site and the receipt emails in 11 languages

I wrote the ESP32 and sensor code, the Bluetooth sensor bridge, the fan control, the fridge
dashboard, the email alerts, and the product, inventory, tax, and checkout features.

</details>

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

My [portfolio](https://gvogas.github.io/gvogas/#city) has a 3D view of my GitHub contributions.

<details>
<summary>Contribution graph</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gvogas/gvogas/output/github-snake-dark.svg" />
  <img alt="A snake eating my GitHub contribution graph" src="https://raw.githubusercontent.com/gvogas/gvogas/output/github-snake.svg" />
</picture>

</details>

## Contact

I'm looking for an internship, but I'm also happy to just talk about projects. Message me on [LinkedIn](https://www.linkedin.com/in/georgevogas/).
