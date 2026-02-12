// 元素選取
const bricks = Array.from(document.querySelectorAll("[box-id]"))
    .sort((a, b) => a.getAttribute("box-id") - b.getAttribute("box-id"));

const startBtn = document.querySelector(".btn");
const msg = document.querySelector("#msg");
const answer = document.querySelector("#answer");

let steps = 0;
let allSteps = 0;
let currentIndex = 0;
let speed = 10;

// 啟動按鈕事件
startBtn.addEventListener('click', () => {
    startGame();
});

// 遊戲啟動函數
function startGame() {
    speed = 50;
    const random = Math.floor(Math.random() * bricks.length) + 1;
    steps = allSteps = random + 2 * bricks.length;
    currentIndex = 0;

    // 移除先前的 active 樣式
    bricks.forEach(b => b.classList.remove("active"));

    turnAround();
}

// 轉動邏輯
function turnAround() {
    // 清除前一個
    bricks[currentIndex].classList.remove("active");

    // 更新索引
    currentIndex = (currentIndex + 1) % bricks.length;

    // 標記當前
    bricks[currentIndex].classList.add("active");
    answer.textContent = bricks[currentIndex].textContent;

    steps--;

    if (steps > 0) {
        // 慢慢加速
        if (steps < Math.floor(allSteps / 3)) speed += 5;

        setTimeout(turnAround, speed);
    } else {
        // 完成後顯示結果
        showSelectedOption();
    }
}

// 顯示選中結果的模態窗
function showSelectedOption() {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
        <div class="modal-content">
            <h3>請把這隻 ${bricks[currentIndex].textContent} 帶回家</h3>
            <span class="close-button">x</span>
        </div>
    `;

    const closeButton = modal.querySelector(".close-button");
    closeButton.addEventListener("click", () => modal.remove());

    document.body.appendChild(modal);
}
