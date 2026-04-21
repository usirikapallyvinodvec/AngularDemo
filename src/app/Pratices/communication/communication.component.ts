import { Component } from '@angular/core';
import { ChildComponent } from '../Pratices/child/child.component';

@Component({
  selector: 'app-communication',
  standalone:true,
  imports:[ChildComponent],
  templateUrl: './communication.component.html',
  styleUrls: ['./communication.component.css']
})
export class CommunicationComponent {
     counter: number = 0;
}
