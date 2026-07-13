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
    listItem.textContent = taskText;

    todoList.appendChild(listItem);
    todoInput.value = "";
}

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});