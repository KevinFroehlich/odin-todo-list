import { editTodo } from "./editTodo.js"
function showTodo(todo) {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const detailsDiv = document.createElement("div")
    detailsDiv.textContent = `Title: ${todo.title}, 
    Description: ${todo.description}, 
    Due Date: ${todo.dueDate}, 
    Priority: ${todo.priority}`;

    const editBtn = document.createElement("button")
    editBtn.textContent = "Edit"
    editBtn.addEventListener("click", () => editTodo(todo))

    contentContainer.append(detailsDiv, editBtn)
}

export { showTodo }