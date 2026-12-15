import { showTodolist } from "./showTodolist.js"

function newTodo(todolist) {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""
    
    const titleInput = document.createElement("input")
    titleInput.type = "text"
    titleInput.id = "title"
    titleInput.placeholder = "Title"

    const descriptionInput = document.createElement("input")
    descriptionInput.type = "text"
    descriptionInput.id = "description"
    descriptionInput.placeholder = "Description"

    const dueDateInput = document.createElement("input")
    dueDateInput.type = "date"
    dueDateInput.id = "dueDate"
    dueDateInput.placeholder = "Due Date"

    const priorityInput = document.createElement("input")
    priorityInput.type = "text"
    priorityInput.id = "priority"
    priorityInput.placeholder = "Priority"

    const submitButton = document.createElement("button")
    submitButton.textContent = "Submit"
    submitButton.addEventListener("click", () => {
        todolist.addTodo(titleInput.value, descriptionInput.value, dueDateInput.value, priorityInput.value)
        showTodolist(todolist)
    })
    contentContainer.append(titleInput, descriptionInput, dueDateInput, priorityInput, submitButton)
}

export { newTodo }