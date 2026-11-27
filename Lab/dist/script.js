"use strict";
// Amogh Iyengar — Lab 4, Lab 7, Lab 8, Lab 9, Lab 10, Lab 11, Lab 12
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}
applyStoredTheme();
const zipInput = document.querySelector("#zip");
const zipMsg = document.querySelector("#zip-msg");
const zipPattern = /^\d{5}$/;
if (zipInput && zipMsg) {
    zipInput.addEventListener("change", function () {
        const isValidZip = zipPattern.test(zipInput.value);
        console.log(zipInput.value, isValidZip);
        zipMsg.textContent = isValidZip ? "Valid ZIP" : "Invalid ZIP";
    });
}
const studentName = "Ada";
let labsCompleted = 11;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
function updateLikeDisplay(count) {
    if (!likeCount || !likeMessage) {
        return;
    }
    likeCount.textContent = `${count} likes`;
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
function createLikeCounter() {
    let likes = Number(localStorage.getItem("likes")) || 0;
    return {
        increment() {
            likes++;
            localStorage.setItem("likes", likes.toString());
            updateLikeDisplay(likes);
        },
        getLikes() {
            return likes;
        }
    };
}
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7));
console.log(formatLikes("7"));
const counter = createLikeCounter();
updateLikeDisplay(counter.getLikes());
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        counter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
const themeBtn = document.querySelector("#theme-btn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        const newTheme = isDark ? "dark" : "light";
        localStorage.setItem("theme", newTheme);
    });
}
const goals = ["Full stack web application development", "Modern Development and deployment practices", "API design and integration", "Git"];
const goalsList = document.querySelector("#goals-list");
if (goalsList) {
    goals.forEach(function (goal) {
        const item = document.createElement("li");
        item.textContent = goal;
        goalsList.appendChild(item);
    });
}
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    if (!factDisplay) {
        return;
    }
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = (await response.json());
        factDisplay.textContent = data.fact;
        saveToStorage("lastFact", data);
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
if (factBtn) {
    factBtn.addEventListener("click", loadFact);
}
function demoPartialLocation() {
    const empty = {};
    console.log("PartialLocation with no properties at all is valid:", empty);
}
function demoFixedLocation() {
    const fixed = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    // fixed.latitude = 50;
    console.log("FixedLocation value (read-only, all three properties guaranteed present):", fixed.latitude, fixed.longitude, fixed.accuracy);
}
demoPartialLocation();
demoFixedLocation();
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
if (locationBtn && locationDisplay) {
    locationBtn.addEventListener("click", function () {
        if (!("geolocation" in navigator)) {
            locationDisplay.textContent = "Geolocation isn't supported.";
            return;
        }
        navigator.geolocation.getCurrentPosition(function (position) {
            const here = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
            };
            locationDisplay.textContent =
                `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
        }, function (error) {
            locationDisplay.textContent = "Location access was denied.";
            console.warn(error);
        });
    });
}
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
saveToStorage("savedLikes", counter.getLikes());
const loadedLikes = loadFromStorage("savedLikes");
console.log("Generic with number:", loadedLikes, typeof loadedLikes);
const lastFact = loadFromStorage("lastFact");
if (lastFact) {
    console.log("Generic with cat fact:", lastFact.fact, `(${lastFact.length} characters)`);
}
else {
    console.log("Generic with cat fact: no fact saved yet - click Get a Random Fact, then reload");
}
