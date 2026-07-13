import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormsModule],
})
export class App implements OnInit {
  todoTask: string = '';
  result: any = [];
  activeTab: string = 'all';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getTodos();
  }

  filteredTodos() {
    if (!this.result) return [];
    if (this.activeTab === 'all') return this.result;
    return this.result.filter((t: any) =>
      this.activeTab === 'complete' ? t.done : !t.done
    );
  }

  getTodos() {
    this.http.get('https://ap8ds85fkg.execute-api.ap-south-1.amazonaws.com/dev/todos').subscribe(data => {
      this.result = data;
    });
  }

  postTodo() {
    this.http.post('https://ap8ds85fkg.execute-api.ap-south-1.amazonaws.com/dev/todos', { task: this.todoTask }).subscribe(() => {
      this.todoTask = '';
      this.getTodos();
    });
  }

  toggleDone(todo: any) {
    todo.done = !todo.done;
  }

 deleteTodoItem(id: string) {
  this.http.delete(`https://ap8ds85fkg.execute-api.ap-south-1.amazonaws.com/dev/todos/${id}`).subscribe(() => {
    this.result = this.result.filter((t: any) => t.id !== id);
  });
}
}