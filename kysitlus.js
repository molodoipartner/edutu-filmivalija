const form = document.querySelector("#filmiklusitlus");
const progress = document.querySelector("#quiz-progress");
const statusText = progress.querySelector('[role="status"]');
const nextQuestion = progress.querySelector("a");
const submitButton = form.querySelector('button[type="submit"]');
const defaultLabel = submitButton.textContent;
const questionCount = form.querySelectorAll("input[required]").length;

// Iga vastusega saavad kaks meeleolu punkti. Viigi korral valime filmi loosiga.
function chooseFilm(answers) {
    const votes = {};
    for (const answer of Object.values(answers)) {
        for (const mood of answer.split(",")) {
            votes[mood] = (votes[mood] || 0) + 1;
        }
    }

    let bestScore = -1;
    let bestFilms = [];
    for (const film of films) {
        const score = film.moods.reduce((sum, mood) => sum + (votes[mood] || 0), 0);
        if (score > bestScore) {
            bestScore = score;
            bestFilms = [];
        }
        if (score === bestScore) bestFilms.push(film);
    }
    return bestFilms[Math.floor(Math.random() * bestFilms.length)];
}

// Päring läheb meie serveri kaudu, et OpenRouteri võti jääks serverisse.
async function askModel(answers, model) {
    const response = await fetch("https://edutu-filmivalija-ai-artur.fly.dev/browser/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, model }),
        signal: AbortSignal.timeout(45000)
    });
    if (!response.ok) throw new Error("Soovitust ei saanud küsida.");

    const result = await response.json();
    if (result.model !== model || !films.some(film => film.id === result.film) ||
        typeof result.reason !== "string" || !result.reason.trim() || result.reason.length > 500) {
        throw new Error("Vigane soovitus.");
    }
    return result;
}

function updateProgress() {
    if (submitButton.disabled) return;

    const answered = form.querySelectorAll("input:checked").length;
    const firstMissing = form.querySelector("input[required]:invalid");
    statusText.textContent = `Vastatud ${answered} / ${questionCount}.`;
    nextQuestion.hidden = !firstMissing;
    if (firstMissing) {
        nextQuestion.href = "#" + firstMissing.id;
    }
    progress.hidden = false;
}

form.addEventListener("change", updateProgress);

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const { ai: model, ...answers } = Object.fromEntries(new FormData(form));
    const result = new URLSearchParams();
    if (model !== "offline") {
        submitButton.disabled = true;
        submitButton.textContent = "Ootan soovitust…";
        statusText.textContent = "Tehisintellekt valib filmi…";
        try {
            const recommendation = await askModel(answers, model);
            result.set("film", recommendation.film);
            result.set("mode", "ai");
            result.set("model", model);
            result.set("reason", recommendation.reason);
        } catch {
            result.set("mode", "fallback");
        }
    }
    if (!result.has("film")) {
        result.set("film", chooseFilm(answers).id);
    }
    window.location.assign("tulemus.html?" + result);
});

// Tagasi tulles võib brauser taastada ankeedi koos lukustatud nupuga.
window.addEventListener("pageshow", () => {
    submitButton.disabled = false;
    submitButton.textContent = defaultLabel;
    updateProgress();
});
