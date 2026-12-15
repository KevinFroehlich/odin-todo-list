import { showTodo } from "./showTodo.js"

function editTodo(todo) {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""
    
    const titleInput = document.createElement("input")
    titleInput.type = "text"
    titleInput.id = "title"
    titleInput.placeholder = "Title"
    titleInput.value = todo.title

    const descriptionInput = document.createElement("input")
    descriptionInput.type = "text"
    descriptionInput.id = "description"
    descriptionInput.placeholder = "Description"
    descriptionInput.value = todo.value

    const dueDateInput = document.createElement("input")
    dueDateInput.type = "date"
    dueDateInput.id = "dueDate"
    dueDateInput.placeholder = "Due Date"
    dueDateInput.value = todo.dueDate

    const priorityInput = document.createElement("input")
    priorityInput.type = "text"
    priorityInput.id = "priority"
    priorityInput.placeholder = "Priority"
    priorityInput.value = todo.priority

    const submitButton = document.createElement("button")
    submitButton.textContent = "Submit"
    submitButton.addEventListener("click", () => {
        todo.title = titleInput.value 
        todo.description = descriptionInput.value 
        todo.dueDate = dueDateInput.value 
        todo.priority = priorityInput.value
        showTodo(todo)
    })
    contentContainer.append(titleInput, descriptionInput, dueDateInput, priorityInput, submitButton)
}

export { editTodo }