const vorm = document.querySelector("#filmikysitlus");

const seis = document.querySelector("#vastamise-seis");

const kysimusteArv = vorm.querySelectorAll("input[required]").length;

function leiaSobivad(vastused) {
    const haaled = {};
    // Naiteks vastuse „helge,naljakas“ jagan kaheks ja annan kummalegi meeleolule ühe hääle.
    for (const vastus of vastused) {
        for (const meeleolu of vastus.split(",")) {
            haaled[meeleolu] = (haaled[meeleolu] || 0) + 1;
        }
    }
    const sobivad = [];
    for (const film of filmid) {
        let punktid = 0;
        // Liidan selle filmi meeleolude hääled kokku. Kui meeleolu vastustes ei esinenud, lisandub 0.
        for (const meeleolu of film.meeleolud) {
            punktid += haaled[meeleolu] || 0;
        }
        if (punktid > 0) {
            sobivad.push({ id: film.id, punktid, loos: Math.random() });
        }
    }
    // Panen parimad vasted ette. Võrdsete punktidega filmide jarjekorra loosin ühe korra.
    sobivad.sort((a, b) => b.punktid - a.punktid || a.loos - b.loos);
    return sobivad.map(vaste => vaste.id);
}



function uuendaSeisu() {
    const vastatud = vorm.querySelectorAll("input:checked").length;
    seis.textContent = `Vastatud ${vastatud} / ${kysimusteArv}.`;
}


// Kuulan muutusi kogu vormil nii saan uhe loenduriga jalgida kõiki viit kusimust.
vorm.addEventListener("change", uuendaSeisu);

vorm.addEventListener("submit", (sundmus) => {
    // Nupp saadab vormi. Peatan tavalise saatmise, et saaksin enne lehe avamist filmi välja valida.
    sundmus.preventDefault();
    const vastused = Array.from(new FormData(vorm).values());
    const sobivad = leiaSobivad(vastused);
    // Hoian selle ankeedi filmid samal vahelehel. Linki laheb ainult valitud filmi ID.
    try {
        sessionStorage.setItem("filmivalik", JSON.stringify(sobivad));
    } catch {
        // Kui brauser salvestamist ei luba, saab esimese filmi ikkagi avada.
    }
    const tulemus = new URLSearchParams({ film: sobivad[0] });
    window.location.assign("tulemus.html?" + tulemus);
});

// Tagasi tulles võib brauser valikud taastada. Loen need lehe naitamisel uuesti üle.
window.addEventListener("pageshow", uuendaSeisu);
