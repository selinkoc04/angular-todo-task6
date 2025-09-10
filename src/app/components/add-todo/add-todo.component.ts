import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-todo.component.html',
  styleUrls: ['./add-todo.component.css']
})
export class AddTodoComponent {
  title = '';
  constructor(private todo: TodoService) {}

  add() {
    const t = this.title.trim();
    if (!t) return;
    this.todo.add(t);
    this.title = '';
  }
}
