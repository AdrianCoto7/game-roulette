
const games = [
    "The Isle",
    "Minecraft",
    "R.E.P.O.",
    "The Outlast Trials",
    "Warframe",
    "Apex Legends",
    "No Man's Sky",
    "Call of Duty"
];

const button = document.getElementById("pick-button");
const reel = document.getElementById("game-reel");

let currentGame = "Ready to play?";

function shuffleGames() {
    const shuffled = [...games];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function showGames(items) {
    reel.innerHTML = "";

    items.forEach(function (game) {
        const item = document.createElement("div");
        item.className = "game-name";
        item.textContent = game;
        reel.appendChild(item);
    });
}

showGames(["Minecraft", currentGame, "Warframe"]);

button.addEventListener("click", function () {
    button.disabled = true;
    button.textContent = "Spinning...";

    let items = [];

    for (let i = 0; i < 5; i++) {
        let shuffled = shuffleGames();

        while (
            items.length > 0 &&
            items[items.length - 1] === shuffled[0]
        ) {
            shuffled = shuffleGames();
        }

        items.push(...shuffled);
    }

    const winner = items[1];

    if (items[items.length - 1] === currentGame) {
        items.pop();
    }

    items.push(currentGame);
    items.push(games.find(game => game !== currentGame));

    showGames(items);

    const distance = (items.length - 3) * 60;

    reel.style.transition = "none";
    reel.style.transform = `translateY(-${distance}px)`;

    reel.offsetHeight;

    reel.style.transition =
        "transform 4s cubic-bezier(0.12, 0.65, 0.15, 1)";

    reel.style.transform = "translateY(0px)";

    setTimeout(function () {
        currentGame = winner;
        button.disabled = false;
        button.textContent = "Pick Again";
        celebrate();
    }, 4000);
});

function celebrate() {
    if (typeof confetti !== "function") return;

    if (Math.random() < 0.8) {
        // Confetti celebration
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: [
                "#7c3aed",
                "#b794f6",
                "#ffffff",
                "#ec4899",
                "#60a5fa"
            ],
            disableForReducedMotion: true
        });
    } else {
        // Rare fireworks celebration
        const fireworks = setInterval(function () {
            confetti({
                particleCount: 80,
                spread: 360,
                startVelocity: 30,
                origin: {
                    x: Math.random() * 0.8 + 0.1,
                    y: Math.random() * 0.5 + 0.1
                },
                disableForReducedMotion: true
            });
        }, 350);

        setTimeout(function () {
            clearInterval(fireworks);
        }, 2500);
    }
}
