// Detail pages for the first-party apps. Everything here describes design goals:
// the apps are under development, and the "usual phone" column is a general comparison.

export interface AppDetail {
  tagline: string;
  about: string;
  features: [string, string, string];
  diff: { topic: string; usual: string; ours: string }[];
  asks: string[];
}

export const appDetails: Record<string, AppDetail> = {
  camera: {
    tagline: "Point, shoot, and nothing else watching.",
    about:
      "A fast, simple camera for photos and video. It opens straight from the lock screen and does one job: capture. There is no account, no social layer and no background uploading.",
    features: [
      "Opens from the lock screen in one swipe",
      "Photo and video with manual focus and exposure",
      "Saves on the device first; nothing leaves unless you share it",
    ],
    diff: [
      { topic: "Camera in use", usual: "Recent Android and iOS show an indicator dot while the camera is on.", ours: "The dot is drawn by the shell, above every app, so no app can hide or cover it." },
      { topic: "Location in photos", usual: "Location tagging is often on by default or a few menus deep.", ours: "Photos are saved without location data unless you switch it on for Camera." },
      { topic: "Other apps", usual: "An app with camera permission can usually use it whenever it is open.", ours: "Apps ask each time, and access ends the moment you leave the app." },
    ],
    asks: ["Camera (each time)", "Microphone for video", "Location (off by default)"],
  },
  photos: {
    tagline: "Your library, shared only as far as you decide.",
    about:
      "Browse, organise and edit your photos and videos. Albums, search and simple edits all work on the device, so your library is never scanned to build a profile.",
    features: [
      "Albums, favourites and fast search by date and place",
      "Non-destructive edits you can undo at any time",
      "Share a single photo without exposing the rest",
    ],
    diff: [
      { topic: "Library access", usual: "Many apps ask for access to the whole library, with a limited option offered later.", ours: "There is no \"all photos\" permission. Apps only ever receive the photos you pick." },
      { topic: "Analysis", usual: "Photos are commonly analysed in the cloud for search and suggestions.", ours: "Search and grouping are designed to run on the device." },
      { topic: "Backup", usual: "Cloud backup is often prompted during setup.", ours: "Backup to Blyque Cloud is opt-in and encrypted before upload." },
    ],
    asks: ["Nothing by default", "Camera roll writes when you save"],
  },
  notes: {
    tagline: "Quick thoughts that stay where you wrote them.",
    about:
      "A calm place for text, checklists and sketches. Notes open instantly, work offline and are stored on the device. Sync is something you choose, not something you are signed up for.",
    features: [
      "Checklists, headings and quick sketches",
      "Lock individual notes with your passcode",
      "Works fully offline, search included",
    ],
    diff: [
      { topic: "Where notes live", usual: "Notes are frequently tied to a cloud account from the first launch.", ours: "Notes stay on the device until you turn sync on." },
      { topic: "Account", usual: "A sign-in is usually needed for sync and sharing.", ours: "No account is needed to use Notes at all." },
      { topic: "Other apps", usual: "Third-party apps can sometimes read note content through shared storage.", ours: "Each note is private to Notes. Other apps only receive what you share." },
    ],
    asks: ["Nothing by default"],
  },
  files: {
    tagline: "A file manager where every app has its own room.",
    about:
      "Browse what is on your device and in Blyque Cloud in one place. Because every app is sandboxed, Files shows you what you own and what each app holds, with clear controls over both.",
    features: [
      "Device and cloud storage side by side",
      "See exactly how much space each app uses",
      "Share a file or folder with a single app, once",
    ],
    diff: [
      { topic: "App storage", usual: "Apps may request broad storage access on top of their own folder.", ours: "Each app gets its own folder. Your other files are out of reach unless you share them." },
      { topic: "Visibility", usual: "App data can be hard to find or clear.", ours: "Every app's data is listed and can be cleared from one screen." },
      { topic: "Sharing", usual: "Access granted to a folder tends to last until you remove it.", ours: "Shared access is scoped to the item and can expire after use." },
    ],
    asks: ["Storage on device", "Cloud access if enabled"],
  },
  cloud: {
    tagline: "Optional storage, encrypted before it leaves.",
    about:
      "Blyque Cloud is an optional place to keep files and sync between devices. It is off until you turn it on, and your files are encrypted on the device before they are uploaded.",
    features: [
      "Choose exactly which folders sync",
      "End-to-end encryption on the device",
      "Remove everything from the cloud in one step",
    ],
    diff: [
      { topic: "Default state", usual: "Cloud backup is commonly proposed during first setup.", ours: "Cloud is off by default. Nothing syncs until you ask." },
      { topic: "Encryption", usual: "Encryption keys are often held by the provider.", ours: "Files are encrypted on your device first, so the server holds only encrypted data." },
      { topic: "Scope", usual: "Backups can be all-or-nothing.", ours: "You pick the folders, and each can be turned off separately." },
    ],
    asks: ["Network", "Files you choose to sync"],
  },
  messages: {
    tagline: "Conversations that nobody reads for ads.",
    about:
      "Send and receive messages with a clean, glass-styled interface. Conversations are stored on the device, and the app has no advertising or tracking layer behind it.",
    features: [
      "Threads, replies and attachments",
      "Quick reply from the notification",
      "Search across conversations on the device",
    ],
    diff: [
      { topic: "Message content", usual: "Content may be scanned for ads or suggestions on some services.", ours: "Messages stay on the device. Nothing reads them to target you." },
      { topic: "Notifications", usual: "Previews are often visible on the lock screen by default.", ours: "Previews are hidden on the lock screen until you unlock." },
      { topic: "Contacts", usual: "Contact access is often all-or-nothing.", ours: "Messages works with just the contacts you choose to allow." },
    ],
    asks: ["Contacts you allow", "Notifications"],
  },
  settings: {
    tagline: "Everything in one searchable place.",
    about:
      "One Settings app for Wi-Fi, display, sound, battery and privacy. Search finds any option from one box, and the Privacy page shows exactly what each app can access.",
    features: [
      "Single search across every setting",
      "One Privacy page for all permissions",
      "Controls that respond the instant you touch them",
    ],
    diff: [
      { topic: "Finding things", usual: "Options are spread across many nested menus and vendor additions.", ours: "One flat, searchable app with a consistent layout." },
      { topic: "Permissions", usual: "Permissions are managed per app, in different places.", ours: "A single Privacy page lists what every app can access and lets you switch it off." },
      { topic: "Extras", usual: "Vendor and carrier settings can add duplicate entries.", ours: "There is one Settings app and no duplicates." },
    ],
    asks: ["System-level, no third-party access"],
  },
  recorder: {
    tagline: "Record audio with a clear light on.",
    about:
      "A voice recorder for memos, meetings and ideas. Recordings are stored on the device, and the microphone is only used while you can see that it is recording.",
    features: [
      "One-tap recording with a live waveform",
      "Trim, rename and share a clip",
      "Recordings stay on the device by default",
    ],
    diff: [
      { topic: "Microphone in use", usual: "Recent Android and iOS show a microphone indicator.", ours: "An orange dot appears whenever the mic is live, drawn by the shell so apps cannot hide it." },
      { topic: "Background use", usual: "Apps can keep recording in the background if allowed.", ours: "Background recording needs a separate, visible approval." },
      { topic: "Storage", usual: "Recordings may sync to a cloud account automatically.", ours: "Recordings sync only if you turn it on for Recorder." },
    ],
    asks: ["Microphone (each time)"],
  },
  translate: {
    tagline: "Say it in another language, privately.",
    about:
      "Translate text and speech between languages. Translation is designed to run on the device, so what you type or say does not need to leave it.",
    features: [
      "Text and voice translation",
      "Downloadable language packs for offline use",
      "Conversation mode for two people",
    ],
    diff: [
      { topic: "Where it runs", usual: "Many translators send your text to a server.", ours: "Designed to translate on the device with downloaded language packs." },
      { topic: "History", usual: "Phrases are often saved to your account.", ours: "History stays on the device and is easy to clear." },
      { topic: "Offline", usual: "Offline use is usually limited or optional.", ours: "Works offline once a language pack is installed." },
    ],
    asks: ["Microphone for voice (each time)"],
  },
  tips: {
    tagline: "Learn the system without handing over anything.",
    about:
      "Short, practical guides to get the most from Blyque OS. Tips needs none of your data and works entirely offline.",
    features: [
      "Bite-sized guides by topic",
      "Searchable and fully offline",
      "New tips arrive with system updates",
    ],
    diff: [
      { topic: "Data used", usual: "Tips and suggestions can be personalised using your activity.", ours: "Tips are the same for everyone and use none of your data." },
      { topic: "Connection", usual: "Help content is often loaded from the web.", ours: "All content ships with the system and works offline." },
      { topic: "Notifications", usual: "Suggestions may push to you unprompted.", ours: "Tips never notifies you. You open it when you want it." },
    ],
    asks: ["Nothing"],
  },
  videos: {
    tagline: "Watch what you like. No profile is built.",
    about:
      "Play videos stored on the device or in your cloud. Playback is smooth, and your watch history stays with you instead of feeding a recommendation profile.",
    features: [
      "Smooth playback with gesture controls",
      "Picture-in-picture while you use other apps",
      "Resume where you left off",
    ],
    diff: [
      { topic: "Watch history", usual: "History often builds a profile used for recommendations.", ours: "History stays on the device and no profile is created." },
      { topic: "Sources", usual: "Apps tend to be tied to one store or service.", ours: "Plays your own files and cloud videos with no store behind it." },
      { topic: "Ads", usual: "Free players commonly include ads.", ours: "No ads and no tracking in the first-party player." },
    ],
    asks: ["Files you open"],
  },
  reminders: {
    tagline: "Remember the thing, not the data trail.",
    about:
      "Lists and reminders with due times, repeats and places. Everything is stored on the device, and a location reminder only asks for location access when you create one.",
    features: [
      "Lists, due dates and repeating reminders",
      "Location reminders with approximate areas",
      "Quick add from the lock screen",
    ],
    diff: [
      { topic: "Storage", usual: "Reminders usually sync through a cloud account.", ours: "Reminders stay on the device unless you choose to sync." },
      { topic: "Location", usual: "Location reminders can request always-on location.", ours: "Location is requested only when you add a place reminder." },
      { topic: "Other apps", usual: "Lists may be exposed to other apps via the account.", ours: "Private to Reminders unless you share a list." },
    ],
    asks: ["Notifications", "Location (only for place reminders)"],
  },
  podcasts: {
    tagline: "What you listen to is nobody's business.",
    about:
      "Follow shows, download episodes and listen with simple, clear controls. Your subscriptions and plays stay private, with no tracking of what you finish.",
    features: [
      "Subscribe, queue and download episodes",
      "Variable speed and sleep timer",
      "Offline playback",
    ],
    diff: [
      { topic: "Listening data", usual: "Plays and listening time can be collected and shared.", ours: "Nobody tracks your plays. Listening data stays on the device." },
      { topic: "Accounts", usual: "A service account is often required.", ours: "No account is needed to subscribe or listen." },
      { topic: "Recommendations", usual: "Feeds are ranked by what you play.", ours: "The home feed is based only on what you subscribed to." },
    ],
    asks: ["Network", "Notifications for new episodes"],
  },
  weather: {
    tagline: "Know the sky without sharing your street.",
    about:
      "Current conditions, hourly and weekly forecasts, and rain alerts. Location is used only while the app is open, and you can share just an approximate area.",
    features: [
      "Hourly and ten-day forecasts",
      "Saved cities with no location needed",
      "Rain and severe weather alerts you choose",
    ],
    diff: [
      { topic: "Location", usual: "Weather apps often ask for always-on precise location.", ours: "Used only while the app is open, and approximate by default." },
      { topic: "Tracking", usual: "Location can be passed to advertisers by some apps.", ours: "No ads and no location sharing with third parties." },
      { topic: "Saved cities", usual: "Using it well tends to require location access.", ours: "Add cities by name and use Weather with location fully off." },
    ],
    asks: ["Approximate location (while open)"],
  },
  shortcuts: {
    tagline: "Automations that can only do what you allowed.",
    about:
      "Chain actions across apps into one tap. Every shortcut runs inside the permissions you have given, so automation cannot quietly reach further than you intended.",
    features: [
      "Build flows from simple actions",
      "Run from the home screen or the lock screen",
      "Share a shortcut without sharing your data",
    ],
    diff: [
      { topic: "Permissions", usual: "Automation can inherit broad access once enabled.", ours: "A shortcut can only use what you have already allowed." },
      { topic: "Sensitive actions", usual: "Confirmation prompts vary between apps.", ours: "Sensitive actions such as sending or deleting ask again each time." },
      { topic: "Shared shortcuts", usual: "Imported automations may run without a clear review.", ours: "Imported shortcuts show every action and permission before they can run." },
    ],
    asks: ["Whatever each action needs, always visible"],
  },
  stocks: {
    tagline: "Watch the market. Keep the watchlist to yourself.",
    about:
      "Follow stocks, indices and currencies with clean charts. Your watchlist is stored on the device and is never used to profile you.",
    features: [
      "Watchlist with day, month and year charts",
      "Currency and index tracking",
      "Price alerts you set yourself",
    ],
    diff: [
      { topic: "Watchlist", usual: "Watchlists commonly sync to an account and inform ads.", ours: "Your watchlist stays on the device." },
      { topic: "Ads", usual: "Free market apps are often ad-supported.", ours: "No ads and no sponsored tickers." },
      { topic: "Account", usual: "A login is often needed to save a list.", ours: "No account is needed to keep a watchlist." },
    ],
    asks: ["Network", "Notifications for alerts you set"],
  },
  books: {
    tagline: "Read in peace. Nobody counts the pages.",
    about:
      "A reader for books and documents with comfortable typography. Your library, notes and reading habits are private to you.",
    features: [
      "Adjustable type, themes and spacing",
      "Highlights and notes that stay with the book",
      "Continue across your own files, offline",
    ],
    diff: [
      { topic: "Reading data", usual: "Reading time and progress may be sent to a store.", ours: "Your reading habits stay private and on the device." },
      { topic: "Your files", usual: "Readers often push you toward their own store.", ours: "Open your own books and documents. No store is required." },
      { topic: "Ads", usual: "Free readers can show promotions.", ours: "No ads and no promotions in the reader." },
    ],
    asks: ["Files you open"],
  },
  calendar: {
    tagline: "Your schedule, shared only on your terms.",
    about:
      "Day, week and month views with events, invites and travel time. Events live on the device, and sharing a calendar always needs your approval.",
    features: [
      "Day, week, month and agenda views",
      "Events with alerts and repeats",
      "Share a single calendar with a single person",
    ],
    diff: [
      { topic: "Event data", usual: "Events tend to live in an online account first.", ours: "Events are stored on the device and sync only if you turn it on." },
      { topic: "Access by apps", usual: "Calendar access is commonly all-or-nothing.", ours: "Apps ask for specific calendars, and you can allow only some." },
      { topic: "Sharing", usual: "Sharing links can stay active indefinitely.", ours: "Every share needs approval and can be revoked from the calendar." },
    ],
    asks: ["Notifications", "Contacts for invites you send"],
  },
  compass: {
    tagline: "Direction and elevation, with sensors only while open.",
    about:
      "A compass with bearing, coordinates and elevation. It reads location and motion sensors only while you are looking at it, then stops.",
    features: [
      "True and magnetic north",
      "Coordinates and elevation at a glance",
      "Calibrates with a simple figure-eight",
    ],
    diff: [
      { topic: "Sensor use", usual: "Sensors can keep running in the background for some apps.", ours: "Location and motion are used only while Compass is open." },
      { topic: "Location", usual: "Precise location is commonly requested up front.", ours: "Asked only when you want coordinates, and only for as long as it is open." },
      { topic: "History", usual: "Visits and routes can be logged.", ours: "Compass keeps no history of where you have been." },
    ],
    asks: ["Location (while open)", "Motion sensors (while open)"],
  },
  contacts: {
    tagline: "People you know, shared one at a time.",
    about:
      "Your address book, kept on the device. Contacts are shared with an app only when it asks, and you can allow just the people you choose.",
    features: [
      "Groups, favourites and quick search",
      "Merge duplicates safely",
      "Import and export standard files",
    ],
    diff: [
      { topic: "App access", usual: "Apps that get access often see the entire address book.", ours: "Apps must ask, and you can allow only some contacts." },
      { topic: "Storage", usual: "Contacts often sync to one online account.", ours: "Stored on the device. Sync is optional." },
      { topic: "Uploads", usual: "Some apps upload contacts to find friends.", ours: "Apps cannot read your address book in the background." },
    ],
    asks: ["Nothing by default", "Contacts you choose to share"],
  },
};
