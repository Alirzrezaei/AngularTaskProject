import {Component, Output, EventEmitter} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {taskData} from "../task/task.model";

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  addedTitle = '';
  addedSummary = '';
  addedDueDate = '';
  @Output() cancel = new EventEmitter<void>();
  @Output() addNewTask = new EventEmitter<taskData>();

  onCancel() {
    this.cancel.emit();
  }
  onSubmit() {
    console.log('New Task Submitted:');
    console.log('Title:', this.addedTitle);
    console.log('Summary:', this.addedSummary);
    console.log('Due Date:', this.addedDueDate);
    // Here you would typically also emit an event or call a service to actually add the task
    this.addNewTask.emit({
      title: this.addedTitle,
      summary: this.addedSummary,
      date: this.addedDueDate
    });
  }
}
