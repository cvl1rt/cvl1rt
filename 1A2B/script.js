let answer = '';
let count = 0;

const input = document.querySelector("input");
const screen = document.querySelector(".screen");

const btnStart = document.querySelector(".btn-start");
const btnAnswer = document.querySelector(".btn-answer");
const btnRestart = document.querySelector(".btn-restart");
const btnPress = document.querySelector(".btn-press");
const btnClear = document.querySelector(".btn-clear");
const numButtons = document.querySelectorAll(".btn-num");

// 初始狀態
input.disabled = true;
btnAnswer.disabled = true;
btnRestart.disabled = true;
btnPress.disabled = true;
disableNumButtons();

// ====== 事件綁定 ======

numButtons.forEach(btn => {
    btn.disabled = true;
    btn.addEventListener('click', e => {
        e.target.disabled = true;
        input.value += e.target.innerText;
    });
});

btnStart.addEventListener('click', () => {
    answer = generateAnswer();
    input.disabled = false;
    btnStart.disabled = true;
    btnAnswer.disabled = false;
    btnRestart.disabled = false;
    btnPress.disabled = false;
    enableNumButtons();
});

btnAnswer.addEventListener('click', () => {
    alert(answer);
    clearInput();
});

btnRestart.addEventListener('click', () => {
    resetGame();
});

btnPress.addEventListener('click', () => {
    checkGuess();
    clearInput();
});

btnClear.addEventListener('click', clearInput);

// ====== 函數 ======

function generateAnswer() {
    const numbers = [];
    while (numbers.length < 4) {
        const rand = Math.floor(Math.random() * 10).toString();
        if (!numbers.includes(rand)) numbers.push(rand);
    }
    return numbers.join('');
}

function checkGuess() {
    const guess = input.value.trim();
    if (!isValidGuess(guess)) {
        alert("請輸入4個不重複的數字");
        return;
    }

    let a = 0, b = 0;
    for (let i = 0; i < 4; i++) {
        if (guess[i] === answer[i]) a++;
        else if (answer.includes(guess[i])) b++;
    }

    count++;
    screen.innerText += `${guess} --- ${a}A${b}B\n`;

    if (a === 4) alert("答對惹");
}

function isValidGuess(guess) {
    return /^\d{4}$/.test(guess) && !hasRepeat(guess);
}

function hasRepeat(str) {
    return new Set(str).size !== str.length;
}

function clearInput() {
    input.value = '';
    enableNumButtons();
}

function enableNumButtons() {
    numButtons.forEach(btn => btn.disabled = false);
}

function disableNumButtons() {
    numButtons.forEach(btn => btn.disabled = true);
}

function resetGame() {
    answer = generateAnswer();
    count = 0;
    screen.innerText = '';
    input.disabled = false;
    clearInput();
    btnStart.disabled = true;
    btnAnswer.disabled = false;
    btnRestart.disabled = false;
    btnPress.disabled = false;
}
