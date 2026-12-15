import { Todo } from "./todo.js"
class TodoList {
    constructor(name) {
        this.id = crypto.randomUUID()
        this.name = name 
        this.todos = []
    }

    addTodo(title, description, dueDate, priority) {
        this.todos.push(new Todo(title, description, dueDate, priority))
    }
    deleteTodo(td) {
        this.todos = this.todos.filter((todo) => {
            todo !== td
        })
    }
}

export { TodoList }