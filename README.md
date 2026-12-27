# Smart Event Manager

A responsive, browser-only campus event registration prototype. Search and filter sample events, register for an event, view saved registrations and countdowns, switch themes, and leave local feedback.

## Run
No framework, API keys or database needed. Use Python 3:
```sh
python -m http.server 8080
```
Open http://localhost:8080. Use fictional participant details. The sample event catalogue is illustrative, not a live event calendar.

## Privacy and limitations
Registrations and feedback remain in this browser's local storage. This demo does not send registrations to an organizer, create accounts or provide real authentication. Use the dashboard's clear button or clear browser site data to delete registrations. Do not enter real passwords.

## Checks
```sh
node --check js/script.js
node --test tests/*.test.cjs
```
