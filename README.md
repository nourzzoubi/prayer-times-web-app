# Prayer Times Web App

A modern, responsive prayer times web application built with **HTML**, **Tailwind CSS**, **Vanilla JavaScript**, **Axios**, and **Vite**.

The application allows users to select a city and instantly fetch accurate daily prayer times using a real prayer times API. It also displays the current date, live time, selected location, and a clean prayer schedule layout with a modern Islamic-inspired user interface.

---

## Live Demo

[View Live Demo](https://nourzzoubi.github.io/prayer-times-web-app/)

## Preview

> Add a screenshot of your project here.

```md
![Prayer Times Web App Screenshot](./screenshot.png)
```

---

## Features

* Live current time display
* Dynamic city selection
* Fetches real prayer times from API
* Displays all main prayer times:

  * Fajr
  * Sunrise
  * Dhuhr
  * Asr
  * Maghrib
  * Isha
* Responsive design for mobile, tablet, and desktop
* Modern UI built with Tailwind CSS
* API integration using Axios
* Clean JavaScript structure
* User-friendly error handling
* Professional footer section

---

## Technologies Used

* HTML5
* Tailwind CSS
* JavaScript
* Axios
* Vite
* Prayer Times API

---

## Project Structure

```txt
prayer-times-web-app/
│
├── index.html
├── package.json
├── README.md
├── .gitignore
│
└── src/
    ├── main.js
    ├── input.css
    └── output.css
```

---

## How It Works

The application sends a request to the prayer times API based on the selected city and country.
After receiving the response, it extracts the daily timings and updates the UI dynamically without refreshing the page.

Main flow:

1. User selects a city.
2. JavaScript reads the selected city data.
3. Axios sends a request to the API.
4. Prayer times are received.
5. The UI updates automatically.

---

## API

This project uses the Aladhan Prayer Times API to fetch prayer timings by city.

Example request:

```txt
https://api.aladhan.com/v1/timingsByCity?city=Amman&country=Jordan&method=3
```

---

## What I Learned

While building this project, I practiced:

* Working with real APIs
* Using Axios for HTTP requests
* Building responsive layouts with Tailwind CSS
* Organizing JavaScript code
* Handling dynamic DOM updates
* Improving user experience with loading and error states
* Preparing a project for GitHub deployment

---

## Future Improvements

* Add geolocation support
* Add more Jordanian cities
* Add dark and light mode
* Add next prayer countdown
* Add monthly prayer timetable
* Add notification reminders
* Save user’s last selected city
* Improve accessibility

---

## Author

**Nour Al-Zoubi**

Software Engineering Student
Frontend Developer in progress
GitHub: [@nourzzoubi](https://github.com/nourzzoubi)

---

## License

This project is open-source and available for learning and development purposes.
