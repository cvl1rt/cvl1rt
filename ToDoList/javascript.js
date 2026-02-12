// 選取元素
const addButton = document.getElementById("button-addon2");
const todoInput = document.getElementById("todo-input");
const todoList = document.querySelector(".todolist");

// 新增待辦事項
function addTodoItem() {
    const value = todoInput.value.trim();
    if (!value) return;

    const todoItem = document.createElement("div");
    todoItem.className = "input-group mb-3";

    todoItem.innerHTML = `
        <div class="input-group-text">
            <input class="form-check-input mt-0 todo-check" type="checkbox">
        </div>
        <input type="text" class="form-control todo-text" value="${value}" disabled>
        <button class="btn btn-outline-success todo-edit">編輯</button>
        <button class="btn btn-outline-danger todo-delete">刪除</button>
    `;

    todoList.appendChild(todoItem);
    todoInput.value = "";
    todoInput.focus();
}

// 事件委派
todoList.addEventListener("click", function (e) {

    const todoItem = e.target.closest(".input-group");
    if (!todoItem) return;

    const textInput = todoItem.querySelector(".todo-text");

    // 刪除
    if (e.target.classList.contains("todo-delete")) {
        todoItem.remove();
    }

    // 編輯 / 儲存
    if (e.target.classList.contains("todo-edit")) {
        if (textInput.disabled) {
            textInput.disabled = false;
            textInput.focus();
            e.target.textContent = "儲存";
        } else {
            textInput.disabled = true;
            e.target.textContent = "編輯";
        }
    }
});

// 完成勾選
todoList.addEventListener("change", function (e) {
    if (e.target.classList.contains("todo-check")) {
        const text = e.target.closest(".input-group").querySelector(".todo-text");
        text.style.textDecoration = e.target.checked ? "line-through" : "none";
        text.style.opacity = e.target.checked ? "0.6" : "1";
    }
});

// 新增按鈕
addButton.addEventListener("click", addTodoItem);

// 按 Enter 新增
todoInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addTodoItem();
});
