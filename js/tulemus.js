// Loen filmi ID lingist, et lehe värskendamisel jääks tulemus samaks.
const parameetrid = new URLSearchParams(window.location.search);

const teade = document.querySelector("#teade");

const film = filmid.find(f => f.id === parameetrid.get("film"));

if (film) {
    teade.textContent = "Sinu vastuste põhjal valitud film.";



    // Täidan HTML-is oleva kaardimalli koopia. Valmis kaardi lisan lehele allpool.
    const kaart = document.querySelector("#filmikaart").content.cloneNode(true);
    const plakat = kaart.querySelector("img");
    plakat.src = "pildid/" + film.id + ".jpg";
    plakat.alt = "Filmi „" + film.pealkiri + "“ plakat";
    kaart.querySelector("h2").textContent = film.pealkiri;
    kaart.querySelector(".andmed").textContent = [film.aasta, film.zanr, ...film.meeleolud].join(" · ");
    kaart.querySelector(".kirjeldus").textContent = film.kirjeldus;
    kaart.querySelector(".marksonad").textContent = "Teemad: " + film.marksonad.join(", ");


    // Järgmise soovituse jaoks loen siit filmide järjekorra, mille ankeedi lehel salvestasin.
    let sobivad;
    try {
        sobivad = JSON.parse(sessionStorage.getItem("filmivalik"));
    } catch {
        // Kohaliku HTML faili avamisel võib brauser salvestusruumi piirata.
    }
    if (!Array.isArray(sobivad) || !sobivad.includes(film.id)) {
        // Kui selle filmi valikut pole vahelehel alles, otsin teisi filme, millel on vähemalt üks sama meeleolu.
        sobivad = filmid.filter(f => f.meeleolud.some(meeleolu => film.meeleolud.includes(meeleolu)))
                        .map(f => f.id);
    }
    if (sobivad.length > 1) {
        // Viimase filmi järel lähen tagasi esimese juurde, et soovitusi saaks edasi sirvida.
        const jargmine = sobivad[(sobivad.indexOf(film.id) + 1) % sobivad.length];
        const link = kaart.querySelector(".jargmine-film");
        link.href = "tulemus.html?" + new URLSearchParams({ film: jargmine });
        link.hidden = false;
    }
    teade.after(kaart);




} else if (parameetrid.has("film")) {
    teade.textContent = "Seda filmi kataloogis ei ole. Uue soovituse saad küsimustikust.";
}
