// 1. Pop-up beim Laden der Seite
let playerName = prompt("Wie heißt du?");

// 2. Standardname setzen, falls nichts eingegeben wird
if (!playerName) {
    playerName = "Spieler";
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