import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo.service';
import { TodoModel } from '../../models/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item.component';

type Filter = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos: TodoModel[] = [];
  filter: Filter = 'all';

  constructor(private todo: TodoService) {}

  ngOnInit(): void {
    this.todos = this.todo.getAll();
  }

  // sayaçlar
  get activeCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }
  get totalCount(): number {
    return this.todos.length;
  }
  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  // filtrelenmiş liste
  get filtered(): TodoModel[] {
    if (this.filter === 'active') return this.todos.filter(t => !t.completed);
    if (this.filter === 'completed') return this.todos.filter(t => t.completed);
    return this.todos;
  }

  setFilter(f: Filter) { this.filter = f; }

  clearCompleted() {
    this.todo.clearCompleted();
    this.todos = this.todo.getAll();
  }

  trackById(index: number, item: TodoModel) { return item.id; }
}
