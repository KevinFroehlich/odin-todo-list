import { TodolistIndex } from "./todolist-index.js"
import { Homepage } from "./homepage.js"
import { newTodoList } from "./newTodoList.js"

const todoListIndex = new TodolistIndex() 
const savedData = JSON.parse(localStorage.getItem("todoListIndex"))

if(savedData) {
    todoListIndex.todolists = savedData.todolists
}
window.addEventListener("beforeunload", () => {
    localStorage.setItem("todoListIndex", JSON.stringify(todoListIndex));
});

const newTodolistBtn = document.querySelector("#new-todo-list")
const indexTodolistBtn = document.querySelector("#all-todo-lists")
indexTodolistBtn.addEventListener("click", () => Homepage(todoListIndex))
newTodolistBtn.addEventListener("click", () => newTodoList(todoListIndex))

