import {Component, Input, inject} from '@angular/core';
import {CardComponent} from "../../shared/card/card.component";
import {DatePipe} from "@angular/common";
import {TasksService} from "../tasks.service";

type task={
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [
    CardComponent, DatePipe
  ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input({required:true}) task!: task;

  private taskService= inject(TasksService);

  onCompleteTask() {
    this.taskService.removeTask(this.task.id);
  }
}
