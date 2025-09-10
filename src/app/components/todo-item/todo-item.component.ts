import { Component, Input, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoModel } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.css']
})
export class TodoItemComponent {
  @Input() todo!: TodoModel;

  editing = false;
  editTitle = '';

  @ViewChild('editInput') editInput?: ElementRef<HTMLInputElement>;

  constructor(private todoService: TodoService) {}

  toggle() { this.todoService.toggle(this.todo.id); }

  remove() {
    const ok = confirm(`Silinsin mi?\n\n"${this.todo.title}"`);
    if (ok) this.todoService.remove(this.todo.id);
  }

  startEdit() {
    this.editing = true;
    this.editTitle = this.todo.title;
    setTimeout(() => this.editInput?.nativeElement.select(), 0);
  }

  saveEdit() {
    const t = this.editTitle.trim();
    if (!t) { this.cancelEdit(); return; }
    this.todoService.updateTitle(this.todo.id, t);
    this.editing = false;
  }

  cancelEdit() {
    this.editing = false;
    this.editTitle = '';
  }

  onKey(e: KeyboardEvent) {
    if (e.key === 'Enter') this.saveEdit();
    if (e.key === 'Escape') this.cancelEdit();
  }
}
