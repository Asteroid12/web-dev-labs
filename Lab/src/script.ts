// Amogh Iyengar — Lab 4, Lab 7, Lab 8, Lab 9, Lab 10, Lab 11, Lab 12

type Theme = "light" | "dark";

function getStoredTheme(): Theme {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

function applyStoredTheme(): void {
  if (getStoredTheme() === "dark") {
    document.body.classList.add("dark");
  }
}

applyStoredTheme();

const zipInput = document.querySelector<HTMLInputElement>("#zip");
const zipMsg = document.querySelector<HTMLSpanElement>("#zip-msg");
const zipPattern: RegExp = /^\d{5}$/;

if (zipInput && zipMsg) {
  zipInput.addEventListener("change", function () {
    const isValidZip: boolean = zipPattern.test(zipInput.value);
    console.log(zipInput.value, isValidZip);
    zipMsg.textContent = isValidZip ? "Valid ZIP" : "Invalid ZIP";
  });
}

const studentName: string = "Ada";
let labsCompleted: number = 11;
let isEnrolled: boolean = false;
labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);

function getGreetingAfterDelay(): Promise<string> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("Hello from the future!");
    }, 800);
  });
}

async function showGreeting(): Promise<void> {
  const message: string = await getGreetingAfterDelay();
  console.log(message);
}

showGreeting();

const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");
const likeMessage = document.querySelector<HTMLParagraphElement>("#like-message");

function updateLikeDisplay(count: number): void {
  if (!likeCount || !likeMessage) {
    return;
  }
  likeCount.textContent = `${count} likes`;
  if (count >= 10) {
    likeMessage.textContent = "Wow, thanks for all the likes!";
  } else if (count >= 5) {
    likeMessage.textContent = "Glad you like it!";
  } else {
    likeMessage.textContent = "";
  }
}

function createLikeCounter() {
  let likes: number = Number(localStorage.getItem("likes")) || 0;

  return {
    increment(): void {
      likes++;
      localStorage.setItem("likes", likes.toString());
      updateLikeDisplay(likes);
    },
    getLikes(): number {
      return likes;
    }
  };
}

function formatLikes(value: number | string): string {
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
} else {
  console.warn("Like button or count element missing from the page");
}

const themeBtn = document.querySelector<HTMLButtonElement>("#theme-btn");
if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark: boolean = document.body.classList.contains("dark");
    const newTheme: Theme = isDark ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
  });
}

const goals: string[] = ["Full stack web application development", "Modern Development and deployment practices", "API design and integration", "Git"];
const goalsList = document.querySelector<HTMLUListElement>("#goals-list");

if (goalsList) {
  goals.forEach(function (goal: string) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
  });
}

interface CatFact {
  fact: string;
  length: number;
}

const factBtn = document.querySelector<HTMLButtonElement>("#fact-btn");
const factDisplay = document.querySelector<HTMLParagraphElement>("#fact-display");

async function loadFact(): Promise<void> {
  if (!factDisplay) {
    return;
  }
  factDisplay.textContent = "Loading...";
  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) {
      throw new Error("Server responded with an error");
    }
    const data = (await response.json()) as CatFact;
    factDisplay.textContent = data.fact;
    saveToStorage<CatFact>("lastFact", data);
  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again.";
    console.error(error);
  }
}

if (factBtn) {
  factBtn.addEventListener("click", loadFact);
}

interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

type PartialLocation = Partial<UserLocation>;
type FixedLocation = Readonly<Required<UserLocation>>;

function demoPartialLocation(): void {
  const empty: PartialLocation = {};
  console.log("PartialLocation with no properties at all is valid:", empty);
}

function demoFixedLocation(): void {
  const fixed: FixedLocation = {
    latitude: 41.88,
    longitude: -87.63,
    accuracy: 10,
  };
  // fixed.latitude = 50;
  console.log("FixedLocation value (read-only, all three properties guaranteed present):", fixed.latitude, fixed.longitude, fixed.accuracy);
}

demoPartialLocation();
demoFixedLocation();

const locationBtn = document.querySelector<HTMLButtonElement>("#location-btn");
const locationDisplay = document.querySelector<HTMLParagraphElement>("#location-display");

if (locationBtn && locationDisplay) {
  locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
      locationDisplay.textContent = "Geolocation isn't supported.";
      return;
    }

    navigator.geolocation.getCurrentPosition(function (position: GeolocationPosition) {
      const here: UserLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      locationDisplay.textContent =
        `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
    }, function (error: GeolocationPositionError) {
      locationDisplay.textContent = "Location access was denied.";
      console.warn(error);
    });
  });
}

function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

saveToStorage<number>("savedLikes", counter.getLikes());
const loadedLikes = loadFromStorage<number>("savedLikes");
console.log("Generic with number:", loadedLikes, typeof loadedLikes);

const lastFact = loadFromStorage<CatFact>("lastFact");
if (lastFact) {
  console.log("Generic with cat fact:", lastFact.fact, `(${lastFact.length} characters)`);
} else {
  console.log("Generic with cat fact: no fact saved yet - click Get a Random Fact, then reload");
}