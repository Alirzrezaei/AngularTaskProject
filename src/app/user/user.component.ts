import {Component, computed, EventEmitter, Input, input, Output, output} from '@angular/core';
import {DUMMY_USERS} from "../dummy-users";
import {requiresInlineTypeCheckBlock} from "@angular/compiler-cli/src/ngtsc/typecheck/src/tcb_util";

import {type User} from "./user.model";
import {CardComponent} from "../shared/card/card.component";

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    CardComponent
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

  //with decorators
  //@Input({required:true}) id!: string;
  //@Input({required: true}) avatar!:string;
  //@Input({required: true}) name!:string;
  @Input({required: true}) user!: User;
  @Input({required:true}) selected!:boolean;

  get id() {
    return this.user.id;
  }

  get name() {
    return this.user.name;
  }

  get avatar() {
    return this.user.avatar;
  }
  @Output() select = new EventEmitter();

  //with output function
  //select =output<string>();

  //with signal
  //id = input.required<string>();
  // avatar = input.required<string>();
  // name = input.required<string>();

  // avatarPath = computed(() =>{
  //   return `assets/users/${this.avatar}`});


  get avatarPath() {
    return `assets/users/${this.avatar}`;
  }
  onSelectUser() {
    this.select.emit(this.user.id);
  }
}
