import { Injectable } from '@angular/core';
import { Todo } from '../models/todo';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private storageKey = 'mobile_todos_v1';
  private todos: Todo[] = [];

  constructor() {
    this.load();
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  private load() {
    const raw = localStorage.getItem(this.storageKey);
    this.todos = raw ? JSON.parse(raw) : [];
  }

  list(): Todo[] {
    return [...this.todos].sort((a,b) => b.createdAt - a.createdAt);
  }

  add(title: string, notes?: string) {
    const t: Todo = {
      id: (Math.random().toString(36).slice(2,9)),
      title: title.trim(),
      notes: notes || '',
      done: false,
      createdAt: Date.now()
    };
    this.todos.unshift(t);
    this.save();
    return t;
  }

  update(updated: Todo) {
    const i = this.todos.findIndex(t => t.id === updated.id);
    if (i >= 0) {
      this.todos[i] = { ...updated };
      this.save();
    }
  }

  remove(id: string) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save();
  }

  toggle(id: string) {
    const t = this.todos.find(x => x.id === id);
    if (t) {
      t.done = !t.done;
      this.save();
    }
  }
}
