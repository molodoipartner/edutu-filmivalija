// Loen filmi ID lingist, et lehe värskendamisel jääks tulemus samaks.
const params = new URLSearchParams(window.location.search);
const message = document.querySelector("#message");
const film = films.find(item => item.id === params.get("film"));

if (film) {
    message.textContent = "Sinu vastuste põhjal valitud film.";

    const card = document.querySelector("#film-card").content.cloneNode(true);
    const poster = card.querySelector("img");
    poster.src = "images/" + film.id + ".jpg";
    poster.alt = "Filmi „" + film.title + "“ plakat";
    card.querySelector("h2").textContent = film.title;
    card.querySelector(".details").textContent = [film.year, film.genre, ...film.moods].join(" · ");
    card.querySelector(".description").textContent = film.description;
    card.querySelector(".tags").textContent = "Teemad: " + film.tags.join(", ");
    let matches;
    try {
        matches = JSON.parse(sessionStorage.getItem("filmivalik"));
    } catch {
        // Kohaliku HTML-faili avamisel võib brauser salvestusruumi piirata.
    }
    if (!Array.isArray(matches) || !matches.includes(film.id)) {
        // Otse lingist tulles lähtun avatud filmi meeleoludest.
        matches = films.filter(item => item.moods.some(mood => film.moods.includes(mood)))
                       .map(item => item.id);
    }
    if (matches.length > 1) {
        const next = matches[(matches.indexOf(film.id) + 1) % matches.length];
        const link = card.querySelector(".alternative");
        link.href = "tulemus.html?" + new URLSearchParams({ film: next });
        link.hidden = false;
    }
    message.after(card);
} else if (params.has("film")) {
    message.textContent = "Seda filmi kataloogis ei ole. Uue soovituse saad küsimustikust.";
}
