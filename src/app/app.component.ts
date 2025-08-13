import { Component } from '@angular/core';
import { Todo } from './models/todo';
import { TodoService } from './services/todo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  todos: Todo[] = [];
  title = '';
  notes = '';

  constructor(private todoSvc: TodoService) {
    this.refresh();
  }

  refresh() { this.todos = this.todoSvc.list(); }

  add() {
    if (!this.title.trim()) return;
    this.todoSvc.add(this.title, this.notes);
    this.title = '';
    this.notes = '';
    this.refresh();
  }

  remove(id: string) {
    this.todoSvc.remove(id);
    this.refresh();
  }

  toggle(id: string) {
    this.todoSvc.toggle(id);
    this.refresh();
  }

  update(todo: Todo) {
    this.todoSvc.update(todo);
    this.refresh();
  }
}
