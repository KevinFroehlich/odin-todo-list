import { TodoList } from "./todolist.js"
class TodolistIndex {
    constructor() {
        this.todolists = []
    }

    addTodoList(name) {
        this.todolists.push(new TodoList(name))
    }
    deleteTodolist(todolist) {
        this.todolists = this.todolists.filter((tdlist) => {
            tdlist !== todolist
        })
    }
}

export { TodolistIndex }