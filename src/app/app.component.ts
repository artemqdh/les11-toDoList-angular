import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    todos: Todo[] = [];
    newTodoTitle = '';

    addTodo() {
        if (this.newTodoTitle.trim()) {
            const newTodo: Todo = {
                id: Date.now(),
                title: this.newTodoTitle,
                completed: false
            };
            this.todos.push(newTodo);
            this.newTodoTitle = '';
        }
    }

    deleteTodo(id: number) {
        this.todos = this.todos.filter(todo => todo.id !== id);
    }

    toggleTodo(id: number) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
        }
    }
}