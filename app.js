const generateBtn = document.getElementById("generate");
const doneBtn = document.getElementById("done");
const skipBtn = document.getElementById("skip");
const challengeText = document.getElementById("challenge-text");
const streakEl = document.getElementById("streak");
const pointsEl = document.getElementById("points");

const challenges = [
    "Read 10 pages of a book",
    "Do 40 push-ups at home",
    "Meditate for 10 minutes",
    "Learn 5 new words in English",
    "Practice 15 minutes of coding",
    "Stretch for 10 minutes",
    "Plan tomorrow's tasks",
    "Clean your room",
    "Do 50 squats",
    "Drink 2 liters of water",
    "Organize your files",
    "Draw or doodle for 10 minutes",
    "Do a 1-minute plank",
    "summarize a new lesson",
    "Practice typing 10 minutes",
    "Do 50 abs exercise",
    "Do homework for 90 minutes",
    "Practice a foreign language",
    "Write a to-do list",
    "Listen to a podcast episode",
    "Organize your backpack",
    "Stretch arms and legs",
    "Do 25 squats",
    "Review math problems",
    "Clean computer desk",
    "Write down your goals",
    "Listen to classical music for 10 minutes",
    "Review study notes",
    "Practice coding algorithm",
    "Do 15 squats",
    "Stretch for 5 minutes",
    "Do 20 push-ups",
    "Read an article about science",
    "Practice mental math",
    "Plan tomorrow's workout",
    "Practice foreign language phrases",
    "Review a textbook chapter",
    "Write a short essay",
    "Do push-ups until fatigue",
    "Practice 15 minutes of typing",
    "Do 15 squats",
    "Clean your desk",
    "Learn a new recipe",
    "Plan a healthy snack",
    "Review flashcards",
    "Do 20 push-ups",
    "Write down 3 daily goals",
    "Practice drawing faces",
    "Stretch shoulders",
    "Practice math problems",
    "Write a gratitude list",
    "Review yesterday's notes",
    "Do 30 squats",
    "Practice coding challenge",
    "Plan your week",
    "Practice speed reading",
    "Clean your workspace",
    "Read a chapter of a book",
    "Practice foreign language",
    "Stretch arms",
    "Do 20 squats",
    "Organize study area",
    "Practice mental math",
    "Plan tomorrow's schedule",
];

function getToday() {
    return new Date().toISOString().split("T")[0];
}

function loadData() {
    return JSON.parse(localStorage.getItem("daily-challenge") || "{}");
}

function saveData(data) {
    localStorage.setItem("daily-challenge", JSON.stringify(data));
}

function updateUI() {
    const data = loadData();
    streakEl.textContent = data.streak || 0;
    pointsEl.textContent = data.points || 0;
    challengeText.textContent = data.challenge || "Click 'Generate' to get today's challenge";
}

function generateChallenge() {
    const today = getToday();
    const data = loadData();

    if (!data.rerolls) data.rerolls = 0;
    if (data.date === today && data.challenge && !data.completed) {
        // reroll counts -1
        data.points = (data.points || 0) - 1;
        data.rerolls += 1;
        if (data.rerolls >= 3) {
            data.points -= 1;
            data.rerolls = 0;
        }
    } else {
        data.rerolls = 0;
        data.date = today;
        data.completed = false;
    }

    data.challenge = challenges[Math.floor(Math.random() * challenges.length)];

    saveData(data);
    updateUI();
}

function markDone() {
    const data = loadData();
    if (!data.challenge || data.completed) return;

    data.completed = true;
    data.streak = (data.streak || 0) + 1;
    data.points = (data.points || 0) + 1;

    saveData(data);
    updateUI();
}

function skipChallenge() {
    const data = loadData();
    if (!data.challenge) return;

    if (!data.completed) {
        data.points = (data.points || 0) - 1;
        data.streak = 0;
    }

    data.completed = false;
    saveData(data);
    updateUI();
}

generateBtn.onclick = generateChallenge;
doneBtn.onclick = markDone;
skipBtn.onclick = skipChallenge;

window.onload = updateUI;
