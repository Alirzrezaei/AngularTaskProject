import {Component, Output, EventEmitter, inject, Input} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {taskData} from "../task/task.model";
import {TasksService} from "../tasks.service";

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
  @Input({required:true}) userId!: string;

  private taskService= inject(TasksService);
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
  onSubmit() {
    console.log('New Task Submitted:');
    console.log('Title:', this.addedTitle);
    console.log('Summary:', this.addedSummary);
    console.log('Due Date:', this.addedDueDate);
    // Here you would typically also emit an event or call a service to actually add the task
   this.taskService.addTask({title:this.addedTitle
   , date:this.addedDueDate, summary: this.addedSummary}, this.userId);
    this.onClose();
  }
}
