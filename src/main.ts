import { bootstrapApplication } from '@angular/platform-browser';
import { TodoComponent } from './app/components/todo/todo.component';

bootstrapApplication(TodoComponent)
  .catch(err => console.error(err));
