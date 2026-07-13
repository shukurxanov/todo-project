const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

function addTodo() {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Vazifa yozing");
        return;
    }

    const listItem = document.createElement("li");
    const taskSpan = document.createElement("span");
    const deleteButton = document.createElement("button");

    taskSpan.textContent = taskText;
    deleteButton.textContent = "O‘chirish";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", function () {
        listItem.remove();
    });

    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteButton);
    todoList.appendChild(listItem);

    todoInput.value = "";
}

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});