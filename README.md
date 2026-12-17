# FieldNotes — Offline Field Service Companion App for FieldKit

FieldNotes is a **local-first, offline-capable mobile companion app** for [FieldKit](https://github.com/Johnnyreyman/fieldkit). It gives technicians a simple phone-friendly way to view tickets, manage customers, and track time in the field — then sync changes back to FieldKit.

Built as a lightweight web app/PWA with an Android (Capacitor) build.

![FieldNotes mobile screenshot](docs/fieldnotes-mobile.png)

## What FieldNotes Is For

FieldNotes is designed for on-site service work where you need the essentials on your phone:

- Check assigned/active tickets
- Look up customer details
- Add notes while on the job
- Start/stop a timer or log time manually
- Create/edit/delete customers from the field
- Sync back to FieldKit when you're on Wi-Fi or back at your desk

No cloud account. No hosted backend required.

## Features

### Offline-First Mobile Workflow
- Works offline after the app/data is loaded
- Stores phone-side data locally (browser/app local storage)
- Fast, simple UI optimized for field use

### Ticket Access
- View synced tickets from FieldKit
- Search tickets
- Open ticket details and thread
- Add notes to tickets
- Log time against a ticket
- Quick timer for active work

### Customer Management (On the Phone)
- View and search customers
- Create new customers on-site
- Edit customer details
- Delete customers (syncs deletion back to FieldKit on next import; customers with invoices are protected in FieldKit)
- Quick log time/timer from a customer

### Time Tracking
- Manual time entry
- Built-in timer
- Time entries sync back to FieldKit

### Sync Options (Local / Private)
- **Syncthing folder sync** (recommended): export/import JSON through a shared folder
- **LAN sync**: connect to FieldKit's local sync server on the same Wi-Fi
- **File copy / LocalSend / USB/manual transfer** also work
- Sync payload is intentionally lightweight: **tickets, customers, and time entries**

## How Sync Works (FieldKit <-> FieldNotes)

1. In **FieldKit** (desktop), export `fieldnotes-sync.json` to a shared folder (e.g., Syncthing).
2. In **FieldNotes** (phone), tap **Sync** and import the JSON file.
3. Do field work: notes, time logs, customer edits/creates/deletes.
4. Export notes from FieldNotes (`fieldnotes-notes.json`).
5. Import notes back into FieldKit to merge changes.

You can also sync a full `*.syco` vault file and open it in FieldNotes (vault password prompt; only tickets/customers/time are loaded).

## Android App (Capacitor)

This repo includes a Capacitor Android wrapper in `mobile/`.

### Build APK (debug)

```bash
cd mobile
npm install
npm run apk
```

The debug APK is generated at:

```text
mobile/android/app/build/outputs/apk/debug/app-debug.apk
```

> You may need Android SDK/JDK/Gradle tooling installed for local builds.

## Web / PWA Version

The root app is a simple static web app (`index.html` + `manifest.json`).

- Open `index.html` in a browser (or serve the folder locally)
- On mobile, use “Add to Home Screen” for an app-like PWA experience
- Works in modern mobile browsers (Chrome/Firefox)

## Project Structure

```text
.
├── index.html          # FieldNotes web app (main UI)
├── manifest.json       # PWA manifest
├── README.md
├── BUILD_ANDROID.txt
└── mobile/             # Capacitor Android project
    ├── android/
    ├── www/            # synced web assets for mobile build
    ├── package.json
    └── sync-www.js
```

## Privacy / Data

- No cloud sync service required
- No accounts
- Data is stored locally on device
- Sync is file/LAN based and user-controlled

## Related Project

- **[FieldKit](https://github.com/Johnnyreyman/fieldkit)** — desktop field service suite (tickets, kanban, inventory, invoicing, shipping, encrypted vault)

## SEO Keywords (for discoverability)

field service mobile app, technician notes app, offline service ticket app, field technician companion app, local-first field service, repair technician time tracking app, syncthing field service workflow, capacitor android field app, FieldKit companion app, on-site service notes

## License

MIT © FieldKit project / Johnathan Reynolds
