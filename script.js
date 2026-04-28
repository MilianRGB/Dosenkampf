// 1. Prüfen, ob Name schon gespeichert ist
let playerName = localStorage.getItem("playerName");

// 2. Falls nicht vorhanden → einmal fragen und speichern
if (!playerName) {
    playerName = prompt("Wie heißt du?");

    // Falls nichts eingegeben wird
    if (!playerName) {
        playerName = "Spieler";
    }

    // Name speichern
    localStorage.setItem("playerName", playerName);
}

// 3. Name im speziellen Span aktualisieren
const playerSpan = document.getElementById("playerName");
if (playerSpan) {
    playerSpan.textContent = playerName;
}

// 4. Name in allen Spans mit class="playerNameDisplay" aktualisieren
const playerSpans = document.querySelectorAll(".playerNameDisplay");
playerSpans.forEach(span => {
    span.textContent = playerName;
});

document.getElementById("resetBtn").addEventListener("click", function() {
    localStorage.removeItem("playerName");
    location.reload();
});

