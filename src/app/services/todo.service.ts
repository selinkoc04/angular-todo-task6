import { Injectable } from '@angular/core';
import { TodoModel } from '../models/todo.model';

const LS_KEY = 'todos-v1';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: TodoModel[] = this.load();

  private load(): TodoModel[] {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save() {
    localStorage.setItem(LS_KEY, JSON.stringify(this.todos));
  }

  getAll(): TodoModel[] {
    return this.todos;
  }

  add(title: string) {
    const t = title.trim();
    if (!t) return;
    this.todos.push({
      id: Date.now(),
      title: t,
      completed: false,
      createdAt: Date.now()
    });
    this.save();
  }

  toggle(id: number) {
    const item = this.todos.find(x => x.id === id);
    if (item) {
      item.completed = !item.completed;
      this.save();
    }
  }

  updateTitle(id: number, newTitle: string) {
    const t = this.todos.find(x => x.id === id);
    if (!t) return;
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    t.title = trimmed;
    this.save();
  }


  remove(id: number) {
    this.todos = this.todos.filter(x => x.id !== id);
    this.save();
  }

  clearCompleted() {
    this.todos = this.todos.filter(x => !x.completed);
    this.save();
  }

}
