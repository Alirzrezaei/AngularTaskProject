import {Component, Input} from '@angular/core';
import {TaskComponent} from "./task/task.component";
import {NewTaskComponent} from "./new-task/new-task.component";
import {taskData} from "./task/task.model";

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    TaskComponent,
    NewTaskComponent
  ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({required:true}) userId!: string;
  @Input({required:true}) name!: string;
  isAddingTask = false;

  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary:
        'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary:
        'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
  ];

  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }
  onCompleteTask(id:string) {
    console.log("Task ID to remove: "+id);
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
  onStartAddTask() {
    console.log("Starting to add a new task for user: ");
    this.isAddingTask = true;
  }
  onCancelAddTask() {
    console.log("Cancelling adding a new task");
    this.isAddingTask = false;
  }
  onAddNewTask(newTaskData:taskData) {
    this.tasks.push({
      id: 't' + (this.tasks.length + 1),
      userId: this.userId,
      title: newTaskData.title,
      summary: newTaskData.summary,
      dueDate: newTaskData.date
    });
    this.isAddingTask = false;
    console.log("Added new task: ", newTaskData);
    }

}
