/**
 * Site content and copy for retop.
 * Unslopped: direct plain language, active voice, sentence case headings,
 * zero em dashes, zero promotional fluff, zero AI tells.
 */

export const siteMeta = {
  title: "retop | A modern frontend for VTOP",
  description:
    "A fast, clean browser extension and Android app for VTOP. Instant timetable, attendance numbers, marks breakdown, and calendar export.",
};

export const navbarCopy = {
  brand: "retop",
  githubAria: "GitHub repository",
  openApp: "Go to retop",
  installExtension: "Install retop",
  unsupportedBrowser: "Browser unsupported",
};

export const heroCopy = {
  title: "retop",
  headline: "VTOP without the fuss.",
  description:
    "A browser extension that replaces the university portal with a clean, fast dashboard. No separate account, no cloud relay for your academic data, and no ads. Built by VIT students.",
  ctaInstall: "Install retop",
  ctaInstallChrome: "Add to Chrome",
  ctaInstallFirefox: "Add to Firefox",
  ctaAndroid: "Download for Android",
  ctaExtension: "Get extension",
  ctaOpen: "Go to retop",
  ctaUnsupported: "Browser unsupported",
};

export const dashboardCopy = {
  sections: [
    {
      id: "all-in-one",
      title: "Everything on one screen",
      description:
        "VTOP buries simple details under nested menus and slow page loads. retop pulls your timetable, attendance records, and grades into a single dashboard. Because your data stays in your browser, it opens in milliseconds without waiting on university servers.",
    },
    {
      id: "attendance",
      title: "Clear attendance numbers",
      description:
        "The left rail tracks your attendance with exact class counts and calculated bunk margins for every registered course. You can see immediately whether you can skip tomorrow morning's 8 AM lecture.",
    },
    {
      id: "calendar",
      title: "Academic calendar in the grid",
      description:
        "Instead of hunting down a PDF circular every two weeks to check day orders, the full semester calendar lives directly in the dashboard. Holidays, instructional day orders, and exam slots appear on the exact dates they happen.",
    },
    {
      id: "schedule-status",
      title: "Today's schedule and deadlines",
      description:
        "The right column keeps your current CGPA, today's schedule, and pending digital assignments visible. When hostel Wi-Fi slows to a crawl, your cached timetable still loads without timing out.",
    },
  ],
};

export const featuresCopy = {
  centerHeading: "Built beautiful.\nNot patched beautiful.",
  cards: {
    timetable: {
      semester: "Winter Semester 2026-27",
      status: "Active",
      type: "Theory and Lab Matrix",
    },
    attendance: {
      headline: "94%",
      margin: "Safe bunk margin (+4)",
    },
    schedule: {
      day: "Day 2 • Tuesday",
      summary: "3 classes today",
      nowBadge: "NOW",
      upcomingBadge: "UPCOMING",
    },
    cgpa: {
      value: "9.42",
      label: "CGPA",
      credits: "142 / 160 credits",
      assessmentsTitle: "Pending assessments",
    },
    idCard: {
      header: "VTOP",
      campus: "VELLORE CAMPUS",
      name: "John Doe",
      regNo: "21BCE0001",
      badge: "HOSTELLER",
      block: "Q Block",
      room: "Room 714",
      bedType: "4 Bed AC",
      mess: "Special Mess",
    },
    hostel: {
      block: "Q Block",
      room: "Room 714",
      bedType: "4 Bed AC",
      mess: "Special Mess",
    },
    marks: {
      title: "Marks breakdown",
    },
  },
};

export const themesCopy = {
  heading: "Pick your theme.",
  description:
    "11 accent colors, plus light, dark, and true black AMOLED modes. Changing colors updates every component immediately.",
  appearanceLabel: "Appearance",
  colorSchemeLabel: "Theme mode",
  accentLabel: "Accent color",
  themeOptions: [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "auto", label: "System" },
  ],
};

export const legacyCopy = {
  heading: "One click back to VTOP",
  description:
    "If you ever need a niche portal page we have not rewritten yet, a single toggle drops you right back into the default university interface. Nothing is locked or hidden.",
};

export const calendarCopy = {
  heading: "Sync your timetable to Google Calendar.",
  items: [
    {
      id: "google-sync",
      title: "Google Calendar sync",
      description:
        "Export your class schedule directly to your Google account. Semester holidays and day-order shifts apply automatically, so you never get reminders for classes that got cancelled.",
    },
    {
      id: "ical-export",
      title: "Apple Calendar and iCal export",
      description:
        "Download a standard .ics file to load your timetable into Apple Calendar, Outlook, or your phone calendar.",
    },
  ],
};

export const offlineCopy = {
  heading: "Works when campus Wi-Fi dies.",
  items: [
    {
      id: "local-cache",
      title: "Local storage first",
      description:
        "Your browser stores timetable, attendance records, and marks in IndexedDB. When you open the portal, the dashboard reads from disk in milliseconds instead of waiting on university servers.",
    },
    {
      id: "background-sync",
      title: "Silent background updates",
      description:
        "retop fetches new marks and attendance deltas in the background when connectivity returns. If the network drops mid-request, you still see your existing schedule.",
    },
  ],
};

export const omniboxCopy = {
  heading: "Jump to any page with the keyboard.",
  descriptionPrefix: "Tap",
  keyName: "Spacebar",
  descriptionSuffix:
    "anywhere inside VTOP to open the omnibox. Type what you need and hit enter.",
  items: [
    {
      id: "keyboard-nav",
      title: "Quick keyboard navigation",
      description:
        "Skip clicking through multi-level navigation trees. Type two letters of any page name to jump straight to course registration, marks, or hostel leaves.",
    },
    {
      id: "command-palette",
      title: "Command palette",
      description:
        "Works like Spotlight or Raycast. Filter pages, search course codes, and open links without touching your trackpad.",
    },
  ],
  sampleQuery: "timetable",
};

export const socialCopy = {
  heading: "Built by a VIT student who got tired of VTOP.",
  description:
    "I built retop because clicking through 2010s menus to check whether I had an 8 AM class was driving me nuts. Built to keep your academic data on your device.",
  quote:
    "I forgot how painful VTOP was until I had to log in on a lab desktop.",
  quoteAuthor: "VIT Student",
  quoteContext: "3rd Year, CSE, Chennai Campus",
};

export const mobileAppCopy = {
  eyebrow: "Android app",
  headlineLine1: "Your semester.",
  headlineLine2: "In your pocket.",
  description:
    "The full retop dashboard on your phone. Timetable, attendance, marks, and campus tools, in one place and ready when you need them.",
  cta: "Get it on Google Play",
  secondaryCta: "Open source on GitHub",
  footnote: "Free on Android. No ads, and your data is never sold.",
  features: [
    {
      id: "offline",
      title: "Works offline",
      description:
        "Your timetable, attendance, and marks are stored on your device. Open them even when campus Wi-Fi gives up.",
    },
    {
      id: "backup",
      title: "Backup you control",
      description:
        "Save your semester history to your own Google Drive. A daily backup runs around 3:00 AM IST by default and can be turned off in Settings.",
    },
    {
      id: "alerts",
      title: "A head start on the day",
      description:
        "Class alerts and a clean schedule put your next lecture in view before you leave the room.",
    },
    {
      id: "laundry",
      title: "Laundry in the same app",
      description:
        "Chota Dhobi tokens and machine status sit beside your timetable, so one app covers the day.",
    },
    {
      id: "circles",
      title: "Circles with friends",
      description:
        "See when your friends are free and line up your schedules without group chats.",
    },
  ],
};

export const installCtaCopy = {
  headingLine1: "Fix your VTOP today.",
  headingLine2: "Built for speed.",
  ctaInstall: "Install retop",
  ctaInstallChrome: "Add to Chrome",
  ctaInstallFirefox: "Add to Firefox",
  ctaOpen: "Go to retop",
  ctaUnsupported: "Browser unsupported",
  checklist: [
    "Fast, schedule focused dashboard",
    "Instant offline loading",
    "Google Calendar timetable sync",
    "Material Design themed",
    "Keyboard command palette for every page",
  ],
};

export const footerCopy = {
  brand: "retop",
  tagline: "A modern frontend for VTOP.",
  disclaimer:
    "retop is an independent community project, not affiliated with or endorsed by Vellore Institute of Technology. VTOP is a trademark of Vellore Institute of Technology.",
  legalHeading: "Legal stuff",
  privacyLink: "Privacy policy",
  termsLink: "Terms of use",
  resourcesHeading: "Resources",
  chromeStoreLink: "Chrome Web Store",
  firefoxAddonLink: "Firefox Add-ons",
  googlePlayLink: "Google Play",
  githubLink: "GitHub",
};

export const privacyCopy = {
  title: "Privacy policy",
  lastUpdated: "Revision from January 2, 2027.",
  sections: [
    {
      title: "Overview and scope",
      paragraphs: [
        "retop encompasses the retop browser extension, the retop Android app, and this website. retop is an independent, open-source academic utility built for students of Vellore Institute of Technology (VIT).",
        "Academic data moves directly between your device and VTOP. When you open the portal inside the app, a small proxy runs on your device only, on the 127.0.0.1 loopback address, and shuts down when you are done. It is never hosted on a retop server.",
        "Some features store data with Google, and only when you enable them: backups in your Google Drive AppData folder, and timetable events in your Google Calendar. Firebase Cloud Messaging holds a token to deliver announcements. Release builds may also send aggregate usage data to Google Analytics (GA4) as described below. Optional services such as the feedback portal and crash reports are hosted on Cloudflare Workers and Durable Objects, and operator alerts for them are sent via Discord. Everything else stays on your device.",
      ],
    },
    {
      title: "What we collect and why",
      paragraphs: [
        "retop collects only what a feature you use needs. Most data never leaves the device. The list below shows what is handled, where it goes, who processes it, and why.",
      ],
      items: [
        "Academic and campus data: timetable, marks, attendance, exams, and laundry tokens from VTOP. Local only, handled on your device so the dashboard works offline.",
        "Google account identity: email address and basic profile. Transmitted to Google when you connect backup. Processor: Google. Used only to identify your backup account.",
        "Backup archive: an encrypted file in your Google Drive AppData folder. Transmitted to Google Drive only. Processor: Google. Used to restore old semesters when the portal purges them.",
        "Notification token: a Firebase Cloud Messaging registration token. Transmitted to Firebase. Processor: Google. Used only to deliver app announcements.",
        "Calendar events: class slots and exams read from local storage and pushed to your primary Google Calendar when sync is on. Processor: Google. Used to keep your schedule in one place.",
        "Shared timetable bundles: the details you choose to put in a QR code or link. Given directly to the person you share it with, never uploaded to a server.",
        "Circular text: academic circular PDFs are read on your device with ML Kit. Local only. Used to add holiday and day-order events to your calendar view.",
        "Aggregate usage analytics (Android app): release builds may send aggregate app-usage events to Google Analytics (GA4), including campus, batch, and branch dimensions and device model and OS information. Processor: Google. No personal information (PII) is sent: no names, registration numbers, academic records, or free-text content.",
        "Anonymous extension usage statistics (browser extension, separate from Android): enabled by default with an opt-out toggle in Settings (Display & Privacy Preferences). Sends a random, resettable install ID (stored only in browser storage and cleared when you opt out), browser family, extension version, campus, cohort (batch year and branch code only), event and parser-error counts, and a transient IP address hashed with a daily rotating salt to retop's Cloudflare Workers and Durable Objects service (not GA4). Daily stats are kept for 35 days and daily salts are purged within 2 days. Zero PII is sent: no names, passwords, registration numbers, emails, phones, cookies, tokens, raw IPs, or raw VTOP HTML.",
        "Crash reports: on Android, scrubbed crash reports are sent only when you confirm. In the browser extension, scrubbed crash and error reports are enabled by default with a separate opt-out toggle in Settings (Display & Privacy Preferences). Reports are scrubbed on-device before submission (stripping registration numbers, emails, phones, credentials, tokens, cookies, extension UUIDs, local paths, and HTML) and stored on Cloudflare Workers and Durable Objects. At most the latest 50 Android reports and 50 extension reports are kept separately. Operator alerts for new crash reports are sent via Discord.",
        "Signed remote configuration (browser extension and Android): clients fetch signed JSON configuration files from getretop.web.app/remote/v1/ (verified with ECDSA P-256 signatures, no remote code execution) to apply endpoint patches and feature kill switches.",
        "Feedback portal: titles, descriptions, an optional display name, comments, and votes you submit on this website are stored by the Cloudflare-hosted feedback service. Public posts are visible to everyone; private feedback and bug reports go only to the developer. The portal keeps at most the latest 200 public posts and 200 private posts.",
      ],
    },
    {
      title: "Local academic and campus data",
      body: "All student registration data, academic profile information, course history, timetables, marks, attendance percentages, and laundry tokens (Chota Dhobi) fetched from university systems are stored strictly within local device storage (Android DataStore and Room database, or local browser extension storage). Neither the maintainers nor any third parties have access to your credentials or academic records.",
    },
    {
      title: "Google account permissions and no retop account",
      paragraphs: [
        "retop uses Google Sign-In only to connect the optional backup feature. Signing in never creates a retop account, and retop never sees or handles your Google password.",
        "Only personal Google accounts (@gmail.com) are used for personal cloud backups. Institutional accounts (@vitstudent.ac.in) are not used for personal backups.",
      ],
      items: [
        "Google Account Identity (email address and basic profile): used solely to identify your backup account.",
        "Google Drive Application Data Folder (scope: https://www.googleapis.com/auth/drive.appdata): used solely to create, read, update, and delete retop's backup archive (retop_backup.json).",
        "Google Calendar Events (scope: https://www.googleapis.com/auth/calendar.events): used only when you enable one-way calendar sync, to create events on your primary calendar.",
        "To revoke access, open Google Account Permissions at https://myaccount.google.com/permissions, choose retop, and select Remove Access.",
      ],
    },
    {
      title: "Google Drive cloud backup and restore",
      paragraphs: [
        "The retop Android app backs up your semester history to your own Google Drive so old records survive when university portals purge them.",
        "A daily backup runs automatically around 3:00 AM IST while you are signed in with a personal Google account, a backup passphrase is set, and your device is online. This is on by default. You can turn it off at any time in Settings, and you can still back up manually with Backup Now. Restore is always manual with Restore Now.",
        "The backup archive (retop_backup.json) lives only in Google Drive's hidden AppData folder and contains your serialized academic catalogs, semester records, and laundry logs.",
      ],
    },
    {
      title: "Backup encryption and passphrase",
      paragraphs: [
        "Before upload, the backup is encrypted on your device with AES-256 GCM using a passphrase you choose. The key is derived with PBKDF2 and a random salt.",
        "Your passphrase is never included in the backup and is never sent to retop or any server. It is kept locally, protected by the Android Keystore, and on a new device you must enter it once before you can restore. If you lose it, the backup cannot be recovered, and retop cannot read it for you.",
        "Your VTOP portal password and session credentials are never written to a backup. Academic records in the archive are encrypted before they leave your device.",
      ],
    },
    {
      title: "Calendar sync",
      paragraphs: [
        "If you enable Google Calendar sync, retop writes your class schedule, holidays, and day-order changes to your primary Google Calendar. Sync runs in the background about every six hours while your device is online and the battery is not low.",
      ],
      items: [
        "Sync is one way: retop reads events from your device and pushes them to Google Calendar. It never reads, edits, or deletes your other calendar events.",
        "The app requests only the calendar.events scope (https://www.googleapis.com/auth/calendar.events).",
        "To stop sync, turn it off in Settings. To revoke access, remove retop at https://myaccount.google.com/permissions. Events already created in Google Calendar stay there until you delete them in Google Calendar.",
      ],
    },
    {
      title: "Notifications via Firebase Cloud Messaging",
      paragraphs: [
        "retop uses Firebase Cloud Messaging (FCM) to deliver app announcements. On every app start it obtains an FCM registration token and subscribes to an announcements topic. Firebase, a Google service, is the processor for these notifications, and the token is used for delivery only.",
      ],
      items: [
        "The token is stored locally and is not used for advertising, tracking, or analytics.",
        "To opt out, turn off notifications for retop in Android Settings or deny the notification permission. To remove the stored token, clear the app's data or uninstall it.",
      ],
    },
    {
      title: "Browser extension usage statistics (separate from Android)",
      paragraphs: [
        "The retop browser extension does not use Google Analytics (GA4). To count active installs accurately behind shared campus and hostel Wi-Fi networks, it sends zero-PII aggregate usage pings to retop's Cloudflare Workers and Durable Objects endpoint (retop-ops.retop-ops.workers.dev) by default.",
        "Each ping includes a randomly generated install ID (reset and cleared when you opt out or clear extension storage), browser family (Chrome, Firefox, or other), extension version, campus, cohort (2-digit batch year and branch code only), and event name (such as dashboard open, login success, sync ok, or parser error module). Raw IPs are never stored; the server hashes them with a daily rotating salt (salts purged within 2 days) and retains daily aggregate counts for 35 days.",
        "You can opt out at any time under Settings > Display & Privacy Preferences > Anonymous Usage Stats. Passwords, registration numbers, emails, phone numbers, cookies, tokens, and raw VTOP HTML are never transmitted.",
      ],
    },
    {
      title: "Analytics (Android GA4)",
      paragraphs: [
        "Release builds of the Android app may use Google Analytics (GA4) to send aggregate usage events, such as which features are opened and whether sync succeeds. Events include campus, batch, and branch dimensions and device model and OS information, so usage can be broken down in aggregate.",
        "GA4 receives no personal information from retop: no names, email addresses, registration numbers, passwords, academic records, or text you type into the app. Google is the processor for this data.",
      ],
    },
    {
      title: "Crash reports",
      paragraphs: [
        "On Android, retop asks before sending a crash report, and nothing is sent unless you confirm. In the browser extension, scrubbed crash and error reports (error class, scrubbed stack trace, screen/module name, campus, browser, and version) are enabled by default and can be turned off separately under Settings > Display & Privacy Preferences > Crash & Error Reports.",
        "All reports are scrubbed of personal information before submission and again server-side, stripping registration numbers, emails, phones, credentials, tokens, cookies, extension UUIDs, local file paths, and HTML. Reports are stored on Cloudflare Workers and Durable Objects with separate ring buffers keeping at most the latest 50 Android reports and 50 extension reports.",
      ],
    },
    {
      title: "Feedback portal",
      paragraphs: [
        "The feedback portal API behind this website is hosted on Cloudflare Workers and Durable Objects, with Cloudflare Turnstile used for bot protection on new submissions. Public feature requests, comments, and votes are visible to anyone who visits the page. Private feedback and bug reports are sent only to the developer and are not shown publicly.",
        "The portal keeps at most the latest 200 public posts and 200 private posts. New feedback, crash reports, and account lockouts may trigger an alert to the operator via Discord.",
      ],
    },
    {
      title: "Circles / sharing with friends",
      paragraphs: [
        "Timetable Circles lets you see when friends are free by sharing a timetable bundle through a QR code or link. The bundle can include your registration number, display name, semester, hostel block, class slots with course names and venues, exams, and dated commitments you chose to share.",
        "Nothing is uploaded for Circles. The data lives in the QR code or link itself, so there is no hosted file that anyone with a link could open. A friend's details enter your app only when you scan their code or import their link, and you are asked to confirm before the import.",
        "The app also gives you a bundle key that you can pass to a friend separately from the link. Share the link and key only with the person you intend. You can remove a friend in Circles at any time, and clearing the app's data resets your bundle key.",
      ],
    },
    {
      title: "On-device text recognition",
      body: "retop reads academic calendar circulars using ML Kit text recognition provided by Google Play Services. Play Services may fetch the recognition model when it is first needed. Recognition runs entirely on your device, and circular PDFs are never uploaded or sent to a server.",
    },
    {
      title: "Biometric and notification permissions",
      paragraphs: [
        "If you enable biometric lock, retop uses the Android biometric prompt to unlock the app. Biometric data is handled by the system and never leaves your device or is accessed by retop.",
      ],
      items: [
        "Notification permission: used only to show class reminders and app announcements. You can grant or deny it in Android Settings.",
        "Do Not Disturb access: used by the focus mode feature to change the phone's interruption setting while a class is in progress, and to restore it afterwards.",
        "Exact alarm access: used to fire class reminders at the correct time.",
      ],
    },
    {
      title: "Google Drive AppData restricted scope disclosure",
      paragraphs: [
        "retop requests access strictly to Google Drive's dedicated Application Data folder (spaces=appDataFolder).",
        "Zero access to personal Drive files: retop cannot, does not, and will never access, view, list, read, edit, or delete any of your personal Google Drive files, folders, photos, spreadsheets, documents, or presentations. Access is strictly sandboxed by Google Drive to only the backup file created by retop itself.",
        "Automatic and manual backup: the daily backup runs around 3:00 AM IST only while you are signed in, have a passphrase set, and have not turned it off. Every operation touches only retop's own backup file.",
      ],
    },
    {
      title: "Third-party services",
      paragraphs: [
        "retop uses a small set of third-party services to deliver features: Google Drive for backups, Google Sign-In for connecting backups, Google Calendar for optional one-way sync, Firebase Cloud Messaging for announcements, Google Analytics (GA4) for aggregate usage events in release builds, Firebase Hosting for this website, Cloudflare Workers, Durable Objects, and Turnstile for the feedback portal API, bot protection, and crash reports, Discord for operator alerts, Google Play Services for on-device text recognition, Google Play's In-App Update and Install Referrer libraries, and VTOP for your academic data.",
        "Analytics and crash reporting are limited as described above: GA4 receives no personal information, and crash reports are sent only with your consent and after scrubbing. Your academic records are not sold, and the services above receive data only for the features you enable.",
      ],
    },
    {
      title: "Google API Services User Data Policy compliance",
      body: "retop's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements (https://developers.google.com/terms/api-services-user-data-policy).",
    },
    {
      title: "Zero data selling, advertising, or AI training",
      items: [
        "Zero sale of data: retop does not sell, rent, monetize, or trade any personal data, academic data, or Google user data under any circumstances.",
        "Zero advertising: retop contains no advertisements or tracking pixels. Google user data is never used for serving advertisements or behavioral retargeting.",
        "Zero AI/ML training: retop does not use Google user data or academic data to train, fine-tune, or develop artificial intelligence (AI) or machine learning (ML) models.",
        "Limited transfers: retop shares data only with the services needed for features you enable. Backup data travels directly between your device and Google's official Drive API endpoints (https://www.googleapis.com/drive/v3/).",
        "Limited analytics and crash reporting: release builds may send aggregate, no-PII usage events to GA4, and crash reports are sent only with your consent, after scrubbing, with only the latest 50 kept. Firebase Cloud Messaging stores a token for notifications only.",
      ],
    },
    {
      title: "Data retention, control, and deletion",
      paragraphs: [
        "Your data stays until you delete it. You can manage each copy as follows:",
      ],
      items: [
        "Cloud backups: kept in your Google Drive AppData folder until you delete them with Delete Cloud Backup in Settings or in Google Drive.",
        "Local academic and laundry data: kept on your device until you clear the app's storage or uninstall it.",
        "FCM token: kept locally until you clear the app's data or uninstall it. You can stop notifications in Android Settings.",
        "Calendar events created by sync: kept in your Google Calendar until you delete them there. Turning sync off stops future changes but does not remove existing events.",
        "Circles data: friends you added and your bundle key are kept on your device until you remove the friend or clear the app's data.",
        "Circular text cache: extracted events are kept on your device until you clear the app's data.",
        "Google access: revoke retop at any time at https://myaccount.google.com/permissions by selecting Remove Access.",
        "Analytics: aggregate GA4 events are retained by Google under Google's retention settings and contain no personal information.",
        "Browser extension usage stats: daily aggregate records are purged after 35 days on Cloudflare, and daily salts within 2 days. Turn off Anonymous Usage Stats in Settings to stop pings and clear the stored random install ID.",
        "Crash reports: at most the latest 50 scrubbed Android reports (consent-based) and 50 scrubbed extension reports (opt-out in Settings) are kept separately on Cloudflare.",
        "Feedback portal: at most the latest 200 public posts and 200 private posts are kept on Cloudflare. Contact the developer to request removal of a post you submitted.",
      ],
    },
    {
      title: "Your rights and children's privacy",
      paragraphs: [
        "You can access, correct, export, or delete your data at any time using the controls in the app or on your device, and you can revoke Google access as described above.",
        "retop is not directed at children under 13, and we do not knowingly collect personal data from them. If you believe a child has provided data, contact us and we will remove it.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "All network communications between retop and university servers, as well as between retop and Google Drive APIs, are protected with Transport Layer Security (TLS/HTTPS). retop never includes your VTOP portal password or session credentials in any cloud backup.",
        "Backups are encrypted on your device before upload, and stored values are encrypted with a hardware-backed Android Keystore key. Biometric unlock stays local to the device. Android's own backup and device transfer are set to exclude credentials, databases, and local files, so OS-level copies do not carry your academic data.",
      ],
    },
    {
      title: "No affiliation with VIT",
      body: "retop is an independent community project. It is not affiliated with, endorsed by, or connected to Vellore Institute of Technology. VTOP is a registered trademark of Vellore Institute of Technology.",
    },
    {
      title: "Contact and inquiries",
      paragraphs: [
        "The data controller for retop is the independent developer who publishes and maintains the project. For questions about this policy, your data, or to raise a privacy grievance, including from users in India, write to devs.kreativ@gmail.com. You can also open an issue at https://github.com/lavan8t/retop.",
      ],
    },
  ],
};


export const termsCopy = {
  title: "Terms of use",
  lastUpdated: "Revision from November 20, 2026.",
  sections: [
    {
      title: "Definitions",
      items: [
        "retop: the browser extension, Android app, and website.",
        "Website: the getretop.web.app domain hosting this documentation.",
        "Academic data: the timetable, marks, attendance, and campus records you fetch from VTOP.",
      ],
    },
    {
      title: "Who may use retop / eligibility",
      body: "retop is for students using their own university accounts for their own academic work. You must be at least 13 years old and follow your institute's rules.",
    },
    {
      title: "No retop account",
      body: "Using retop does not create a retop account. Google Sign-In is used only to connect optional cloud backup, and retop never handles your Google password.",
    },
    {
      title: "Software license",
      body: "retop is open source under its repository license. You may inspect, fork, and build the code yourself.",
    },
    {
      title: "Acceptable use",
      body: "Use retop only for lawful, personal academic purposes. Do not misuse it to scrape, disrupt, or gain unauthorized access to university systems or another person's data.",
    },
    {
      title: "Your data and backups",
      body: "Your academic data is stored on your device. Optional Google Drive backup is encrypted with a passphrase you choose and runs daily around 3:00 AM IST by default unless you turn it off in Settings. You control your backups and can delete them at any time. See the Privacy Policy for details.",
    },
    {
      title: "Third-party services",
      body: "retop relies on Google Drive and Google Sign-In for backups, Firebase Cloud Messaging for notifications, Google Calendar for optional one-way sync, Google Play Services for on-device text recognition, Google Play's In-App Update and Install Referrer libraries, and VTOP for academic data. These services are governed by their own terms.",
    },
    {
      title: "Disclaimer of warranty",
      body: "retop is provided as is, without warranty of any kind. You assume full responsibility for using it alongside your university account.",
    },
    {
      title: "Limitation of liability",
      body: "In no event, unless required by applicable law, will the maintainers be liable for any damages or disruptions arising from your use of the software.",
    },
    {
      title: "Trademark and no affiliation with VIT",
      body: "retop is an independent community project, not affiliated with, endorsed by, or sponsored by Vellore Institute of Technology. VTOP is a registered trademark of Vellore Institute of Technology. References to VIT and VTOP exist only to describe compatibility.",
    },
    {
      title: "Changes to terms",
      body: "We may update these terms when releasing new capabilities. The current version is published at https://getretop.web.app/terms/. Continuing to use retop confirms your agreement with updated terms.",
    },
    {
      title: "Governing law and contact",
      body: "These terms are governed by the laws of India. Questions can be sent to devs.kreativ@gmail.com or raised at https://github.com/lavan8t/retop.",
    },
  ],
};
