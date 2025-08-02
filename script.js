let questions = [
    { text: "baby... Maan jao na...", gif: "love1.gif" },
    { text: "Please Baby...", gif: "lovehug.gif" },
    { text: "I Love You Bcha... plss maan jao", gif: "love2.gif" },
    { text: "Baby please..", gif: "love3.gif" },
    { text: "please my honey bunny..", gif: "love4.gif" },
    { text: "please...", gif: "love5.gif" },
    { text: "Don't you love me?", gif: "love5.gif" },
    { text: "plsss...", gif: "love5.gif" }
];

let current = 0;
let noClickCount = 0;
const noBtn = document.querySelector(".btn-group button:last-child");

function updateContent() {
    document.getElementById("question").innerText = questions[current].text;
    document.getElementById("gifBox").style.backgroundImage = `url('${questions[current].gif}')`;
}

function handleYes() {
    document.querySelector(".btn-group").style.display = "none";
    document.getElementById("question").style.display = "none";
    document.getElementById("gifBox").style.display = "none";
    document.getElementById("response").classList.remove("hidden");
    document.body.classList.add("rainbow-bg");

    // 💝 Show gift button (not the coupons yet)
    document.getElementById("giftBtnBox").classList.remove("hidden");

    document.getElementById("missYouBox").classList.remove("hidden");

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}


function handleNo() {
    noClickCount++;
    current = (current + 1) % questions.length;
    updateContent();

    if (noClickCount === 6) {
        activateRunawayButton();
    }
}

function activateRunawayButton() {
    noBtn.addEventListener("mouseenter", moveButton);
    noBtn.addEventListener("touchstart", moveButton); // mobile tap dodge
}

function moveButton() {
    const maxX = 250;
    const maxY = 150;
    const randX = Math.floor(Math.random() * maxX) - maxX / 2;
    const randY = Math.floor(Math.random() * maxY) - maxY / 2;
    noBtn.style.transform = `translate(${randX}px, ${randY}px)`;
}

function createEmojis() {
    const emojis = ["🥰", "😍", "😘", "💖", "💕", "🌸"];
    const rain = document.querySelector(".emoji-rain");

    setInterval(() => {
        let emoji = document.createElement("div");
        emoji.className = "emoji";
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + "vw";
        emoji.style.animationDuration = 2 + Math.random() * 3 + "s";
        rain.appendChild(emoji);

        setTimeout(() => emoji.remove(), 5000);
    }, 300);
}

createEmojis();
updateContent();


function playMissYou() {
    const audio = document.getElementById("missYouAudio");
    audio.play();
}

window.addEventListener('click', function () {
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic.paused) {
        bgMusic.play();
    }
}, { once: true });

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

let heartScore = 0;

function showGifts() {
    const giftSection = document.getElementById("giftSection");
    const gameBtnBox = document.getElementById("gameBtnBox");

    giftSection.classList.remove("hidden");
    gameBtnBox.classList.remove("hidden");
    giftSection.scrollIntoView({ behavior: "smooth" });
}


function startHeartGame() {
    const game = document.getElementById("heartGame");
    game.classList.remove("hidden");
    heartScore = 0;
    document.getElementById("heartScore").innerText = heartScore;

    let spawn = setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * 90 + "vw";
        heart.onclick = () => {
            heartScore++;
            document.getElementById("heartScore").innerText = heartScore;
            heart.remove();
        };
        document.getElementById("heartGame").appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }, 600);

    setTimeout(() => {
        clearInterval(spawn);
        setTimeout(() => {
            const resultBox = document.getElementById("gameResult");
            resultBox.innerHTML = `You collected <strong>${heartScore}</strong> hearts! You stole my heart too ❤️`;
            resultBox.classList.remove("hidden");
            resultBox.scrollIntoView({ behavior: "smooth" });

            document.getElementById("heartGame").classList.add("hidden");
            document.getElementById("heartGame").innerHTML = `
        <h3 class="score-display">Hearts Collected: <span id="heartScore">0</span></h3>
      `;
        }, 5000);
    }, 15000);
}
