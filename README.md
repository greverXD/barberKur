# Barber

Barber Booking App is a web application for booking barber services, built with Vue 3 and Pinia. Users pick services, a barber, a date and a time, and then confirm the booking. The app supports Russian and English and has an admin section for managing barbers and services. Data is stored in localStorage, so the app works without a backend.

![Barber booking app demo](./About.gif)

## Features

- **Barber selection:** browse barbers, view their profiles, ratings and reviews.
- **Service selection:** a list of services with duration and price.
- **Calendar and time slots:** pick a date and time based on the barber's schedule.
- **Booking confirmation:** contact details (email, phone, name) with validation of required fields.
- **Multilingual:** Russian and English via vue-i18n; the chosen language is saved in localStorage.
- **Reviews:** rate barbers from 1 to 5 stars and leave a comment, shown on the barber's profile.
- **Admin features:**
  - add, edit and delete barbers and their schedules;
  - manage services (name, duration, description, price).
- **Responsive layout:** works on phones, tablets and desktop.

## Tech stack

Vue 3 · Vue Router · Pinia · vue-i18n · Tailwind CSS 4 · Vite

## Getting started

```sh
npm install
npm run dev
npm run build
```

https://grever-barber.netlify.app/
