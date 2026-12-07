# 🎄 Literary Advent Calendar
An interactive literary Advent calendar with 18 winter and Christmas stories, one for each day from December 14 to December 31. Built as a mobile-friendly website that can also be opened as a Telegram Mini App.

Open the Advent calendar
Features
- 18 calendar doors with date-based unlocking and a countdown before December 14.
- A shuffled layout that stays consistent throughout the year.
- Story cards with short descriptions and optional reading links.
- Progress tracking using browser localStorage.
- Responsive layout, dark theme by default, and a light theme with saved preferences.
- Animated aurora, snowfall, twinkling stars and occasional festive animations.
- Separate sounds for opening a door and tapping a locked door.
- Highlighting of the current day and red numbers for December 25 and 31.
- Haptic feedback on supported mobile devices in Telegram.
- A hidden festive surprise and a final celebration after all 18 doors are opened.
- Calendar sharing via Telegram and Google Analytics 4 integration.
The calendar interface and story descriptions are in Russian.
Technology stack
Component	Technology
Frontend	HTML5, CSS3, vanilla JavaScript
Local progress	Web Storage API (localStorage)
Hosting	GitHub Pages, HTTPS
Telegram integration	Telegram Mini Apps API
Bot	Python, Aiogram
Analytics	Google Analytics 4
Version control	Git, GitHub
The website runs without a dedicated backend. The optional Python bot requires a running process to respond to commands. Its availability is independent of the hosted calendar.


#   Project structure

literary-advent-calendar/
├── index.html                  # Redirect to the calendar
├── advent-calendar/
│   ├── index.html              # Main application
│   ├── css/
│   │   ├── style.css            # Layout and themes
│   │   └── festive.css          # Additional festive effects
│   ├── js/
│   │   ├── script.js            # Calendar logic and progress
│   │   ├── stories.js           # Story content and reading links
│   │   └── festive.js           # Festive interactions and animations
│   └── assets/
│       ├── open.wav            # Door-opening sound
│       └── locked.wav          # Locked-door sound
├── LICENSE
└── README.md
The diagram focuses on the static web application; bot files may be managed separately.

[//]: # (Credits and license)
Adapted and maintained by Yevhen23tk.

Based on the original Adventskalender project by gradwohlandco. The original copyright and MIT license notice are retained in LICENSE.

The MIT license applies to the software; third-party literary works and linked resources may have separate copyright and licensing terms.