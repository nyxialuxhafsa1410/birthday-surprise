const correctPasscode = "170425";
let entered = "";

const boxes = document.querySelectorAll(".boxes span");
const keys = document.querySelectorAll(".keypad button");
const passBoxes = document.querySelector(".boxes");

keys.forEach((key) => {
    key.addEventListener("click", () => {
        const value = key.dataset.key;

        if (value === "delete") {
            entered = entered.slice(0, -1);
            updateBoxes();
            return;
        }

        if (value === "heart") return;

        if (entered.length < 6) {
            entered += value;
            updateBoxes();
        }

        if (entered.length === 6) {
            setTimeout(checkPasscode, 250);
        }
    });
});

function updateBoxes() {
    boxes.forEach((box, index) => {
        box.classList.toggle("filled", index < entered.length);
    });
}

function checkPasscode() {
    if (entered === correctPasscode) {
        document.body.style.transition = "1s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = "/page2";
        }, 1000);
    } else {
        passBoxes.classList.add("shake");

        setTimeout(() => {
            passBoxes.classList.remove("shake");
            entered = "";
            updateBoxes();
        }, 400);
    }
}

const sparkleArea = document.getElementById("sparkles");

if (sparkleArea) {
    for (let i = 0; i < 35; i++) {
        const s = document.createElement("span");
        s.className = "sparkle";
        s.style.left = Math.random() * 100 + "vw";
        s.style.animationDuration = 4 + Math.random() * 5 + "s";
        s.style.animationDelay = Math.random() * 4 + "s";
        sparkleArea.appendChild(s);
    }
}