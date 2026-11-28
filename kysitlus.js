const form = document.querySelector("#filmiklusitlus");
const progress = document.querySelector("#quiz-progress");
const modeSelect = form.elements.ai;
const modelHelp = document.querySelector("#recommendation-help");
const submitButton = form.querySelector('button[type="submit"]');
const defaultLabel = submitButton.textContent;
const questionCount = form.querySelectorAll("input[required]").length;

// Annan mõlemale vastuses olevale meeleolule punkti. Viigi korral loosin filmi parimate seast.
function chooseFilm(answers, excludedId) {
    const votes = {};
    for (const answer of Object.values(answers)) {
        for (const mood of answer.split(",")) {
            votes[mood] = (votes[mood] || 0) + 1;
        }
    }

    let bestScore = -1;
    let bestFilms = [];
    for (const film of films) {
        if (film.id === excludedId) continue;
        const score = film.moods.reduce((sum, mood) => sum + (votes[mood] || 0), 0);
        if (score > bestScore) {
            bestScore = score;
            bestFilms = [];
        }
        if (score === bestScore) bestFilms.push(film);
    }
    return bestFilms[Math.floor(Math.random() * bestFilms.length)];
}

// Saadan päringu meie serveri kaudu, et OpenRouteri võti jääks ainult serverisse.
async function askModel(answers, model) {
    const response = await fetch("https://edutu-filmivalija-ai-artur.fly.dev/browser/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, model }),
        signal: AbortSignal.timeout(45000)
    });
    if (!response.ok) throw new Error("Soovitust ei saanud küsida.");

    const result = await response.json();
    // Kontrollin filmi ID-d ka siin, sest kaardi ja plakati võtan brauseri kataloogist.
    if (result.model !== model || !films.some(film => film.id === result.film) ||
        typeof result.reason !== "string" || !result.reason.trim() || result.reason.length > 500) {
        throw new Error("Vigane soovitus.");
    }
    return result;
}

function updateProgress() {
    const answered = form.querySelectorAll("input:checked").length;
    progress.textContent = `Vastatud ${answered} / ${questionCount}.`;
}

function updateModelHelp() {
    modelHelp.hidden = modeSelect.value === "offline";
    if (modelHelp.hidden) modeSelect.removeAttribute("aria-describedby");
    else modeSelect.setAttribute("aria-describedby", modelHelp.id);
}

form.addEventListener("change", updateProgress);
modeSelect.addEventListener("change", updateModelHelp);

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const { ai: model, ...answers } = Object.fromEntries(new FormData(form));
    const result = new URLSearchParams();
    if (model !== "offline") {
        // Lukustan nupu vastuse ootamise ajaks, et topeltklõps ei tekitaks kahte tasulist päringut.
        submitButton.disabled = true;
        submitButton.textContent = "Ootan soovitust…";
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
    // Teise filmi valin samade vastuste põhjal kohapeal, et mudelilt poleks vaja uuesti küsida.
    const alternative = chooseFilm(answers, result.get("film"));
    if (alternative) result.set("alternative", alternative.id);
    window.location.assign("tulemus.html?" + result);
});

// Tagasi tulles teen nupu uuesti aktiivseks, sest brauser võib taastada selle ooteoleku.
window.addEventListener("pageshow", () => {
    submitButton.disabled = false;
    submitButton.textContent = defaultLabel;
    updateProgress();
    updateModelHelp();
});
