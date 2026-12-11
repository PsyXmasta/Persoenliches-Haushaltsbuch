const apiUrl = "/api/Buchungen";

async function ladeBuchungen() {

    const response = await fetch(apiUrl);

    const buchungen = await response.json();

    const ausgewaehlterTyp =
        document.getElementById("filterTyp")?.value || "Alle";

    let gesamteEinnahmen = 0;
    let gesamteAusgaben = 0;

    buchungen.forEach(buchung => {

        if (buchung.typ === "Einnahme") {
            gesamteEinnahmen += buchung.betrag;
        }
        else {
            gesamteAusgaben += buchung.betrag;
        }
    });

    document.getElementById("gesamteEinnahmen").textContent =
        `${gesamteEinnahmen.toFixed(2)} €`;

    document.getElementById("gesamteAusgaben").textContent =
        `${gesamteAusgaben.toFixed(2)} €`;

    document.getElementById("kontostand").textContent =
        `${(gesamteEinnahmen - gesamteAusgaben).toFixed(2)} €`;

    const tabellekörper = document.getElementById("buchungenTable");

    tabellekörper.innerHTML = "";

    buchungen.forEach(buchung => {

        if (
            ausgewaehlterTyp !== "Alle" &&
            buchung.typ !== ausgewaehlterTyp
        ) {
            return;
        }

        const zeile = document.createElement("tr");

        zeile.innerHTML = `
            <td>${buchung.datum}</td>
            <td>${buchung.beschreibung}</td>
            <td class="${buchung.typ === 'Einnahme' ? 'einnahme' : 'ausgabe'}">
                ${buchung.betrag.toFixed(2)} €
            </td>
            <td>${buchung.kategorie}</td>
            <td class="${buchung.typ === 'Einnahme' ? 'einnahme' : 'ausgabe'}">
                ${buchung.typ}
            </td>
            <td>
                <button onclick="buchungBearbeiten(${buchung.id})">
                    Bearbeiten
                </button>

                <button class="loeschen-button"
                        onclick="buchungLoeschen(${buchung.id})">
                    Löschen
                </button>
            </td>
        `;

        tabellekörper.appendChild(zeile);
    });
}

async function buchungHinzufuegen() {

    const buchung = {
        datum: document.getElementById("datum").value,
        beschreibung: document.getElementById("beschreibung").value,
        betrag: parseFloat(document.getElementById("betrag").value),
        kategorie: document.getElementById("kategorie").value,
        typ: document.getElementById("typ").value
    };

    await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(buchung)
    });

    document.getElementById("datum").value = "";
    document.getElementById("beschreibung").value = "";
    document.getElementById("betrag").value = "";
    document.getElementById("kategorie").value = "";
    document.getElementById("typ").value = "Einnahme";

    ladeBuchungen();
}

async function buchungBearbeiten(id) {

    const response = await fetch(`${apiUrl}/${id}`);

    const buchung = await response.json();

    const neueBeschreibung = prompt(
        "Neue Beschreibung:",
        buchung.beschreibung
    );

    if (neueBeschreibung === null) {
        return;
    }

    buchung.beschreibung = neueBeschreibung;

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(buchung)
    });

    ladeBuchungen();
}

async function buchungLoeschen(id) {

    const bestaetigung = confirm(
        "Möchten Sie diese Buchung wirklich löschen?"
    );

    if (!bestaetigung) {
        return;
    }

    await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    });

    ladeBuchungen();
}

ladeBuchungen();