const form = document.querySelector("#filmiklusitlus");
const progress = document.querySelector("#quiz-progress");
const questionCount = form.querySelectorAll("input[required]").length;

function findMatches(answers) {
    const votes = {};
    for (const answer of answers) {
        for (const mood of answer.split(",")) {
            votes[mood] = (votes[mood] || 0) + 1;
        }
    }

    const matches = [];
    for (const film of films) {
        let score = 0;
        for (const mood of film.moods) {
            score += votes[mood] || 0;
        }
        if (score > 0) {
            matches.push({ id: film.id, score, tie: Math.random() });
        }
    }
    // Panen parimad vasted ette. Võrdsete punktidega filmide järjekorra loosin ühe korra.
    matches.sort((a, b) => b.score - a.score || a.tie - b.tie);
    return matches.map(match => match.id);
}

function updateProgress() {
    const answered = form.querySelectorAll("input:checked").length;
    progress.textContent = `Vastatud ${answered} / ${questionCount}.`;
}

form.addEventListener("change", updateProgress);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = Array.from(new FormData(form).values());
    const matches = findMatches(answers);
    // Hoian selle ankeedi filmid samal vahelehel. Linki läheb ainult valitud filmi ID.
    try {
        sessionStorage.setItem("filmivalik", JSON.stringify(matches));
    } catch {
        // Kui brauser salvestamist ei luba, saab esimese filmi ikkagi avada.
    }
    const result = new URLSearchParams({ film: matches[0] });
    window.location.assign("tulemus.html?" + result);
});

window.addEventListener("pageshow", updateProgress);
