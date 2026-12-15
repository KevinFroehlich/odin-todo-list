import { Homepage } from "./homepage.js"

function newTodoList(todoListIndex) {
    console.log("function called")
  const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const nameInput = document.createElement("input")
    nameInput.type = "text"
    nameInput.id = "Name"
   nameInput.placeholder = "Name"

    const submitButton = document.createElement("button")
    submitButton.textContent = "Submit"
    submitButton.addEventListener("click", () => {
        todoListIndex.addTodoList(nameInput.value)
        Homepage(todoListIndex)
    })
    contentContainer.append(nameInput, submitButton)

}

export { newTodoList }