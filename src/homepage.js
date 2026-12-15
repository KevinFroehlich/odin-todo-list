
import { showTodolist } from "./showTodolist.js";
function Homepage(todoListIndex){
    console.log("home function called")
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""
    const todolistUl = document.createElement("ul")
    
    todoListIndex.todolists.forEach((todolist) => {
        const todolistLi = document.createElement("li")

        const showTodolistBtn = document.createElement("button")
        showTodolistBtn.textContent = "Show Todolist"
        showTodolistBtn.addEventListener("click", () => showTodolist(todolist))

        const deleteTodolistBtn = document.createElement("button")
        deleteTodolistBtn.textContent = "Delete Todolist"
        deleteTodolistBtn.addEventListener("click", () => {
            todoListIndex.deleteTodolist(todolist)
            Homepage(todoListIndex)
        })

        todolistLi.textContent = todolist.name

        todolistLi.append(showTodolistBtn, deleteTodolistBtn)
        todolistUl.append(todolistLi)
    })
    contentContainer.append(todolistUl)
}

export { Homepage }
