import { newTodo } from "./newTodo.js"
import { showTodo } from "./showTodo.js"

function showTodolist(todolist) {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const newTodoBtn = document.createElement("button")
    newTodoBtn.addEventListener("click", () => newTodo(todolist))
    newTodoBtn.textContent = "Create new Todo"

    const todoListUl = document.createElement("ul")
    todolist.todos.forEach(todo => {
        const todoLI = document.createElement("li")
        todoLI.textContent = `Title: ${todo.title}`;

        const showTodoBtn = document.createElement("button")
        showTodoBtn.textContent = "Show Details"
        showTodoBtn.addEventListener("click", () => showTodo(todo))

        const deleteTodoBtn = document.createElement("button")
        deleteTodoBtn.textContent = "Delete Todo"
        deleteTodoBtn.addEventListener("click", () => {
            todolist.deleteTodo(todo)
            showTodolist(todolist)
        })
        todoLI.append(showTodoBtn, deleteTodoBtn)
        todoListUl.append(todoLI)

    });
    contentContainer.append(todoListUl, newTodoBtn)
    

}

export { showTodolist }