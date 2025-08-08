import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // Added CommonModule
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  newTodo = '';
  todos: { text: string; completed: boolean }[] = [];

  editingIndex: number | null = null; // NEW: which todo is being edited
  editedText: string = '';            // NEW: temp text for editing

  addTodo() {
    if (this.newTodo.trim()) {
      this.todos.push({ text: this.newTodo, completed: false });
      this.newTodo = '';
    }
  }

  toggleTodo(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    if (this.editingIndex === index) {
      this.cancelEdit();
    }
  }

  editTodo(index: number) {
    this.editingIndex = index;
    this.editedText = this.todos[index].text;
  }

  saveTodo(index: number) {
    if (this.editedText.trim()) {
      this.todos[index].text = this.editedText;
      this.editingIndex = null;
      this.editedText = '';
    }
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editedText = '';
  }
}
