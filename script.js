window.addEventListener("load", function() {

    setTimeout(function() {

        document.getElementById("intro").style.display = "none";

    }, 3000);

});

function playBoomSound() {

    let audio = new AudioContext();

    let oscillator = audio.createOscillator();

    let gain = audio.createGain();

    oscillator.connect(gain);

    gain.connect(audio.destination);

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        150,
        audio.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        40,
        audio.currentTime + 0.6
    );

    gain.gain.setValueAtTime(
        0.5,
        audio.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.01,
        audio.currentTime + 0.6
    );

    oscillator.start();

    oscillator.stop(
        audio.currentTime + 0.6
    );

}

let rotation = 0;

function spinWheel() {

    let wheel = document.getElementById("spinWheel");

    let result = document.getElementById("result");

    let prizes = [
        "🎁 Congratulations! You won a Free Gift!",
        "🍫 Amazing! You won Chocolate!",
        "🌹 You won a Beautiful Rose Bouquet!",
        "💎 Wow! You won a Special Prize!",
        "🎟️ Congratulations! You won 10% Discount!",
        "😄 Try Again! Better luck next time!"
    ];

    let randomNumber =
        Math.floor(Math.random() * prizes.length);

    let extraRotation =
        360 * 5 + Math.floor(Math.random() * 360);

    rotation = rotation + extraRotation;

    wheel.style.transform =
        "rotate(" + rotation + "deg)";

    result.innerHTML =
        "🎡 Spinning...";

    playBoomSound();

    setTimeout(function() {

        result.innerHTML =
            prizes[randomNumber];

        createConfetti();

    }, 5000);

}

function createConfetti() {

    for (let i = 0; i < 40; i++) {

        let confetti =
            document.createElement("div");

        confetti.innerHTML = "✨";

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.top = "-20px";

        confetti.style.fontSize = "25px";

        confetti.style.zIndex = "9999";

        document.body.appendChild(confetti);

        let fall =
            confetti.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform:
                            "translateY(100vh) rotate(720deg)",
                        opacity: 0
                    }
                ],
                {
                    duration:
                        2000 + Math.random() * 2000,
                    easing: "linear"
                }
            );

        fall.onfinish = function() {

            confetti.remove();

        };

    }

}

function luckyNumber() {

    let number =
        Math.floor(Math.random() * 10) + 1;

    let guess =
        prompt(
            "Guess today's lucky number from 1 to 10:"
        );

    if (guess == number) {

        alert(
            "🎉 Amazing! You guessed the lucky number!"
        );

        createConfetti();

    } else {

        alert(
            "😄 Nice try! Today's lucky number was "
            + number
            + "!"
        );

    }

}

function memoryGame() {

    let answer =
        confirm(
            "Find the matching card!\n\n" +
            "Choose OK to reveal your lucky card."
        );

    if (answer) {

        let cards = [
            "🎁",
            "🎁",
            "💎",
            "💎",
            "🌹",
            "🌹"
        ];

        let random =
            Math.floor(Math.random() * cards.length);

        alert(
            "Your card is: " +
            cards[random]
        );

    }

}

function specialDeal() {

    let deals = [
        "🎁 You won a FREE GIFT!",
        "🎟️ You won 20% DISCOUNT!",
        "🍰 You won a FREE CAKE!",
        "🌹 You won a ROSE BOUQUET!",
        "✨ You won a SURPRISE PRIZE!"
    ];

    let random =
        Math.floor(Math.random() * deals.length);

    document.getElementById("dealResult").innerHTML =
        deals[random];

    createConfetti();

}

function changeTheme() {

    document.body.classList.toggle(
        "light-mode"
    );

}