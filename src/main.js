import axios from "axios";
// ===============================
// 1. HTML Elements
// ===============================
const currentTime = document.getElementById("currentTime");
const currentDate = document.getElementById("currentDate");
const citySelect = document.getElementById("citySelect");

const fajrTime = document.getElementById("fajrTime");
const dhuhrTime = document.getElementById("dhuhrTime");
const asrTime = document.getElementById("asrTime");
const sunriseTime = document.getElementById("sunriseTime");
const ishaTime = document.getElementById("ishaTime");
const maghribTime = document.getElementById("maghribTime");

const selectedLocation = document.getElementById("selectedLocation");
const prayerDate = document.getElementById("prayerDate");

let nextPrayerName = document.getElementById("nextPrayerName");
let nextPrayerArabic = document.getElementById("nextPrayerArabic");
let nextPrayerTime = document.getElementById("nextPrayerTime");

const remainingTime = document.getElementById("remainingTime");
document.getElementById("footerYear").textContent = new Date().getFullYear();

const errorMessage = document.getElementById("errorMessage");

let prayerTimerInterval = null;
// ===============================
// 2. Data
// ===============================
const cities = [
    { city: "Amman", country: "Jordan" },
    { city: "Mecca", country: "Saudi Arabia" },
    { city: "Medina", country: "Saudi Arabia" },
    { city: "Cairo", country: "Egypt" },
    { city: "Istanbul", country: "Turkey" },
];

// ===============================
// 3. Functions
// ===============================
function updateDateTime() {
    const now = new Date();
    let time = now.toLocaleTimeString();
    let date = now.toLocaleDateString();

    currentTime.textContent = time;
    currentDate.textContent = date;
}

function fillCitiesSelect() {
    for (let i = 0; i < cities.length; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = `${cities[i].city} , ${cities[i].country}`;
        citySelect.appendChild(option);
    }
}

function handleCityChange() {
    let newIndex = citySelect.value;

    if (newIndex === "") {
        return;
    }

    let newCity = cities[newIndex];

    getPrayerTimes(newCity.city, newCity.country);
    displaySelectedLocation(newCity.city, newCity.country);
}
citySelect.addEventListener("change", handleCityChange);

function getPrayerTimes(city, country) {
    let url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=3`;

    axios
        .get(url)
        .then((response) => {
            if (errorMessage) {
                errorMessage.classList.add("hidden");
            }

            let timings = response.data.data.timings;
            displayPrayerTimes(timings);

            let prayerList = buildPrayerList(timings);
            startPrayerCountdown(prayerList);

            displayPrayerDate(response.data.data.date.readable);
        })
        .catch((error) => {
            if (errorMessage) {
                errorMessage.classList.remove("hidden");
            }

            console.error(error);
        });
}

function displayPrayerTimes(timings) {
    fajrTime.textContent = timings.Fajr;
    sunriseTime.textContent = timings.Sunrise;
    dhuhrTime.textContent = timings.Dhuhr;
    asrTime.textContent = timings.Asr;
    maghribTime.textContent = timings.Maghrib;
    ishaTime.textContent = timings.Isha;
}

function displaySelectedLocation(city, country) {
    selectedLocation.textContent = `${city}, ${country}`;
}

function displayPrayerDate(date) {
    if (prayerDate) {
        prayerDate.textContent = date;
    }
}

function buildPrayerList(timings) {
    let list = [
        { name: "Fajr", arabic: "الفجر", time: timings.Fajr },
        { name: "Sunrise", arabic: "الشروق", time: timings.Sunrise },
        { name: "Dhuhr", arabic: "الظهر", time: timings.Dhuhr },
        { name: "Asr", arabic: "العصر", time: timings.Asr },
        { name: "Maghrib", arabic: "المغرب", time: timings.Maghrib },
        { name: "Isha", arabic: "العشاء", time: timings.Isha }
    ]
    return list;
}

function convertTimeToMinutes(time) {
    let cleanTime = time.slice(0, 5);
    let parts = cleanTime.split(":");

    let hours = Number(parts[0]);
    let minutes = Number(parts[1]);

    return hours * 60 + minutes;
}

function getCurrentTimeInMinutes() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    return hours * 60 + minutes;
}

function getNextPrayer(prayerList) {
    let currentMinutes = getCurrentTimeInMinutes();

    for (let i = 0; i < prayerList.length; i++) {
        let prayerMinutes = convertTimeToMinutes(prayerList[i].time);

        if (prayerMinutes > currentMinutes) {
            return prayerList[i];
        }
    }

    return prayerList[0];
}

function getRemainingSeconds(nextPrayer) {
    const now = new Date();

    let cleanTime = nextPrayer.time.slice(0, 5);
    let parts = cleanTime.split(":");

    let prayerHour = Number(parts[0]);
    let prayerMinute = Number(parts[1]);

    let prayerDateTime = new Date();
    prayerDateTime.setHours(prayerHour);
    prayerDateTime.setMinutes(prayerMinute);
    prayerDateTime.setSeconds(0);

    // إذا الصلاة خلصت اليوم، معناها الصلاة الجاية بكرا
    if (prayerDateTime <= now) {
        prayerDateTime.setDate(prayerDateTime.getDate() + 1);
    }

    let difference = prayerDateTime - now;

    return Math.floor(difference / 1000);
}

function formatRemainingTime(totalSeconds) {
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
}

function highlightNextPrayer(nextPrayerName) {
    let cards = document.querySelectorAll(".prayer-card");

    cards.forEach((card) => {
        card.classList.remove(
            "border-yellow-400",
            "bg-yellow-400/10",
            "shadow-2xl",
            "shadow-yellow-400/20",
            "-translate-y-2"
        );

        if (card.dataset.prayerCard === nextPrayerName) {
            card.classList.add(
                "border-yellow-400",
                "bg-yellow-400/10",
                "shadow-2xl",
                "shadow-yellow-400/20",
                "-translate-y-2"
            );
        }
    });
}

function startPrayerCountdown(prayerList) {
    if (prayerTimerInterval) {
        clearInterval(prayerTimerInterval);
    }

    function updateCountdown() {
        let nextPrayer = getNextPrayer(prayerList);

        displayNextPrayer(nextPrayer);
        highlightNextPrayer(nextPrayer.name);

        let remainingSeconds = getRemainingSeconds(nextPrayer);
        remainingTime.textContent = formatRemainingTime(remainingSeconds);
    }

    updateCountdown();

    prayerTimerInterval = setInterval(updateCountdown, 1000);
}

function displayNextPrayer(nextPrayer) {
    nextPrayerName.textContent = nextPrayer.name;
    nextPrayerArabic.textContent = nextPrayer.arabic;
    nextPrayerTime.textContent = nextPrayer.time;
}

// ===============================
// 4. Start App
// ===============================
updateDateTime()
setInterval(updateDateTime, 1000);

fillCitiesSelect();

citySelect.value = 0;
getPrayerTimes(cities[0].city, cities[0].country);
displaySelectedLocation(cities[0].city, cities[0].country);