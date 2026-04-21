import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone:true,
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() count:number=0;
 @Output() countChange =new EventEmitter<any>(); 

submitForm() {
 this.count++;
  this.countChange.emit(this.count);
}
}
