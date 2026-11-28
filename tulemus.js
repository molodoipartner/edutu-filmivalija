// Loen filmi ID lingist, et lehe värskendamisel jääks tulemus samaks.
const params = new URLSearchParams(window.location.search);
const message = document.querySelector("#message");
const film = films.find(item => item.id === params.get("film"));

if (film) {
    const modelNames = {
        "openai/gpt-4.1-mini": "GPT-4.1 mini",
        "openai/gpt-4.1": "GPT-4.1",
        "openai/gpt-5.4": "GPT-5.4"
    };
    message.textContent = "Sinu vastuste põhjal valitud film.";
    if (params.get("mode") === "ai" && params.get("reason")) {
        const name = modelNames[params.get("model")] || "Tehisintellekt";
        message.textContent = name + " soovitus. " + params.get("reason").slice(0, 500);
    } else if (params.get("mode") === "fallback") {
        message.textContent = "Tehisintellekti soovitust ei saanud. Filmi valis sinu vastuste põhjal tavaline filmivalija.";
    }

    const card = document.querySelector("#film-card").content.cloneNode(true);
    const poster = card.querySelector("img");
    poster.src = "images/" + film.id + ".jpg";
    poster.alt = "Filmi „" + film.title + "“ plakat";
    card.querySelector("h2").textContent = film.title;
    card.querySelector(".details").textContent = [film.year, film.genre, ...film.moods].join(" · ");
    card.querySelector(".description").textContent = film.description;
    card.querySelector(".tags").textContent = "Teemad: " + film.tags.join(", ");
    const alternative = films.find(item => item.id === params.get("alternative"));
    if (alternative && alternative.id !== film.id) {
        const link = card.querySelector(".alternative");
        // Panen linki ainult teise filmi ID, sest mudeli põhjendus käis esimese filmi kohta.
        link.href = "tulemus.html?" + new URLSearchParams({ film: alternative.id });
        link.hidden = false;
    }
    message.after(card);
} else if (params.has("film")) {
    message.textContent = "Seda filmi kataloogis ei ole. Uue soovituse saad küsimustikust.";
}
