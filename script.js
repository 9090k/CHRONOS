
/* =================================
   CHRONOS — JAVASCRIPT
================================= */

// =================================
// 1. LUOGHI DELLA MAPPA
// =================================

const places = [

    // MONUMENTI PRESENTI NEL SITO

    {
        name: "Colosseo",
        city: "Roma, Italia",
        type: "monument",
        lat: 41.8902,
        lng: 12.4922,
        targetId: "colosseo"
    },
    {
        name: "Torre Eiffel",
        city: "Parigi, Francia",
        type: "monument",
        lat: 48.8584,
        lng: 2.2945,
        targetId: "torre-eiffel"
    },
    {
        name: "Acropoli",
        city: "Atene, Grecia",
        type: "monument",
        lat: 37.9715,
        lng: 23.7257,
        targetId: "acropoli"
    },

    // MUSEI PRESENTI NEL SITO

    {
        name: "Musée du Louvre",
        city: "Parigi, Francia",
        type: "museum",
        lat: 48.8606,
        lng: 2.3376,
        targetId: "louvre"
    },

    // MUSEI PRESENTI SOLO NELLA MAPPA

    {
        name: "British Museum",
        city: "Londra, Regno Unito",
        type: "museum",
        lat: 51.5194,
        lng: -0.1270,
        description: "Uno dei più importanti musei dedicati alla storia e alle culture del mondo.",
        website: "https://www.britishmuseum.org/"
    },
    {
        name: "Musei Vaticani",
        city: "Città del Vaticano",
        type: "museum",
        lat: 41.9065,
        lng: 12.4536,
        description: "Un vasto complesso museale che custodisce capolavori artistici di diverse epoche.",
        website: "https://www.museivaticani.va/"
    },
    {
        name: "Museo del Prado",
        city: "Madrid, Spagna",
        type: "museum",
        lat: 40.4138,
        lng: -3.6921,
        description: "Celebre museo che conserva grandi capolavori della pittura europea.",
        website: "https://www.museodelprado.es/"
    },
    {
        name: "Galleria degli Uffizi",
        city: "Firenze, Italia",
        type: "museum",
        lat: 43.7678,
        lng: 11.2553,
        description: "Uno dei musei più importanti al mondo per l'arte del Rinascimento.",
        website: "https://www.uffizi.it/"
    },
    {
        name: "Rijksmuseum",
        city: "Amsterdam, Paesi Bassi",
        type: "museum",
        lat: 52.3600,
        lng: 4.8852,
        description: "Museo nazionale dei Paesi Bassi, famoso per la pittura olandese.",
        website: "https://www.rijksmuseum.nl/en"
    },
    {
        name: "Musée d'Orsay",
        city: "Parigi, Francia",
        type: "museum",
        lat: 48.8600,
        lng: 2.3266,
        description: "Museo dedicato soprattutto all'arte del XIX secolo e all'impressionismo.",
        website: "https://www.musee-orsay.fr/en"
    }

];


// =================================
// 2. INIZIALIZZAZIONE MAPPA
// =================================

const map = L.map("map").setView([48, 12], 4);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


// =================================
// 3. SEGNAPOSTO
// =================================

let markers = [];

let currentFilter = "all";

let currentLanguage = "it";


function displayPlaces(filter = "all", search = "") {

    // Rimuove i vecchi segnaposto
    markers.forEach(marker => map.removeLayer(marker));

    markers = [];

    places.forEach(place => {

        const matchesFilter =
            filter === "all" || place.type === filter;

        const searchText =
            (place.name + " " + place.city).toLowerCase();

        const matchesSearch =
            searchText.includes(search.toLowerCase());

        if (!matchesFilter || !matchesSearch) {
            return;
        }

        // Crea il segnaposto
        const marker = L.marker([place.lat, place.lng])
            .addTo(map);

        // Tipo di luogo tradotto
        const typeLabel = place.type === "monument"
            ? (currentLanguage === "it" ? "MONUMENTO" : "MONUMENT")
            : (currentLanguage === "it" ? "MUSEO" : "MUSEUM");

        // Popup per i luoghi senza scheda nel sito
        if (!place.targetId) {

            const description = place.description || "";

            const websiteLink = place.website
                ? `<br><a href="${place.website}" target="_blank" rel="noopener noreferrer">
                    ${currentLanguage === "it" ? "Visita il sito ufficiale" : "Visit official website"} ↗
                   </a>`
                : "";

            marker.bindPopup(`
                <strong>${place.name}</strong><br>
                ${place.city}<br>
                <small>${typeLabel}</small>
                <p>${description}</p>
                ${websiteLink}
            `);

        } else {

            // Popup per i luoghi presenti anche nella pagina
            marker.bindPopup(`
                <strong>${place.name}</strong><br>
                ${place.city}<br>
                <small>${typeLabel}</small><br>
                <span>${currentLanguage === "it"
                    ? "Vai alla scheda del sito"
                    : "Go to website section"}</span>
            `);

            // Cliccando sul segnaposto si raggiunge la scheda
            marker.on("click", () => {

                const target = document.getElementById(place.targetId);

                if (target) {

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }

            });

        }

        markers.push(marker);

    });

}


// =================================
// 4. MOSTRA TUTTI I LUOGHI
// =================================

displayPlaces();


// =================================
// 5. FILTRI
// =================================

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        const search = document.getElementById("search-input").value;

        displayPlaces(currentFilter, search);

    });

});


// =================================
// 6. RICERCA
// =================================

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", () => {

    displayPlaces(
        currentFilter,
        searchInput.value
    );

});


// =================================
// 7. CAMBIO LINGUA ITALIANO / INGLESE
// =================================

const languageButton =
    document.getElementById("language-button");

languageButton.addEventListener("click", () => {

    currentLanguage =
        currentLanguage === "it" ? "en" : "it";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-it][data-en]")
        .forEach(element => {

            element.innerHTML =
                element.dataset[currentLanguage];

        });

    languageButton.textContent =
        currentLanguage === "it" ? "IT / EN" : "EN / IT";

    searchInput.placeholder =
        currentLanguage === "it"
            ? "Cerca un monumento, una città..."
            : "Search for a monument, a city...";

    filterButtons[0].textContent =
        currentLanguage === "it" ? "Tutti" : "All";

    filterButtons[1].textContent =
        currentLanguage === "it" ? "Monumenti" : "Monuments";

    filterButtons[2].textContent =
        currentLanguage === "it" ? "Musei" : "Museums";

    // Aggiorna i popup della mappa
    displayPlaces(currentFilter, searchInput.value);

});


// =================================
// 8. SCORRIMENTO MORBIDO
// =================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =================================
// 9. MESSAGGIO DI CONTROLLO
// =================================

console.log("CHRONOS is ready! Map updated successfully.");
